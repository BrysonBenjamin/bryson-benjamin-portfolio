/**
 * Side pages (research, résumé, build log, Sa-Sa playground) are kept in the codebase but hidden from the
 * public consulting site. They render in `vite dev`, or in any build made with VITE_ENABLE_PRIVATE_PAGES=true.
 * Production also redirects these paths (and their PDFs) to "/" in public/_redirects, so a stray link or a
 * mis-set env var still can't expose them on brysonbenjamin.com.
 */
export const privatePagesEnabled =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_PRIVATE_PAGES === "true";
