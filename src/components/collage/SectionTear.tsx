/**
 * Retired in the minimal redesign: sections now meet on straight edges, so this
 * renders nothing. The props stay so existing call sites keep compiling.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function SectionTear(_props: {
  color: string;
  seed?: number;
  flip?: boolean;
  grain?: boolean;
  className?: string;
}) {
  return null;
}
