const timeline = [
  {
    era: "2014–2019",
    title: "Early reform period",
    text: "The early years centered on digital inclusion, financial access, and a broad infrastructure push, alongside a visible attempt to project governance through large-scale program launches and execution narratives.",
  },
  {
    era: "2019–2024",
    title: "National scale and crisis response",
    text: "This phase saw major welfare expansion, digital payment acceleration, infrastructure scale-up, and repeated national-security flashpoints that reshaped political conversation and policy priorities.",
  },
  {
    era: "2024–present",
    title: "Current mandate and political tempo",
    text: "The present phase is defined by implementation depth, strategic messaging, and a sharper public demand for proof: which programs delivered, which claims were overstated, and which outcomes remain contested.",
  },
];

const themes = [
  {
    label: "Digital transformation",
    detail:
      "UPI, digital identity, online service delivery, and public-data architecture became central to both governance and public perception.",
  },
  {
    label: "Welfare and inclusion",
    detail:
      "Large-scale access and distribution programs reshaped how benefits are delivered to households, farmers, and health consumers.",
  },
  {
    label: "Infrastructure and logistics",
    detail:
      "Highways, rail, ports, logistics corridors, and urban mobility programs became a defining narrative of national development.",
  },
  {
    label: "Security and deterrence",
    detail:
      "Military responses, border-security decisions, and strategic messaging became impossible to separate from the political timeline of this era.",
  },
];

const events = [
  "2014 general election and early governance reset",
  "Jan Dhan expansion and financial inclusion push",
  "UPI and digital-finance acceleration",
  "Uri terror attack and security-policy reorientation",
  "Article 370 abrogation and J&K reorganization",
  "Balakot airstrike and strategic messaging",
  "PM Gati Shakti infrastructure push",
  "Jal Jeevan Mission and water-access expansion",
  "Ayushman Bharat and health-access debates",
  "COVID-19 crisis response and health-system scrutiny",
  "Farm support, MSP politics, and rural distress debate",
  "Operation Sindoor and national-security discourse",
  "India’s infrastructure and international connectivity push",
];

const claimsAndDebates = [
  "Whether welfare delivery is better targeted or more bureaucratically uneven than previous models.",
  "Whether digital inclusion produced true economic inclusion or simply formalized payment flows.",
  "Whether Article 370’s removal strengthened national integration and governance, or intensified constitutional and political contestation.",
  "Whether infrastructure projects materially improved logistics and mobility or created cost-overrun debates.",
  "Whether security actions strengthened deterrence or deepened political rhetoric beyond measurable outcomes.",
  "Whether rural access programs reached households consistently across states and social groups.",
  "Whether public-health spending and insurance coverage translated into genuine care access at scale.",
];

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          INTRO
          ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="border-t-2 border-[#111111] pt-6">

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-20">

            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#e52222]">
                Timeline / 01
              </p>

              <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.8rem,9vw,8.5rem)] font-medium leading-[0.82] tracking-[-0.065em] text-[#111111]">
                India’s
                <br />
                trajectory
                <br />
                since 2014
              </h1>
            </div>

            <div className="self-end border-l-2 border-[#111111] pl-5">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                The approach
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                This page separates the story that was advertised from the
                record that can be checked: what was launched, what was built,
                what was contested, and which claims still need stronger
                evidence.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          TIMELINE
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">

          <div className="mb-10 flex items-end justify-between border-b border-[#111111] pb-4">

            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                02
              </p>

              <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.05em] text-[#111111] sm:text-5xl">
                The timeline
              </h2>
            </div>

            <span className="hidden font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#6d6d68] sm:block">
              Three phases
            </span>

          </div>


          <div className="border-l border-[#111111]">

            {timeline.map((item, index) => (
              <article
                key={item.era}
                className="relative grid gap-6 border-b border-[#d1d1cc] pl-6 py-8 sm:grid-cols-[180px_1fr] sm:gap-10 sm:pl-10 lg:grid-cols-[220px_1fr] lg:py-10"
              >

                {/* Timeline marker */}

                <span className="absolute -left-[5px] top-10 h-[9px] w-[9px] rounded-full bg-[#e52222]" />

                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                    Phase {String(index + 1).padStart(2, "0")}
                  </p>

                  <p className="mt-3 font-display text-2xl font-medium tracking-[-0.04em] text-[#111111]">
                    {item.era}
                  </p>
                </div>


                <div className="max-w-3xl">

                  <h3 className="font-display text-3xl font-medium leading-[1] tracking-[-0.045em] text-[#111111] sm:text-4xl">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-2xl text-sm leading-7 text-[#555550]">
                    {item.text}
                  </p>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BIG THEMES
          ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10 flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-5 sm:flex-row sm:items-end">

          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
              03
            </p>

            <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.05em] text-[#111111] sm:text-5xl">
              The big themes
            </h2>
          </div>

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#6d6d68]">
            Four structural shifts
          </span>

        </div>


        <div className="grid border-l border-t border-[#111111] md:grid-cols-2">

          {themes.map((theme, index) => (
            <article
              key={theme.label}
              className="group border-b border-r border-[#111111] bg-white p-7 transition-colors duration-150 hover:bg-[#111111] sm:p-9"
            >

              <div className="flex items-start justify-between">

                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                  Theme {String(index + 1).padStart(2, "0")}
                </span>

                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#aaa9a3]">
                  Focus
                </span>

              </div>

              <h3 className="mt-14 max-w-lg font-display text-3xl font-medium leading-[0.95] tracking-[-0.045em] text-[#111111] group-hover:text-white sm:text-4xl">
                {theme.label}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#555550] group-hover:text-[#d1d1cc]">
                {theme.detail}
              </p>

            </article>
          ))}

        </div>

      </section>


      {/* =====================================================
          FLASHPOINTS
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#111111] text-white">

        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                04 / Flashpoints
              </p>

              <h2 className="mt-5 max-w-xl font-display text-4xl font-medium leading-[0.92] tracking-[-0.05em] text-white sm:text-5xl">
                High-signal moments that shaped the record
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#aaa9a3]">
                Events that significantly influenced the political, economic,
                security, or governance narrative of the period.
              </p>

            </div>


            <div className="border-t border-[#444444]">

              {events.map((event, index) => (
                <div
                  key={event}
                  className="group grid grid-cols-[45px_1fr] gap-4 border-b border-[#444444] py-4 transition-colors duration-150 hover:bg-white hover:text-[#111111] sm:grid-cols-[60px_1fr]"
                >

                  <span className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[#e52222]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm leading-6">
                    {event}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CLAIMS + DEBATES
          ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10 border-b-2 border-[#111111] pb-5">

          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
            05 / Open questions
          </p>

          <h2 className="mt-3 max-w-4xl font-display text-4xl font-medium leading-[0.95] tracking-[-0.05em] text-[#111111] sm:text-5xl">
            Claims and debates that keep resurfacing
          </h2>

        </div>


        <div className="border-t border-[#111111]">

          {claimsAndDebates.map((item, index) => (
            <article
              key={item}
              className="grid gap-5 border-b border-[#d1d1cc] py-6 transition-colors duration-150 hover:bg-[#eeeeeb] md:grid-cols-[70px_1fr] md:gap-10"
            >

              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                Q{String(index + 1).padStart(2, "0")}
              </span>

              <p className="max-w-4xl text-base leading-7 text-[#333333]">
                {item}
              </p>

            </article>
          ))}

        </div>

      </section>


      {/* =====================================================
          FOOTER MARK
          ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12">

        <div className="flex flex-col gap-3 border-t-2 border-[#111111] pt-5 sm:flex-row sm:items-center sm:justify-between">

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#111111]">
            The Record
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8b8b85]">
            Timeline / Context / Debate
          </span>

        </div>

      </section>

    </main>
  );
}