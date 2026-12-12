import meta from "../../../public/manifest.meta.json";

const PRODUCT_CATEGORY = "Chrome 拡張機能";

export function setupRelatedTab(): void {
  const link = document.querySelector<HTMLAnchorElement>("#related-products-link");
  if (link) {
    const url = new URL(meta.products_url);
    url.searchParams.set("category", PRODUCT_CATEGORY);
    link.href = url.href;
  }

  document.getElementById("related-tab")?.addEventListener("shown.bs.tab", updateRelatedTheme);
}

export function updateRelatedTheme(): void {
  const frame = document.querySelector<HTMLIFrameElement>("#related.active iframe");
  if (!frame) return;

  const root = document.documentElement;
  const colors = getComputedStyle(root);
  let fallback = { bg: "#fff", color: "#212529" };
  if (root.dataset.bsTheme === "dark") {
    fallback = { bg: "#212529", color: "#dee2e6" };
  }
  const params = new URLSearchParams({
    fontSize: "14",
    sort: "popular",
    view: "simple",
    tag: PRODUCT_CATEGORY,
    bg: colors.getPropertyValue("--bs-body-bg").trim() || fallback.bg,
    color: colors.getPropertyValue("--bs-body-color").trim() || fallback.color,
  });
  const src = `${meta.products_url}/embed?${params}`;
  if (frame.src === src) return;

  const loading = document.getElementById("related-loading");
  loading?.classList.remove("d-none");
  frame.onload = () => loading?.classList.add("d-none");
  frame.src = src;
}
