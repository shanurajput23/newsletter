import ClaimStatusBadge from "@/components/ClaimStatusBadge";

export default function MethodologyPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          HEADER
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">

        <div className="border-t-2 border-[#111111] pt-6">

          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-end lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#e52222]">
                The record / Methodology
              </p>

              <h1 className="mt-5 max-w-4xl font-display text-[clamp(4rem,9vw,8rem)] font-medium leading-[0.82] tracking-[-0.065em]">
                How we
                <br />
                assess
                <br />
                claims
              </h1>

            </div>


            <div className="border-l-2 border-[#111111] pl-5">

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                About this page
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                A transparent framework for separating documented facts,
                government claims, incomplete evidence and contested
                interpretations.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          INTRODUCTION
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-[180px_1fr] lg:gap-16">

            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                01 / Scope
              </p>
            </div>

            <div className="max-w-3xl">

              <p className="font-display text-2xl leading-[1.2] tracking-[-0.025em] text-[#222222] sm:text-3xl">
                This site documents policy, infrastructure, and political
                history relating to India since 2014.
              </p>

              <p className="mt-6 text-sm leading-7 text-[#555550]">
                It is not affiliated with any government or political party.
                Every factual claim is tagged with a status describing how
                well-evidenced it is, and links to the source it rests on.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CLAIM STATUSES
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10 border-b-2 border-[#111111] pb-5">

          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
            02 / Classification
          </p>

          <h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
            Claim statuses
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#555550]">
            The labels below describe the strength and character of the
            available evidence rather than assigning political approval or
            disapproval.
          </p>

        </div>


        <div className="border-t border-[#111111]">

          {/* VERIFIED */}

          <div className="grid gap-5 border-b border-[#d1d1cc] py-7 md:grid-cols-[220px_1fr] md:gap-12">

            <div className="flex items-start">
              <ClaimStatusBadge status="VERIFIED" />
            </div>

            <p className="max-w-3xl text-sm leading-7 text-[#444440]">
              Corroborated by an independent, non-government source, or
              cross-checked against primary data.
            </p>

          </div>


          {/* GOVERNMENT CLAIM */}

          <div className="grid gap-5 border-b border-[#d1d1cc] py-7 md:grid-cols-[220px_1fr] md:gap-12">

            <div className="flex items-start">
              <ClaimStatusBadge status="GOVERNMENT_CLAIM" />
            </div>

            <p className="max-w-3xl text-sm leading-7 text-[#444440]">
              Stated by the Government of India, PMO, or a ministry, and not
              yet independently corroborated. Shown as a claim, not a fact.
            </p>

          </div>


          {/* PARTIALLY SUPPORTED */}

          <div className="grid gap-5 border-b border-[#d1d1cc] py-7 md:grid-cols-[220px_1fr] md:gap-12">

            <div className="flex items-start">
              <ClaimStatusBadge status="PARTIALLY_SUPPORTED" />
            </div>

            <p className="max-w-3xl text-sm leading-7 text-[#444440]">
              Evidence exists but is incomplete, dated, or narrower in scope
              than the claim as stated.
            </p>

          </div>


          {/* CONTESTED */}

          <div className="grid gap-5 border-b border-[#d1d1cc] py-7 md:grid-cols-[220px_1fr] md:gap-12">

            <div className="flex items-start">
              <ClaimStatusBadge status="CONTESTED" />
            </div>

            <p className="max-w-3xl text-sm leading-7 text-[#444440]">
              Credible sources disagree. Both positions are shown, with their
              sources — the site does not adjudicate a winner.
            </p>

          </div>


          {/* UNVERIFIED */}

          <div className="grid gap-5 border-b border-[#d1d1cc] py-7 md:grid-cols-[220px_1fr] md:gap-12">

            <div className="flex items-start">
              <ClaimStatusBadge status="UNVERIFIED" />
            </div>

            <p className="max-w-3xl text-sm leading-7 text-[#444440]">
              Insufficient sourcing found. Shown explicitly rather than
              omitted or asserted.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          SOURCE TIERS
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#111111] text-white">

        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                03 / Sources
              </p>

              <h2 className="mt-4 font-display text-4xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                Source
                <br />
                tiers
              </h2>

            </div>


            <div className="border-t border-[#444444]">

              {/* TIER 1 */}

              <div className="grid gap-4 border-b border-[#444444] py-7 sm:grid-cols-[80px_1fr] sm:gap-8">

                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#e52222]">
                  Tier 01
                </span>

                <p className="text-sm leading-7 text-[#d1d1cc]">

                  <strong className="font-semibold text-white">
                    Primary
                  </strong>

                  {" — "}
                  PMO, ministries, PIB, RBI, NPCI, ISRO, Election Commission,
                  NITI Aayog, MOSPI, data.gov.in.

                </p>

              </div>


              {/* TIER 2 */}

              <div className="grid gap-4 border-b border-[#444444] py-7 sm:grid-cols-[80px_1fr] sm:gap-8">

                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#e52222]">
                  Tier 02
                </span>

                <p className="text-sm leading-7 text-[#d1d1cc]">

                  <strong className="font-semibold text-white">
                    Multilateral / independent data bodies
                  </strong>

                  {" — "}
                  World Bank, IMF, UN agencies, WHO, SIPRI, OECD.

                </p>

              </div>


              {/* TIER 3 */}

              <div className="grid gap-4 border-b border-[#444444] py-7 sm:grid-cols-[80px_1fr] sm:gap-8">

                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#e52222]">
                  Tier 03
                </span>

                <p className="text-sm leading-7 text-[#d1d1cc]">

                  <strong className="font-semibold text-white">
                    Credible secondary
                  </strong>

                  {" — "}
                  established newspapers, peer-reviewed research, research
                  institutions. Blogs and social media are never used as
                  sourcing for factual claims.

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          ATTRIBUTION
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">

          <div>

            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
              04 / Ownership
            </p>

            <h2 className="mt-4 font-display text-4xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-5xl">
              Attribution
            </h2>

          </div>


          <div>

            <div className="border-t-2 border-[#111111]">

              <div className="grid gap-5 border-b border-[#d1d1cc] py-7 md:grid-cols-[120px_1fr] md:gap-10">

                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.13em] text-[#e52222]">
                  Principle
                </span>

                <p className="max-w-3xl text-sm leading-7 text-[#444440]">
                  Every project is tagged Central, State, Joint, PSU, or
                  Private. State government and private-sector work is never
                  folded silently into a single narrative.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BALANCE
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                05 / Balance
              </p>

              <h2 className="mt-4 font-display text-4xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                Balance
              </h2>

            </div>


            <div className="max-w-3xl">

              <p className="text-base leading-8 text-[#333333]">
                Topics with documented controversy — employment-data
                methodology disputes, protests, press-freedom rankings, and
                specific policy critiques among them — are represented with
                sourced contested claims alongside the government&rsquo;s
                position, not omitted.
              </p>


              <div className="mt-8 flex flex-wrap gap-2">

                <span className="border border-[#111111] bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
                  Evidence
                </span>

                <span className="border border-[#111111] bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
                  Attribution
                </span>

                <span className="border border-[#111111] bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
                  Context
                </span>

                <span className="border border-[#111111] bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
                  Contestation
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 pb-10 pt-8 sm:px-8 lg:px-12">

        <div className="flex flex-col gap-3 border-t-2 border-[#111111] pt-5 sm:flex-row sm:items-center sm:justify-between">

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
            The Record
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8b8b85]">
            Methodology / Sources / Balance
          </span>

        </div>

      </section>

    </main>
  );
}