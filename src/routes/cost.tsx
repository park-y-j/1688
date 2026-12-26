import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/cost")({
  head: () => ({
    meta: [
      { title: "원가 계산 | 일육팔팔" },
      {
        name: "description",
        content: "1688 단가, 수량, 환율, 운임, 수수료로 개당 대략 원가를 계산합니다.",
      },
    ],
  }),
  component: CostPage,
});

function parseAmount(value: string) {
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function won(value: number) {
  return `${Math.round(value).toLocaleString("ko-KR")}원`;
}

function shown(value: string) {
  const trimmed = value.trim();
  return trimmed || "0";
}

function CostPage() {
  const [price, setPrice] = useState("7.9");
  const [qty, setQty] = useState("10");
  const [rate, setRate] = useState("200");
  const [chinaShip, setChinaShip] = useState("0");
  const [intlShip, setIntlShip] = useState("15000");
  const [fee, setFee] = useState("0");
  const [taxRate, setTaxRate] = useState("0");

  const result = useMemo(() => {
    const unitCny = parseAmount(price);
    const count = parseAmount(qty);
    const fx = parseAmount(rate);
    const chinaCny = parseAmount(chinaShip);
    const intl = parseAmount(intlShip);
    const agency = parseAmount(fee);
    const taxPct = parseAmount(taxRate);
    const ready = count > 0 && unitCny > 0 && fx > 0;
    const unitKrw = unitCny * fx;
    const goods = unitKrw * count;
    const chinaKrw = chinaCny * fx;
    const tax = ((goods + chinaKrw + intl) * taxPct) / 100;
    const total = goods + chinaKrw + intl + agency + tax;
    const each = count > 0 ? total / count : 0;
    return { unitCny, count, fx, chinaCny, unitKrw, goods, chinaKrw, intl, agency, taxPct, tax, each, total, ready };
  }, [price, qty, rate, chinaShip, intlShip, fee, taxRate]);

  const cnyText = shown(price);
  const qtyText = shown(qty);
  const rateText = shown(rate);
  const chinaText = shown(chinaShip);
  const intlText = shown(intlShip);
  const feeText = shown(fee);
  const taxText = shown(taxRate);
  const unitText = result.ready ? Math.round(result.unitKrw).toLocaleString("ko-KR") : "0";

  const rows = [
    {
      label: "샘플단가",
      value: result.ready ? won(result.unitKrw) : "—",
      note: `위안단가*환율(${cnyText}위안단가*${rateText}환율)`,
      estimate: false,
    },
    {
      label: "샘플총계",
      value: result.ready ? won(result.goods) : "—",
      note: `단가*수량(${unitText}단가*${qtyText}개)`,
      estimate: false,
    },
    {
      label: "중국 내 운임",
      value: result.ready ? won(result.chinaKrw) : "—",
      note: `위안운임*환율(${chinaText}위안운임*${rateText}환율)`,
      estimate: true,
    },
    {
      label: "국제 배송비",
      value: won(result.intl),
      note: `입력한 한국행 합계(${intlText}원)`,
      estimate: true,
    },
    {
      label: "구매대행 수수료",
      value: won(result.agency),
      note: `입력한 수수료(${feeText}원)`,
      estimate: true,
    },
    {
      label: "관세·세금",
      value: result.ready ? won(result.tax) : "—",
      note: `(샘플총계+중국운임+국제배송비)*${taxText}%`,
      estimate: true,
    },
    {
      label: "개당 원가",
      value: result.ready ? won(result.each) : "—",
      note: `총액÷수량(${result.ready ? Math.round(result.total).toLocaleString("ko-KR") : "0"}÷${qtyText}개)`,
      estimate: false,
    },
    {
      label: "총액",
      value: result.ready ? won(result.total) : "—",
      note: "샘플총계+중국운임+국제배송비+수수료+관세",
      estimate: false,
    },
  ];

  return (
    <main className="container-page py-8">
      <p className="text-sm font-bold text-accent">계산</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">대략 개당 원가</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        위안 단가, 수량, 환율은 직접 넣는 값입니다. 중국 내 운임, 국제 배송비, 수수료, 관세는 확인 전이면 예상치로 두세요.
      </p>

      <MoneyTool />

      <form className="mt-6 grid gap-3 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
        <Field id="price" label="단가 (위안)" value={price} onChange={setPrice} placeholder="7.9" />
        <Field id="qty" label="수량" value={qty} onChange={setQty} placeholder="10" />
        <Field id="rate" label="환율 (원/위안)" value={rate} onChange={setRate} placeholder="200" />
        <Field id="china" label="중국 내 운임 (위안, 예상)" value={chinaShip} onChange={setChinaShip} placeholder="0" />
        <Field id="intl" label="국제 배송비 (원, 예상)" value={intlShip} onChange={setIntlShip} placeholder="15000" />
        <Field id="fee" label="구매대행 수수료 (원, 예상)" value={fee} onChange={setFee} placeholder="0" />
        <Field id="tax" label="관세·세금 (%, 예상)" value={taxRate} onChange={setTaxRate} placeholder="0" />
      </form>

      <div className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
        <table className="w-full table-fixed text-left text-sm">
          <caption className="sr-only">개당 원가 계산 결과</caption>
          <thead className="bg-bg text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">항목</th>
              <th className="px-4 py-3 font-semibold">금액</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th className="px-4 py-3 font-bold break-words">
                  {row.label}
                  {row.estimate ? (
                    <span className="ml-2 rounded-full bg-bg px-2 py-0.5 text-[11px] font-bold text-muted">예상</span>
                  ) : null}
                  <span className="mt-0.5 block text-xs font-medium text-muted">{row.note}</span>
                </th>
                <td
                  className={
                    row.label === "개당 원가"
                      ? "px-4 py-3 text-lg font-black text-accent break-words"
                      : "px-4 py-3 font-semibold break-words"
                  }
                >
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 max-w-xl text-xs text-muted">
        환율과 청구 금액은 직접 넣는 값입니다. 실제 단가, 운임, 세율이 바뀌면 결과도 바뀝니다.
      </p>
      <Link
        to="/inquiry"
        search={{ q: "" }}
        className="mt-4 inline-flex min-h-14 items-center justify-center rounded-2xl bg-accent px-5 font-bold text-on-accent"
      >
        이 수량으로 구매대행 문의
      </Link>
    </main>
  );
}

function moneyText(value: number, digits: number) {
  if (!Number.isFinite(value)) return "0";
  const fixed = value.toFixed(digits);
  if (digits === 0) return fixed;
  return fixed.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
}

function MoneyTool() {
  const [cnyRate, setCnyRate] = useState("200");
  const [usdRate, setUsdRate] = useState("1337");
  const [cny, setCny] = useState("7.9");
  const [krw, setKrw] = useState("1580");
  const [usd, setUsd] = useState("1.18");
  const [source, setSource] = useState<"cny" | "krw" | "usd">("cny");

  function sync(source: "cny" | "krw" | "usd", next: { cny: string; krw: string; usd: string; cnyRate: string; usdRate: string }) {
    const cnyFx = parseAmount(next.cnyRate);
    const usdFx = parseAmount(next.usdRate);
    const cnyAmount = parseAmount(next.cny);
    const krwAmount = parseAmount(next.krw);
    const usdAmount = parseAmount(next.usd);
    if (source === "cny") {
      const wonAmount = cnyAmount * cnyFx;
      setKrw(moneyText(wonAmount, 0));
      setUsd(usdFx > 0 ? moneyText(wonAmount / usdFx, 2) : "0");
      return;
    }
    if (source === "krw") {
      setCny(cnyFx > 0 ? moneyText(krwAmount / cnyFx, 2) : "0");
      setUsd(usdFx > 0 ? moneyText(krwAmount / usdFx, 2) : "0");
      return;
    }
    const wonAmount = usdAmount * usdFx;
    setKrw(moneyText(wonAmount, 0));
    setCny(cnyFx > 0 ? moneyText(wonAmount / cnyFx, 2) : "0");
  }

  return (
    <section className="mt-6 rounded-card border border-line bg-surface p-4">
      <h2 className="text-lg font-black">위안 · 원가 · 달러</h2>
      <p className="mt-1 text-sm text-muted">금액 하나를 고치면 나머지 둘이 따라 바뀝니다. 환율은 직접 넣는 값입니다.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field
          id="cny-rate"
          label="위안 환율 (원/위안)"
          value={cnyRate}
          placeholder="200"
          onChange={(value) => {
            setCnyRate(value);
            sync(source, { cny, krw, usd, cnyRate: value, usdRate });
          }}
        />
        <Field
          id="usd-rate"
          label="달러 환율 (원/달러)"
          value={usdRate}
          placeholder="1337"
          onChange={(value) => {
            setUsdRate(value);
            sync(source, { cny, krw, usd, cnyRate, usdRate: value });
          }}
        />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Field
          id="cny-amount"
          label="위안화"
          value={cny}
          placeholder="7.9"
          onChange={(value) => {
            setCny(value);
            setSource("cny");
            sync("cny", { cny: value, krw, usd, cnyRate, usdRate });
          }}
        />
        <Field
          id="krw-amount"
          label="원가 (원)"
          value={krw}
          placeholder="1580"
          onChange={(value) => {
            setKrw(value);
            setSource("krw");
            sync("krw", { cny, krw: value, usd, cnyRate, usdRate });
          }}
        />
        <Field
          id="usd-amount"
          label="달러"
          value={usd}
          placeholder="1.18"
          onChange={(value) => {
            setUsd(value);
            setSource("usd");
            sync("usd", { cny, krw, usd: value, cnyRate, usdRate });
          }}
        />
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="grid gap-1 text-sm font-bold" htmlFor={id}>
      {label}
      <input
        id={id}
        inputMode="decimal"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-14 w-full min-w-0 rounded-2xl border border-line bg-surface px-4 text-base font-semibold text-ink outline-none ring-accent/40 focus:ring-2"
      />
    </label>
  );
}
