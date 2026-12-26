import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";

const searchSchema = z.object({
  q: z.string().catch(""),
});

export const Route = createFileRoute("/inquiry")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "구매대행 문의 | 일육팔팔" },
      {
        name: "description",
        content: "1688 상품 키워드와 수량을 정리해 구매대행을 문의하는 화면입니다.",
      },
    ],
  }),
  component: InquiryPage,
});

function InquiryPage() {
  const { q } = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [keyword, setKeyword] = useState(q);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [qty, setQty] = useState("샘플");
  const [memo, setMemo] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!keyword.trim() || !phone.trim()) {
      setError("상품 키워드와 연락처를 입력하세요.");
      return;
    }
    setError("");
    setSent(true);
  }

  const sms = `sms:01032521688?body=${encodeURIComponent(
    `[일육팔팔 문의]\n상품: ${keyword}\n수량: ${qty}\n이름: ${name}\n연락처: ${phone}\n${memo}`,
  )}`;

  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">구매대행</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">문의 남기기</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        검색으로 찾은 키워드, 수량, 색상을 적으면 확인용 문자가 열립니다. 급하면{" "}
        <a href="tel:01032521688" className="font-bold text-ink">
          010-3252-1688
        </a>
        로 바로 연결하세요. 입력 내용은 이 기기에만 있고 서버에 저장하지 않습니다.
      </p>

      {sent ? (
        <div className="mt-6 max-w-lg rounded-card border border-line bg-surface p-5">
          <h2 className="text-lg font-black">문의 내용을 정리했습니다</h2>
          <p className="mt-2 text-sm text-muted">
            {keyword} · {qty}
            {name ? ` · ${name}` : ""}
          </p>
          <a
            href={sms}
            className="mt-4 inline-flex min-h-14 items-center justify-center rounded-2xl bg-accent px-5 font-bold text-on-accent"
          >
            문자로 보내기
          </a>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 grid max-w-lg gap-3">
          <Field label="상품 키워드" value={keyword} onChange={setKeyword} />
          <Field label="이름" value={name} onChange={setName} />
          <Field label="연락처" value={phone} onChange={setPhone} />
          <label className="grid gap-1 text-sm font-semibold">
            수량
            <select
              value={qty}
              onChange={(event) => setQty(event.target.value)}
              className="min-h-12 rounded-2xl border border-line bg-surface px-3 font-medium"
            >
              <option>샘플</option>
              <option>10개 내외</option>
              <option>박스 단위</option>
              <option>아직 모름</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            색상·메모
            <textarea
              value={memo}
              onChange={(event) => setMemo(event.target.value)}
              rows={4}
              className="rounded-2xl border border-line bg-surface px-3 py-3 font-medium"
              placeholder="원하는 색, 확인할 사이즈, 일정"
            />
          </label>
          {error ? <p className="text-sm font-semibold text-accent">{error}</p> : null}
          <button
            type="submit"
            className="min-h-14 rounded-2xl bg-ink font-bold text-surface"
          >
            문의 정리하기
          </button>
        </form>
      )}
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm font-semibold">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 rounded-2xl border border-line bg-surface px-3 font-medium"
      />
    </label>
  );
}
