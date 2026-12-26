import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-surface/90 backdrop-blur-sm">
      <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
        <Link to="/" className="flex items-center gap-2 min-h-11">
          <span className="rounded-md bg-accent px-2 py-1 text-sm font-black tracking-tight text-on-accent">
            1688
          </span>
          <span className="text-base font-black tracking-tight">일육팔팔</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold">
          <Link
            to="/guides"
            className="rounded-full px-3 py-2 min-h-11 inline-flex items-center text-ink hover:bg-bg"
          >
            소싱 가이드
          </Link>
          <Link
            to="/cost"
            className="rounded-full px-3 py-2 min-h-11 inline-flex items-center text-ink hover:bg-bg"
          >
            원가 계산
          </Link>
          <Link
            to="/inquiry"
            search={{ q: "" }}
            className="rounded-full bg-ink px-3 py-2 min-h-11 inline-flex items-center text-surface"
          >
            문의
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line mt-16">
      <div className="container-page py-8 grid gap-4 text-sm text-muted">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-black text-ink">일육팔팔</span>
          <a href="tel:01032521688" className="inline-flex items-center gap-1 font-semibold text-ink">
            <Phone className="size-4" aria-hidden="true" />
            010-3252-1688
          </a>
        </div>
        <p className="max-w-2xl">
          1688.com은 알리바바 그룹의 중국 내수 도매 플랫폼입니다. 일육팔팔은 그 상품을
          찾기 위한 독립 안내 사이트이며, 1688의 공식 사이트가 아닙니다. 가격·재고·배송은
          판매자와 수량에 따라 달라집니다.
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
          <Link to="/about" className="text-ink hover:underline">
            소개
          </Link>
          <Link to="/inquiry" search={{ q: "" }} className="text-ink hover:underline">
            문의
          </Link>
          <Link to="/privacy" className="text-ink hover:underline">
            개인정보처리방침
          </Link>
          <Link to="/terms" className="text-ink hover:underline">
            이용약관
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export function SearchForm({
  initial = "",
  size = "hero",
}: {
  initial?: string;
  size?: "hero" | "compact";
}) {
  const navigate = useNavigate();
  const [value, setValue] = useState(initial);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const q = value.trim();
    if (!q) {
      setError("찾을 상품을 입력하세요.");
      return;
    }
    setError("");
    void navigate({ to: "/search", search: { q } });
  }

  const hero = size === "hero";

  return (
    <form onSubmit={onSubmit} className="w-full min-w-0">
      <label className="sr-only" htmlFor={hero ? "hero-q" : "compact-q"}>
        1688 상품 검색
      </label>
      <div
        className={
          hero
            ? "flex flex-col gap-2 sm:flex-row"
            : "flex flex-col gap-2 sm:flex-row"
        }
      >
        <input
          id={hero ? "hero-q" : "compact-q"}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="예: 아동 라운지웨어, 선풍기, 가발"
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
  );
}

export function AdSlot({ label = "광고" }: { label?: string }) {
  return (
    <aside
      aria-label={label}
      className="flex min-h-24 items-center justify-center rounded-card border border-dashed border-line bg-surface text-xs font-semibold tracking-wide text-muted"
    >
      {label}
    </aside>
  );
}

export function OutLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-accent px-5 text-base font-bold text-on-accent"
    >
      {children}
      <ArrowUpRight className="size-5" aria-hidden="true" />
    </a>
  );
}
