

"use client";

import { useMemo, useState } from "react";

const records = [
  {
    title: "Operation Sindoor",
    type: "Defense operation",
    tags: ["sindoor", "counter-terror", "security", "india"],
    summary:
      "A military response framed around cross-border terrorism and national security escalation, widely discussed in policy and strategic circles.",
    source: "Government briefings / strategic reporting",
  },
  {
    title: "Uri attack response",
    type: "Security event",
    tags: ["uri", "terror attack", "security", "jammu and kashmir"],
    summary:
      "A major terrorist strike in Uri that intensified focus on border security responses, military capability, and public accountability.",
    source: "Security reporting / official statements",
  },
  {
    title: "Balakot airstrike",
    type: "Military action",
    tags: ["balakot", "airstrike", "pakistan", "security"],
    summary:
      "A high-visibility operation that drew attention to precision strikes, escalation management, and public communication around defense action.",
    source: "Defense ministry / media reportage",
  },
  {
    title: "UPI adoption",
    type: "Digital infrastructure",
    tags: ["upi", "digital india", "payments", "financial inclusion"],
    summary:
      "The rapid growth of digital retail payments and formal financial access is one of the most visible modernization stories of this period.",
    source: "NPCI / RBI / official dashboards",
  },
  {
    title: "Jal Jeevan Mission",
    type: "Scheme",
    tags: ["rural water", "scheme", "jal jeevan", "infrastructure"],
    summary:
      "A national water access program designed to extend household tap connections and improve rural service delivery.",
    source: "Ministry of Jal Shakti",
  },
  {
    title: "Ayushman Bharat",
    type: "Healthcare",
    tags: ["healthcare", "insurance", "ayushman", "welfare"],
    summary:
      "A public health scheme focused on healthcare coverage, hospital access, and reducing out-of-pocket medical burden.",
    source: "Ministry of Health and Family Welfare",
  },
  {
    title: "PM Gati Shakti",
    type: "Infrastructure",
    tags: ["gati shakti", "transport", "logistics", "infrastructure"],
    summary:
      "An integrated infrastructure planning framework designed to align transport, energy, and developmental projects across regions.",
    source: "Ministry of Commerce / official planning documents",
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return records;
    }

    return records.filter((record) =>
      [
        record.title,
        record.type,
        record.summary,
        record.source,
        record.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          HERO / SEARCH HEADER
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">

        <div className="border-t-2 border-[#111111] pt-6">

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-20">

            {/* LEFT */}

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#e52222]">
                Search / 01
              </p>

              <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.82] tracking-[-0.065em]">
                Search
                <br />
                the
                <br />
                record
              </h1>

            </div>


            {/* RIGHT */}

            <div className="border-l-2 border-[#111111] pl-5">

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                Search the archive
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                Search across schemes, projects, security events, digital
                infrastructure, healthcare, and other records documented on
                this site.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                Results are matched against titles, categories, descriptions,
                sources, and associated keywords.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH BAR
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1400px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">

          <div className="grid gap-6 lg:grid-cols-[1fr_220px] lg:items-end">

            <div>

              <label
                htmlFor="record-search"
                className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]"
              >
                02 / Query
              </label>

              <div className="mt-3 border-b-2 border-[#111111] bg-white">

                <input
                  id="record-search"
                  aria-label="Search records"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search schemes, projects, claims, security events, or keywords"
                  className="w-full bg-transparent px-4 py-5 text-base text-[#111111] outline-none placeholder:text-[#999994]"
                />

              </div>

            </div>


            {/* RESULT COUNT */}

            <div className="border-l-2 border-[#111111] pl-5">

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                Results
              </p>

              <p className="mt-2 font-display text-4xl font-medium leading-none tracking-[-0.05em]">
                {filteredRecords.length}
              </p>

              <p className="mt-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#777770]">
                {filteredRecords.length === 1 ? "record found" : "records found"}
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          RESULTS
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">

        <div className="mb-8 flex items-end justify-between border-b border-[#111111] pb-4">

          <div>

            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
              03 / Results
            </p>

            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
              The record
            </h2>

          </div>

          <span className="hidden font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#777770] sm:block">
            Keyword search
          </span>

        </div>


        {/* RESULTS LIST */}

        {filteredRecords.length > 0 ? (

          <div className="border-t border-[#111111]">

            {filteredRecords.map((record, index) => (

              <article
                key={record.title}
                className="group grid gap-6 border-b border-[#cfcfca] py-8 transition-colors duration-150 hover:bg-[#111111] md:grid-cols-[65px_220px_1fr]"
              >

                {/* NUMBER */}

                <div>

                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                {/* TYPE */}

                <div>

                  <p className="record-label font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#777770]">
                    Record type
                  </p>

                  <p className="record-type mt-3 font-display text-xl font-medium leading-none tracking-[-0.035em] text-[#111111]">
                    {record.type}
                  </p>

                  <p className="record-source mt-5 font-mono text-[8px] font-bold uppercase tracking-[0.13em] text-[#999994]">
                    {record.source}
                  </p>

                </div>


                {/* CONTENT */}

                <div className="max-w-3xl">

                  <h3 className="record-title font-display text-3xl font-medium leading-[0.95] tracking-[-0.045em] text-[#111111] sm:text-4xl">
                    {record.title}
                  </h3>

                  <p className="record-summary mt-4 text-sm leading-7 text-[#555550]">
                    {record.summary}
                  </p>


                  {/* TAGS */}

                  <div className="mt-5 flex flex-wrap gap-2">

                    {record.tags.map((tag) => (

                      <span
                        key={`${record.title}-${tag}`}
                        className="border border-[#d1d1cc] bg-[#f7f7f4] px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.13em] text-[#777770] transition-colors duration-150 group-hover:border-[#555555] group-hover:bg-transparent group-hover:text-[#aaa9a3]"
                      >
                        {tag}
                      </span>

                    ))}

                  </div>

                </div>

              </article>

            ))}

          </div>

        ) : (

          /* =================================================
             NO RESULTS
             ================================================= */

          <div className="border-2 border-[#111111] bg-white px-6 py-12 text-center sm:px-10">

            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
              No result
            </p>

            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.045em]">
              Nothing matched your search.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#666660]">
              Try a broader keyword such as{" "}
              <span className="font-medium text-[#111111]">
                sindoor
              </span>
              ,{" "}
              <span className="font-medium text-[#111111]">
                UPI
              </span>
              ,{" "}
              <span className="font-medium text-[#111111]">
                Jal Jeevan
              </span>
              ,{" "}
              <span className="font-medium text-[#111111]">
                Gati Shakti
              </span>
              , or{" "}
              <span className="font-medium text-[#111111]">
                security
              </span>
              .
            </p>

            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-7 border border-[#111111] bg-[#111111] px-5 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-150 hover:bg-[#e52222] hover:border-[#e52222]"
            >
              Clear search
            </button>

          </div>

        )}

      </section>


      {/* =====================================================
          SEARCH NOTE
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#111111] text-white">

        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                04 / Search note
              </p>

            </div>


            <div className="max-w-3xl">

              <h2 className="font-display text-3xl font-medium leading-[1] tracking-[-0.045em] sm:text-4xl">
                Search finds records. It does not determine truth.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#aaa9a3]">
                A search result is an entry point into the record. Individual
                claims should still be evaluated through their evidence,
                sourcing, attribution, and status rather than through the
                search ranking alone.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-8 sm:px-8 lg:px-12">

        <div className="flex flex-col gap-3 border-t-2 border-[#111111] pt-5 sm:flex-row sm:items-center sm:justify-between">

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
            The Record
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8b8b85]">
            Search / Archive / Evidence
          </span>

        </div>

      </section>

    </main>
  );
}