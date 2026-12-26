import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "개인정보처리방침 | 일육팔팔" },
      {
        name: "description",
        content: "일육팔팔.com 개인정보처리방침입니다.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">정책</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">개인정보처리방침</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink">
        <p>
          일육팔팔.com은 사이트 운영에 필요한 최소한의 정보만 처리합니다. 문의 시 전달된
          연락처는 해당 문의 처리 목적으로만 사용하며, 서버에 별도 저장하지 않습니다.
          방문 기록은 애드센스와 접속 통계 목적으로 쿠키를 사용할 수 있습니다. 이용자는
          언제든지 이메일 또는 전화를 통해 정보 열람과 삭제를 요청할 수 있습니다. 정책
          변경 시 이 페이지에 날짜와 함께 공지합니다.
        </p>
        <p className="text-sm text-muted">최종 확인: 2026-12-19</p>
      </div>
    </main>
  );
}
