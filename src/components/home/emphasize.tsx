import { Fragment } from "react";

/** Sets the first standalone "seen" in italic serif, if present. Copy stays untouched otherwise. */
export function emphasize(text: string, word = "seen") {
  const re = new RegExp(`\\b(${word})\\b`, "i");
  const m = re.exec(text);
  if (!m) return text;
  return (
    <Fragment>
      {text.slice(0, m.index)}
      <em className="italic">{m[1]}</em>
      {text.slice(m.index + m[1].length)}
    </Fragment>
  );
}
