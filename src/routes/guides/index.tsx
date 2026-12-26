import { createFileRoute, Link } from "@tanstack/react-router";
import { guides } from "@/lib/site-data";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: "소싱 가이드 | 일육팔팔" },
      {
        name: "description",
        content: "1688 검색, 가격 비교, 구매대행, 배송, 품질 확인을 다루는 가이드 목록입니다.",
      },
    ],
  }),
  component: GuideIndex,
});

function GuideIndex() {
  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">콘텐츠</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">1688 소싱 가이드</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        검색창은 1688로 보내고, 이 글은 보내기 전에 무엇을 볼지 적어 둡니다.
      </p>
      <ul className="mt-6 grid gap-3">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              to="/guides/$slug"
              params={{ slug: guide.slug }}
              className="block rounded-card border border-line bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-3 text-xs font-bold text-muted">
                <span className="text-accent">{guide.category}</span>
                <span>{guide.readMin}분</span>
              </div>
              <h2 className="mt-2 text-lg font-black">{guide.title}</h2>
              <p className="mt-2 text-sm text-muted">{guide.dek}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
