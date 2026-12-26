import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { AdSlot } from "@/components/layout";
import { translateSearchKeyword } from "@/lib/translate-keyword";
import { relatedGuides } from "@/lib/site-data";

const searchSchema = z.object({
  q: z.string().catch(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({ q: search.q }),
  loader: async ({ deps }) => {
    const q = deps.q.trim();
    if (!q) return { zh: "", zhUrl: "" };
    return translateSearchKeyword({ data: { q } });
  },
  head: ({ match }) => {
    const q = match.search.q;
    return {
      meta: [
        {
          title: q ? `${q} 1688 검색 | 일육팔팔` : "1688 검색 | 일육팔팔",
        },
        {
          name: "description",
          content: "한국어 상품명을 1688 검색으로 연결하고, 같은 말의 중국어를 복사할 수 있게 보여 줍니다.",
        },
      ],
    };
  },
  component: SearchPage,
});

function SearchPage() {
  const navigate = useNavigate();
  const { q } = Route.useSearch();
  const { zh, zhUrl } = Route.useLoaderData();
  const keyword = q.trim();
  const chinese = zh.trim();
  const related = relatedGuides(keyword);
  const [value, setValue] = useState(keyword);
  const [error, setError] = useState("");

  useEffect(() => {
    setValue(keyword);
  }, [keyword]);

  function onKoreanSearch(event: FormEvent) {
    event.preventDefault();
    const next = value.trim();
    if (!next) {
      setError("찾을 상품을 입력하세요.");
      return;
    }
    setError("");
    window.open(
      `https://s.1688.com/selloffer/offer_search.htm?charset=utf8&keywords=${encodeURIComponent(next)}`,
      "_blank",
      "noopener,noreferrer",
    );
    if (next !== keyword) {
      void navigate({ to: "/search", search: { q: next } });
    }
  }

  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">검색 확인</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">
        {keyword ? keyword : "검색어가 없습니다"}
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        {keyword
          ? "위 검색은 한국어로 1688을 엽니다. 아래 버튼은 번역된 중국어로 1688을 엽니다."
          : "상품 이름을 입력하면 1688 검색으로 넘기기 전에 이 화면에서 한 번 확인합니다."}
      </p>

      <form onSubmit={onKoreanSearch} className="mt-6 w-full min-w-0 max-w-2xl">
        <label className="sr-only" htmlFor="confirm-q">
          1688 한국어 검색
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="confirm-q"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="예: 소형 선풍기"
            className="min-h-14 w-full min-w-0 flex-1 rounded-2xl border border-line bg-surface px-4 text-base text-ink outline-none ring-accent/40 placeholder:text-muted focus:ring-2"
          />
          <button
            type="submit"
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-base font-bold text-on-accent"
          >
            <Search className="size-5" aria-hidden="true" />
            1688 검색
          </button>
        </div>
        {error ? <p className="mt-2 text-sm font-semibold text-accent">{error}</p> : null}
      </form>

      {keyword ? (
        <>
          <p className="mt-6 text-base text-ink">
            {keyword}
            {" : "}
            {chinese ? (
              <span className="select-all font-bold">{chinese}</span>
            ) : (
              <span className="text-muted">번역을 가져오지 못했습니다</span>
            )}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {chinese ? (
              <a
                href={zhUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-base font-bold text-on-accent"
              >
                1688에서 바로 보기
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </a>
            ) : null}
            <Link
              to="/inquiry"
              search={{ q: keyword }}
              className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-ink px-5 text-base font-bold"
            >
              이 키워드로 구매대행 문의
            </Link>
          </div>
        </>
      ) : null}

      <div className="mt-8">
        <AdSlot />
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-black">이어서 읽을 가이드</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {related.map((guide) => (
            <li key={guide.slug}>
              <Link
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                className="block h-full rounded-card border border-line bg-surface p-4"
              >
                <span className="text-xs font-bold text-accent">{guide.category}</span>
                <span className="mt-1 block font-black">{guide.title}</span>
                <span className="mt-2 block text-sm text-muted">{guide.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
