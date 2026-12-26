import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Baby,
  BookOpen,
  Fan,
  Scale,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { AdSlot, SearchForm } from "@/components/layout";
import { categories, guides, popularQueries, priceExamples, type Category } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  component: Home,
});

const categoryIcons = {
  fashion: Shirt,
  bags: ShoppingBag,
  home: UtensilsCrossed,
  kids: Baby,
  beauty: Sparkles,
  appliance: Fan,
} as const;

const picks = [
  {
    ko: "아동 라운지웨어",
    zh: "儿童家居服",
    note: "도매 구간부터",
    image: "/guides/kids-product.jpg",
  },
  {
    ko: "소형 선풍기",
    zh: "小风扇",
    note: "수량 따라 단가",
    image: "/guides/fan-specs.jpg",
  },
  {
    ko: "주방·수납",
    zh: "厨房收纳",
    note: "샘플 후 박스",
    image: "/guides/detail-measure.jpg",
  },
];

const steps = [
  {
    icon: Search,
    title: "키워드를 적는다",
    body: "상품 종류만 적어도 확인 화면을 거쳐 1688 검색으로 이어집니다.",
    to: "/search" as const,
    search: { q: "아동 라운지웨어" },
  },
  {
    icon: Scale,
    title: "단가 뒤에 비용을 붙인다",
    body: "환율, 운임, 수수료, 세금을 빼기 전에는 마진이 아닙니다.",
    to: "/cost" as const,
    search: undefined,
  },
  {
    icon: BookOpen,
    title: "가이드를 읽고 확인",
    body: "첫 거래는 샘플로 보고, 반복이면 구매대행이나 직접 결제를 고릅니다.",
    to: "/guides/$slug" as const,
    params: { slug: "start" },
  },
];

function Home() {
  const featured = guides.slice(0, 6);
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "fashion");
  const active = categories.find((category) => category.id === activeId) ?? categories[0];

  return (
    <main>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid min-w-0 items-center gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-wide text-accent">1688 시작페이지</p>
            <h1 className="mt-3 max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              같은 제품,
              <br />
              더 싸게 찾는 방법
            </h1>
            <p className="mt-4 max-w-lg text-base text-muted">
              한글 상품명을 입력하면 확인 화면에서 중국어 검색어를 고르고, 1688 상품 검색으로 넘어갑니다.
            </p>
            <div className="mt-6">
              <SearchForm />
            </div>
            <a
              href="https://www.1688.com/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-2xl border border-ink bg-surface px-4 text-sm font-bold text-ink"
            >
              1688 바로가기
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs font-bold text-muted">인기 검색어</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {popularQueries.map((query) => (
                <Link
                  key={query.ko}
                  to="/search"
                  search={{ q: query.ko }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-bg px-3 text-sm font-semibold text-ink"
                >
                  <Search className="size-3.5 text-accent" aria-hidden="true" />
                  <span>{query.ko}</span>
                  <span className="text-xs font-medium text-muted">{query.zh}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="min-w-0 rounded-card bg-ink p-5 text-surface sm:p-6">
            <p className="text-sm font-bold text-accent">추천 검색어</p>
            <p className="mt-1 text-sm text-on-accent/80">판매량 순위가 아닙니다. 누르면 검색 확인으로 갑니다.</p>
            <ul className="mt-4 grid gap-2">
              {picks.map((pick) => (
                <li key={pick.ko}>
                  <Link
                    to="/search"
                    search={{ q: pick.ko }}
                    className="flex min-h-16 items-center gap-3 rounded-2xl bg-surface/10 px-3 py-2 transition-colors hover:bg-surface/20"
                  >
                    <img
                      src={pick.image}
                      alt=""
                      className="size-12 shrink-0 rounded-xl object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{pick.ko}</span>
                      <span className="block text-xs text-on-accent/70">{pick.zh}</span>
                    </span>
                    <span className="shrink-0 text-xs text-on-accent/80">{pick.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="container-page py-8">
        <AdSlot />
      </div>

      <section className="container-page pb-4">
        <h2 className="text-xl font-black tracking-tight">상품 카테고리</h2>
        <p className="mt-1 text-sm text-muted">
          카테고리를 고르면 관련 검색어가 나옵니다. 검색어를 누르면 1688 확인 화면으로 갑니다.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id}>
              <CategoryCard
                category={category}
                selected={category.id === active?.id}
                onSelect={() => setActiveId(category.id)}
              />
            </li>
          ))}
        </ul>
        {active ? (
          <div className="mt-4 rounded-card border border-line bg-surface p-4">
            <p className="text-sm font-black">{active.label} 검색어</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {active.keywords.map((keyword) => (
                <Link
                  key={keyword.ko}
                  to="/search"
                  search={{ q: keyword.ko }}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-bg px-3 text-sm font-semibold"
                >
                  {keyword.ko}
                  <span className="text-xs font-medium text-muted">{keyword.zh}</span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="container-page py-10">
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-xl font-black tracking-tight">소싱 가이드</h2>
          <Link to="/guides" className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-accent">
            전체 보기
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {featured.map((guide) => (
            <li key={guide.slug}>
              <Link
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                className="flex h-full flex-col rounded-card border border-line bg-surface p-5"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-bg text-accent">
                  <BookOpen className="size-4" aria-hidden="true" />
                </span>
                <span className="mt-3 text-xs font-bold text-accent">{guide.category}</span>
                <span className="mt-1 text-lg font-black leading-snug">{guide.title}</span>
                <span className="mt-2 flex-1 text-sm text-muted">{guide.dek}</span>
                <span className="mt-4 text-sm font-semibold">{guide.readMin}분 읽기</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-4">
        <h2 className="text-xl font-black tracking-tight">진행은 세 단계</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Link
                to={step.to}
                params={"params" in step ? step.params : undefined}
                search={"search" in step ? step.search : undefined}
                className="flex h-full flex-col rounded-card border border-line bg-surface p-5"
              >
                <step.icon className="size-5 text-accent" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold text-muted">0{index + 1}</p>
                <h3 className="mt-1 font-black">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.body}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page py-10">
        <h2 className="text-xl font-black tracking-tight">가격 비교와 원가 계산</h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          아래 숫자는 간격만 보여주는 예상 예시입니다. 확정 단가나 판매량이 아닙니다. 실제 원가는 환율, 수량, 운임, 수수료를 넣어 계산합니다.
        </p>
        <div className="mt-4 overflow-hidden rounded-card border border-line bg-surface">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">국내 판매가와 1688 도매 구간 예상 예시</caption>
            <thead className="bg-bg text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">항목</th>
                <th className="px-4 py-3 font-semibold">예상 구간</th>
              </tr>
            </thead>
            <tbody>
              {priceExamples.map((row) => (
                <tr key={row.item} className="border-t border-line">
                  <th className="px-4 py-3 font-bold break-words">{row.item}</th>
                  <td className="px-4 py-3 break-words">
                    <span className="font-semibold">{row.retail}</span>
                    <span className="mt-0.5 block text-xs text-muted">{row.note}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:gap-4">
          <Link
            to="/guides/$slug"
            params={{ slug: "price-gap" }}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-accent"
          >
            <Scale className="size-4" aria-hidden="true" />
            비교 순서 읽기
          </Link>
          <Link to="/cost" className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-ink">
            내 숫자로 개당 원가 계산
          </Link>
        </div>
      </section>
    </main>
  );
}

function CategoryCard({
  category,
  selected,
  onSelect,
}: {
  category: Category;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = categoryIcons[category.id as keyof typeof categoryIcons] ?? Search;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={
        selected
          ? "flex h-full min-h-28 w-full flex-col rounded-card border border-accent bg-surface p-3 text-left"
          : "flex h-full min-h-28 w-full flex-col rounded-card border border-line bg-surface p-3 text-left"
      }
    >
      <span className="flex items-center gap-2">
        <img src={category.image} alt="" className="size-10 rounded-lg object-cover" />
        <Icon className="size-4 text-accent" aria-hidden="true" />
      </span>
      <span className="mt-2 font-black">{category.label}</span>
      <span className="text-sm text-muted">{category.blurb}</span>
    </button>
  );
}
