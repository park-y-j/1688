import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "소개 | 일육팔팔" },
      {
        name: "description",
        content:
          "일육팔팔.com은 중국 1688 도매 상품을 찾고 소싱하는 시작페이지입니다.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">사이트</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">소개</h1>
      <div className="mt-6 max-w-2xl text-base leading-relaxed text-ink">
        <p>
          일육팔팔.com은 중국 1688 도매 상품을 찾고 소싱하는 시작페이지입니다. 검색창에
          원하는 상품을 입력하면 1688 검색 결과로 이동하고, 카테고리와 인기 키워드로
          빠르게 접근할 수 있습니다. 구매대행이나 위탁판매 문의는 010-3252-1688로 연락
          주시면 됩니다. 이 사이트는 광고 수익과 구매대행 문의 전환을 목적으로 운영됩니다.
        </p>
      </div>
    </main>
  );
}
