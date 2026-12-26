import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "이용약관 | 일육팔팔" },
      {
        name: "description",
        content: "일육팔팔.com 이용약관입니다.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">정책</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">이용약관</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink">
        <p>
          이 사이트의 모든 콘텐츠와 구조는 운영자 소유입니다. 1688 검색 결과는 외부
          사이트로 이동하며, 해당 상품의 품질과 배송은 1688 및 판매자 책임입니다.
          구매대행 문의는 상담 성격이며 계약이 아닙니다. 사이트 이용으로 발생하는 문제에
          대해 운영자는 고의 또는 중대한 과실이 없는 한 책임을 지지 않습니다. 약관은 공지와
          함께 변경될 수 있습니다.
        </p>
        <p className="text-sm text-muted">최종 확인: 2026-12-19</p>
      </div>
    </main>
  );
}
