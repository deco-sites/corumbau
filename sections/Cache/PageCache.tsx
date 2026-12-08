import { PAGE_CACHE_ALLOWED_KEY } from "@deco/deco/blocks";
import type { AppContext } from "../../apps/site.ts";

// deco only sends `Cache-Control: public` for a page when something opts it
// in. Commerce platform apps do it from their middleware; this site has no
// platform app, so its pages got no Cache-Control at all and neither the CDN
// nor the Worker page cache kept them. Nothing here varies by visitor (no
// login, no cart), so every page opts in. Pages that pick their language
// variant with a `language` cookie matcher still answer `no-store` (the
// cookie matcher is not cacheable), and a loader without a `cache` export
// still vetoes the page.
export function loader(_props: unknown, _req: Request, ctx: AppContext) {
  ctx.bag.set(PAGE_CACHE_ALLOWED_KEY, true);
  return {};
}

/**
 * @title Page Cache
 * @description Lets the CDN cache pages for 90 seconds. Keep it in the global sections, outside Lazy: it must render with the page to take effect.
 */
export default function PageCache() {
  return null;
}
