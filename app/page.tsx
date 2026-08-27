import BeforeAfterCard from "@/components/BeforeAfterCard";
import ClaimStatusBadge from "@/components/ClaimStatusBadge";
import { sampleMetrics } from "@/data/seed-content/sample-metrics";

const featureSections = [
  {
    href: "/journey",
    emoji: "⚡",
    title: "The timeline",
    desc: "2014 → now. Policy shifts, national events, era by era.",
    accent: "muted",
  },
  {
    href: "/achievements",
    emoji: "📈",
    title: "What changed",
    desc: "Sector-by-sector record — digital infra to welfare to security.",
    accent: "muted",
  },
  {
    href: "/schemes",
    emoji: "🏛️",
    title: "Schemes & programs",
    desc: "Government claims vs. what the evidence actually shows.",
    accent: "muted",
  },
  {
    href: "/projects",
    emoji: "🔧",
    title: "Project delivery",
    desc: "Timelines, agencies, audits — the receipts on infrastructure.",
    accent: "muted",
  },
  {
    href: "/map",
    emoji: "🗺️",
    title: "Regional map",
    desc: "Where delivery, attention, and strategic events cluster.",
    accent: "muted",
  },
  {
    href: "/methodology",
    emoji: "🔍",
    title: "How we verify",
    desc: "Source tiers, claim labels, and our editorial rules.",
    accent: "muted",
  },
];

const editorialPrinciples = [
  "Every claim → source. No source → labeled.",
  "Wins and controversies, same evidence bar.",
  "Contested ≠ hidden. We show the disagreement.",
  "Built for informed reading, not hot takes.",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="border-b border-[#111111]">

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

          {/* Top metadata */}
          <div className="flex items-center justify-between border-b border-[#d1d1cc] py-4">

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]">
              India / The Record
            </span>

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6d6d68]">
              Issue 01
            </span>

          </div>


          {/* Hero */}
          <div className="grid lg:grid-cols-12">

            <div className="lg:col-span-9 py-16 sm:py-20 lg:py-28">

              <div className="mb-8 flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-[#e52222]" />

                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#e52222]">
                  All sourced
                </span>

              </div>


              <h1 className="max-w-[1150px] font-display text-[clamp(4rem,11vw,10rem)] font-medium leading-[0.82] tracking-[-0.065em] text-[#111111]">

                India{" "}

                <span className="text-[#e52222]">
                  2014 → now.
                </span>

              </h1>


              <p className="mt-8 max-w-[700px] font-display text-[clamp(1.8rem,3.5vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-[#111111]">

                Every claim. Receipts attached.

              </p>


              <p className="mt-8 max-w-[650px] text-[15px] leading-7 text-[#555550]">
                Policy, infrastructure, and political history are archived with the same standard for wins and disputes.
                Government claims are labeled as claims, and contested facts stay contested.
              </p>


              <div className="mt-10 flex flex-wrap gap-3">

                <a
                  href="/journey"
                  className="inline-flex items-center border border-[#111111] bg-[#111111] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-[#e52222] hover:bg-[#e52222]"
                >
                  Start the timeline →
                </a>

                <a
                  href="/achievements"
                  className="inline-flex items-center border border-[#111111] bg-transparent px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  See the record
                </a>

              </div>

            </div>


            {/* Right-side stats */}
            <div className="lg:col-span-3 lg:border-l lg:border-[#d1d1cc]">

              {[
                {
                  label: "Claims tracked",
                  value: "40+",
                },
                {
                  label: "Source tiers",
                  value: "3",
                },
                {
                  label: "Status labels",
                  value: "5",
                },
                {
                  label: "Key sectors",
                  value: "12+",
                },
              ].map((stat, index) => (

                <div
                  key={stat.label}
                  className={`flex min-h-[130px] flex-col justify-between border-b border-[#d1d1cc] p-5 sm:p-6 lg:min-h-[145px] ${
                    index === 0 ? "lg:pt-28" : ""
                  }`}
                >

                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6d6d68]">
                    {stat.label}
                  </span>

                  <span className="font-display text-5xl font-medium leading-none tracking-[-0.05em] text-[#111111]">
                    {stat.value}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PRINCIPLES
      ===================================================== */}

      <section className="border-b border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

          <div className="border-x border-[#d1d1cc]">

            <div className="border-b border-[#d1d1cc] px-5 py-4">

              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6d6d68]">
                How this archive rolls
              </span>

            </div>


            <div className="grid sm:grid-cols-2 lg:grid-cols-4">

              {editorialPrinciples.map((item, i) => (

                <div
                  key={item}
                  className={`p-5 sm:p-6 ${
                    i !== editorialPrinciples.length - 1
                      ? "border-b border-[#d1d1cc] lg:border-b-0 lg:border-r"
                      : ""
                  }`}
                >

                  <div className="mb-5 font-mono text-[10px] font-bold text-[#e52222]">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <p className="max-w-[250px] text-sm leading-6 text-[#252525]">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CLAIM STATUS TICKER
      ===================================================== */}

      <section className="overflow-hidden border-b border-[#111111] bg-[#111111] py-3">

        <div className="flex items-center">

          <div className="shrink-0 border-r border-[#444444] px-5 sm:px-8">

            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white">
              Claim status
            </span>

          </div>


          <div className="relative flex min-w-0 overflow-hidden">

            <div className="genz-marquee-track gap-8 px-8">

              {[...Array(3)].map((_, setIdx) => (

                <div
                  key={setIdx}
                  className="flex shrink-0 items-center gap-8"
                >

                  <ClaimStatusBadge status="VERIFIED" />

                  <ClaimStatusBadge status="GOVERNMENT_CLAIM" />

                  <ClaimStatusBadge status="CONTESTED" />

                  <ClaimStatusBadge status="PARTIALLY_SUPPORTED" />

                  <ClaimStatusBadge status="UNVERIFIED" />

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHAT CHANGED
      ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

        <div className="mb-12 border-b-2 border-[#111111] pb-5">

          <div className="flex flex-wrap items-end justify-between gap-6">

            <div>

              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                Highlights
              </span>

              <h2 className="mt-3 font-display text-[clamp(2.8rem,5vw,5.5rem)] font-medium leading-[0.88] tracking-[-0.05em]">
                What actually{" "}
                <span className="text-[#e52222]">
                  changed?
                </span>
              </h2>

            </div>


            <a
              href="/achievements"
              className="border-b border-[#111111] pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:border-[#e52222] hover:text-[#e52222]"
            >
              Full dashboard →
            </a>

          </div>

        </div>


        <p className="mb-10 max-w-[650px] text-sm leading-7 text-[#6d6d68]">
          Public government and ministry data — source labels visible so you can verify directly.
        </p>


        <div className="grid gap-px border border-[#111111] bg-[#111111] md:grid-cols-3">

          {sampleMetrics.map((m) => (

            <div
              key={m.label}
              className="bg-[#f7f7f4] p-1"
            >

              <BeforeAfterCard metric={m} />

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          WHY THIS EXISTS
      ===================================================== */}

      <section className="border-y border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">

          <div className="grid gap-10 lg:grid-cols-12">

            <div className="lg:col-span-4">

              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                Why this exists
              </span>

            </div>


            <div className="lg:col-span-8">

              <h2 className="max-w-[850px] font-display text-[clamp(2.8rem,6vw,6.5rem)] font-medium leading-[0.86] tracking-[-0.055em]">

                Headline politics is noisy.{" "}

                <span className="text-[#e52222]">
                  This isn't.
                </span>

              </h2>


              <p className="mt-8 max-w-[700px] text-base leading-7 text-[#555550]">

                National change gets reduced to slogans and selective numbers. This archive is the counter —
                source quality, sector context, and the gap between a claim, a verified fact, and a disputed take.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          EXPLORE
      ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

          <div>

            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
              Explore
            </span>

            <h2 className="mt-3 font-display text-[clamp(2.8rem,5vw,5.5rem)] font-medium leading-[0.88] tracking-[-0.05em]">

              Pick your{" "}

              <span className="text-[#e52222]">
                rabbit hole
              </span>

            </h2>

          </div>

        </div>


        <div className="grid gap-px border border-[#111111] bg-[#111111] sm:grid-cols-2 lg:grid-cols-3">

          {featureSections.map((c, i) => (

            <a
              key={c.href}
              href={c.href}
              className="group relative min-h-[260px] bg-[#f7f7f4] p-6 transition-colors duration-200 hover:bg-white sm:p-8"
            >

              {/* Number */}
              <div className="absolute right-6 top-6 font-mono text-[9px] text-[#aaa9a3]">
                {String(i + 1).padStart(2, "0")}
              </div>


              {/* Icon */}
              <div className="mb-12 text-xl grayscale transition-all duration-200 group-hover:grayscale-0">
                {c.emoji}
              </div>


              <div>

                <h3 className="font-display text-3xl font-medium leading-none tracking-[-0.035em]">
                  {c.title}
                </h3>

                <p className="mt-4 max-w-[330px] text-sm leading-6 text-[#6d6d68]">
                  {c.desc}
                </p>

              </div>


              <div className="absolute bottom-6 left-6 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#111111] transition-colors group-hover:text-[#e52222] sm:bottom-8 sm:left-8">
                Dive in →
              </div>

            </a>

          ))}

        </div>

      </section>


      {/* =====================================================
          FOOTER LINE
      ===================================================== */}

      <div className="border-t border-[#111111]">

        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6d6d68]">
            India / The Record
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6d6d68]">
            Source-first archive
          </span>

        </div>

      </div>

    </div>
  );
}