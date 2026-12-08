import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// connection() needs a Next request scope; outside Next it only has to resolve.
vi.mock("next/server", () => ({ connection: async () => undefined }));
import {
  VisibilityError,
  buildVisibility,
  checkVisibility,
  classifyDomain,
  cleanTitle,
  parseBraveResults,
  registrableDomain,
  resetVisibilityCache,
  sanitizeQuery,
} from "@/lib/visibility";
import { visibilityHeadline } from "@/lib/visibility/copy";
import { GET, POST } from "@/app/api/visibility/route";
import { resetMemoryRateLimit } from "@/lib/security/rate-limit";

function braveBody(urls: [string, string][]) {
  return {
    type: "search",
    web: { results: urls.map(([title, url]) => ({ title, url, description: "x" })) },
  };
}

const SAMPLE = braveBody([
  [
    "Best <strong>Homestays</strong> in Munnar &amp; more",
    "https://www.tripadvisor.in/Hotels-g303886",
  ],
  ["Green Valley Homestay", "https://greenvalleymunnar.com/"],
  ["Tripadvisor again", "https://www.tripadvisor.in/other"],
  ["Our homestay", "https://www.myhomestay.co.in/rooms"],
  ["Booking", "https://www.booking.com/city/in/munnar.html"],
  ["Our homestay blog", "https://blog.myhomestay.co.in/post"],
  ["Maps", "https://maps.google.com/?q=munnar"],
  ["Bad", "javascript:alert(1)"],
  ["Hill View", "http://hillview.in/"],
]);

function okFetch(body: unknown) {
  return vi.fn(
    async () =>
      new Response(JSON.stringify(body), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
  );
}

describe("domain helpers", () => {
  it("finds the registrable domain and strips www", () => {
    expect(registrableDomain("https://www.example.com/a")).toBe("example.com");
    expect(registrableDomain("shop.example.co.in")).toBe("example.co.in");
    expect(registrableDomain("www.myhomestay.co.in")).toBe("myhomestay.co.in");
    expect(registrableDomain("example.com:443/path")).toBe("example.com");
    expect(registrableDomain("localhost")).toBeNull();
    expect(registrableDomain("")).toBeNull();
  });

  it("classifies directories by brand label across TLDs and subdomains", () => {
    expect(classifyDomain("tripadvisor.in")).toBe("directory");
    expect(classifyDomain("booking.com")).toBe("directory");
    expect(classifyDomain("google.com")).toBe("directory");
    expect(classifyDomain("justdial.com")).toBe("directory");
    expect(classifyDomain("greenvalleymunnar.com")).toBe("business");
    expect(classifyDomain("notgoogle.com")).toBe("business");
  });

  it("sanitizes queries and enforces 3-80 chars", () => {
    expect(sanitizeQuery("  best   homestay\nin <Munnar>  ")).toBe("best homestay in Munnar");
    expect(sanitizeQuery("ab")).toBeNull();
    expect(sanitizeQuery("a".repeat(81))).toBeNull();
    expect(sanitizeQuery("!!!!")).toBeNull();
    expect(sanitizeQuery(42)).toBeNull();
  });

  it("cleans Brave titles", () => {
    expect(cleanTitle("Best <strong>Homestays</strong> &amp; more")).toBe("Best Homestays & more");
  });
});

describe("parsing and matching", () => {
  it("parses results, skips non-http URLs and tolerates malformed bodies", () => {
    expect(parseBraveResults(SAMPLE)).toHaveLength(8);
    expect(parseBraveResults(null)).toEqual([]);
    expect(parseBraveResults({ web: { results: "nope" } })).toEqual([]);
    expect(parseBraveResults({ web: { results: [null, { url: 5 }, { title: "x" }] } })).toEqual([]);
  });

  it("finds the site's own position and excludes it (and its subdomains) from competitors", () => {
    const r = buildVisibility(
      "homestay munnar",
      "myhomestay.co.in",
      parseBraveResults(SAMPLE),
      new Date("2026-12-09T00:00:00Z"),
    );
    expect(r.found).toBe(true);
    expect(r.position).toBe(4);
    expect(r.checkedAt).toBe("2026-12-09T00:00:00.000Z");
    expect(r.competitors.map((c) => c.domain)).toEqual([
      "tripadvisor.in",
      "greenvalleymunnar.com",
      "booking.com",
      "google.com",
      "hillview.in",
    ]);
    expect(r.competitors[0]).toMatchObject({
      kind: "directory",
      position: 1,
      title: "Best Homestays in Munnar & more",
    });
    expect(r.competitors[1]).toMatchObject({ kind: "business", position: 2 });
    expect(r.competitors.find((c) => c.domain === "hillview.in")?.position).toBe(8);
  });

  it("reports not found and caps competitors at 10", () => {
    const many = braveBody(
      Array.from(
        { length: 20 },
        (_, i) => [`Site ${i}`, `https://site${i}.com/`] as [string, string],
      ),
    );
    const r = buildVisibility("q q q", "absent.com", parseBraveResults(many));
    expect(r.found).toBe(false);
    expect(r.position).toBeNull();
    expect(r.competitors).toHaveLength(10);
    expect(visibilityHeadline(r)).toBe("You're not on the first page for “q q q”");
    expect(visibilityHeadline({ query: "x", position: 4 })).toBe("You're #4 for “x”");
  });
});

describe("checkVisibility", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is disabled without a key and never calls fetch", async () => {
    vi.stubEnv("BRAVE_SEARCH_API_KEY", "");
    const fetchImpl = okFetch(SAMPLE);
    await expect(
      checkVisibility({ siteUrl: "https://a.com", query: "best cafe" }, { fetchImpl }),
    ).rejects.toMatchObject({
      code: "disabled",
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("calls Brave with the key header, India and 20 results", async () => {
    vi.stubEnv("BRAVE_SEARCH_API_KEY", "test-key");
    const fetchImpl = okFetch(SAMPLE);
    const r = await checkVisibility(
      { siteUrl: "https://www.myhomestay.co.in/", query: "homestay munnar" },
      { fetchImpl },
    );
    expect(r.position).toBe(4);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [URL, RequestInit];
    expect(url.origin + url.pathname).toBe("https://api.search.brave.com/res/v1/web/search");
    expect(url.searchParams.get("q")).toBe("homestay munnar");
    expect(url.searchParams.get("country")).toBe("IN");
    expect(url.searchParams.get("count")).toBe("20");
    expect((init.headers as Record<string, string>)["X-Subscription-Token"]).toBe("test-key");
  });

  it("maps upstream failures", async () => {
    vi.stubEnv("BRAVE_SEARCH_API_KEY", "test-key");
    const fetchImpl = vi.fn(async () => new Response("no", { status: 429 }));
    const err = await checkVisibility(
      { siteUrl: "a.com", query: "best cafe" },
      { fetchImpl },
    ).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(VisibilityError);
    expect((err as VisibilityError).code).toBe("upstream");
  });
});

describe("/api/visibility", () => {
  const fetchMock = okFetch(SAMPLE);

  function post(body: unknown, headers: Record<string, string> = {}, ip = "203.0.113.5"): Request {
    return new Request("http://localhost/api/visibility", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": ip,
        host: "localhost",
        ...headers,
      },
      body: JSON.stringify(body),
    });
  }

  beforeEach(() => {
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("IP_HASH_SALT", "test-salt-0123456789");
    vi.stubEnv("BRAVE_SEARCH_API_KEY", "test-key");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockClear();
    resetMemoryRateLimit();
    resetVisibilityCache();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("404s on GET and POST without a key", async () => {
    vi.stubEnv("BRAVE_SEARCH_API_KEY", "");
    expect((await GET()).status).toBe(404);
    expect((await POST(post({ url: "a.com", query: "best cafe" }))).status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("GET reports the capability when configured", async () => {
    const res = await GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ enabled: true });
  });

  it("returns the result and caches it per (domain, query)", async () => {
    const res = await POST(post({ url: "https://myhomestay.co.in", query: "homestay munnar" }));
    expect(res.status).toBe(200);
    const body = (await res.json()) as { result: { position: number }; cached: boolean };
    expect(body.result.position).toBe(4);
    expect(body.cached).toBe(false);

    const again = await POST(
      post({ url: "www.myhomestay.co.in/rooms", query: "Homestay  Munnar" }),
    );
    expect(((await again.json()) as { cached: boolean }).cached).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("validates input", async () => {
    expect((await POST(post({ url: "a.com", query: "ab" }))).status).toBe(400);
    expect((await POST(post({ url: "a.com" }))).status).toBe(400);
    expect((await POST(post({ url: "http://localhost", query: "best cafe" }))).status).toBe(400);
    const notJson = new Request("http://localhost/api/visibility", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "x",
    });
    expect((await POST(notJson)).status).toBe(415);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuses cross-origin requests", async () => {
    expect(
      (await POST(post({ url: "a.com", query: "best cafe" }, { origin: "https://evil.example" })))
        .status,
    ).toBe(403);
    expect(
      (await POST(post({ url: "a.com", query: "best cafe" }, { "sec-fetch-site": "cross-site" })))
        .status,
    ).toBe(403);
    expect(
      (await POST(post({ url: "a.com", query: "best cafe" }, { origin: "http://localhost" })))
        .status,
    ).toBe(200);
  });

  it("rate limits to 5 uncached searches per hour per IP", async () => {
    for (let i = 0; i < 5; i++) {
      expect((await POST(post({ url: "a.com", query: `best cafe ${i}` }))).status).toBe(200);
    }
    const limited = await POST(post({ url: "a.com", query: "best cafe 99" }));
    expect(limited.status).toBe(429);
    expect(limited.headers.get("retry-after")).not.toBeNull();
    // cached answers stay free, other clients are unaffected
    expect((await POST(post({ url: "a.com", query: "best cafe 0" }))).status).toBe(200);
    expect(
      (await POST(post({ url: "a.com", query: "best cafe 99" }, {}, "198.51.100.7"))).status,
    ).toBe(200);
  });

  it("maps a provider failure to 502", async () => {
    fetchMock.mockImplementationOnce(async () => new Response("err", { status: 500 }));
    const res = await POST(post({ url: "a.com", query: "best cafe" }));
    expect(res.status).toBe(502);
  });
});
