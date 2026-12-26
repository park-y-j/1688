import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AdSlot } from "@/components/layout";
import { getGuide, guides } from "@/lib/site-data";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | 일육팔팔` },
          { name: "description", content: loaderData.dek },
        ]
      : [{ title: "가이드 | 일육팔팔" }],
  }),
  notFoundComponent: GuideMissing,
  component: GuidePage,
});

function GuideMissing() {
  return (
    <main className="container-page py-16">
      <h1 className="text-2xl font-black">없는 가이드입니다</h1>
      <Link to="/guides" className="mt-4 inline-flex min-h-11 items-center font-bold text-accent">
        목록으로
      </Link>
    </main>
  );
}

function GuidePage() {
  const guide = Route.useLoaderData();
  const more = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <main className="container-page py-8">
      <Link to="/guides" className="text-sm font-bold text-muted">
        가이드
      </Link>
      <p className="mt-4 text-sm font-bold text-accent">{guide.category}</p>
      <h1 className="mt-2 max-w-2xl text-3xl font-black leading-tight tracking-tight">
        {guide.title}
      </h1>
      <p className="mt-3 max-w-2xl text-base text-muted">{guide.dek}</p>
      <p className="mt-2 text-xs font-semibold text-muted">읽는 시간 {guide.readMin}분</p>

      <div className="mt-6 max-w-2xl">
        <AdSlot />
      </div>

      <article className="mt-8 max-w-2xl">
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-xl font-black tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-3 text-base text-ink">
                {paragraph}
              </p>
            ))}
            {section.image ? (
              <figure className="mt-4 overflow-hidden rounded-2xl border border-line">
                <img
                  src={section.image}
                  alt={section.imageAlt ?? section.heading}
                  className="w-full"
                />
              </figure>
            ) : null}
            {section.points ? (
              <ul className="mt-3 grid gap-2">
                {section.points.map((point) => (
                  <li
                    key={point.slice(0, 24)}
                    className="rounded-2xl border border-line bg-surface px-4 py-3 text-sm"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        {guide.query ? (
          <Link
            to="/search"
            search={{ q: guide.query }}
            className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-accent px-5 font-bold text-on-accent"
          >
            {guide.query} 1688 검색
          </Link>
        ) : null}
        <Link
          to="/inquiry"
          search={{ q: guide.category }}
          className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-ink px-5 font-bold"
        >
          구매대행 문의
        </Link>
      </div>

      <section className="mt-12">
        <h2 className="text-lg font-black">다른 글</h2>
        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {more.map((item) => (
            <li key={item.slug}>
              <Link
                to="/guides/$slug"
                params={{ slug: item.slug }}
                className="block h-full rounded-card border border-line bg-surface p-4"
              >
                <span className="text-xs font-bold text-accent">{item.category}</span>
                <span className="mt-1 block font-black">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
