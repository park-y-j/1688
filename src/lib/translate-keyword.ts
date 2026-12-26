import { createServerFn } from "@tanstack/react-start";

async function translateKo(query: string) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ko&tl=zh-CN&dt=t&q=" +
    encodeURIComponent(query);
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) return "";
  const data = (await response.json()) as unknown;
  const text = Array.isArray(data) && Array.isArray(data[0]) && Array.isArray(data[0][0]) ? data[0][0][0] : "";
  return typeof text === "string" ? text.trim() : "";
}

export const translateSearchKeyword = createServerFn({ method: "POST" })
  .validator((data: { q: string }) => ({
    q: typeof data?.q === "string" ? data.q.trim().slice(0, 80) : "",
  }))
  .handler(async ({ data }) => {
    if (!data.q) return { zh: "", zhUrl: "" };
    try {
      const zh = await translateKo(data.q);
      const { to1688Search } = await import("./1688-url.server");
      return { zh, zhUrl: zh ? to1688Search(zh) : "" };
    } catch {
      return { zh: "", zhUrl: "" };
    }
  });
