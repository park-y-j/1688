import iconv from "iconv-lite";

export function to1688Search(query: string) {
  const keyword = query.trim();
  const gbk = encodeGbkKeyword(keyword);
  if (gbk) {
    return `https://s.1688.com/selloffer/offer_search.htm?keywords=${gbk}`;
  }
  return `https://s.1688.com/selloffer/offer_search.htm?charset=utf8&keywords=${encodeURIComponent(keyword)}`;
}

function encodeGbkKeyword(text: string) {
  if (!text) return "";
  const bytes = iconv.encode(text, "gbk");
  if (iconv.decode(bytes, "gbk") !== text) return "";
  return Array.from(bytes, (byte) => `%${byte.toString(16).toUpperCase().padStart(2, "0")}`).join("");
}
