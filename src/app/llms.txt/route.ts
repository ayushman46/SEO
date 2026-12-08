import { llmsTxtWithIndustries } from "./industries";

// Static: no request-time data, so it is prerendered at build time (Cache Components model).
export function GET(): Response {
  return new Response(llmsTxtWithIndustries(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
