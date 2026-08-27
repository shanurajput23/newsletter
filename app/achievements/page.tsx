const categories = [
  {
    label: "Digital public infrastructure",
    value: "Identity, payments, and data access",
    note: "Policy + delivery + adoption",
  },
  {
    label: "Transport and logistics",
    value: "Highways, rail, ports, and urban mobility",
    note: "Execution and scale",
  },
  {
    label: "Welfare delivery",
    value: "Direct benefits, food security, and outreach",
    note: "Coverage and targeting",
  },
  {
    label: "Energy and housing",
    value: "Power, sanitation, and urban/rural housing",
    note: "Infrastructure and service reach",
  },
  {
    label: "National security and deterrence",
    value: "Defense posture, military coordination, and strategic messaging",
    note: "Security + response",
  },
];

const achievements = [
  {
    title: "Article 370 Abrogation",
    year: "2019",
    category: "Constitutional change",
    summary:
      "The repeal of Article 370 and the reorganization of Jammu & Kashmir was one of the most consequential constitutional moves of the post-2014 era, often framed by supporters as a decisive step toward direct integration, governance reform, and national consolidation.",
  },
  {
    title: "Operation Sindoor",
    year: "2025",
    category: "National security",
    summary:
      "A major and highly visible military action that strengthened the national-security debate around deterrence, retaliation, and public communication of strategic intent.",
  },
  {
    title: "Uri attack response",
    year: "2016",
    category: "Security response",
    summary:
      "The Uri incident became a key flashpoint in the broader post-2014 security narrative, shaping public attention around border threats and operational readiness.",
  },
  {
    title: "Balakot airstrike",
    year: "2019",
    category: "Military action",
    summary:
      "The Balakot strike is often cited as a defining symbol of a more aggressive counter-terror posture and a sharper political-military response model.",
  },
  {
    title: "UPI ecosystem growth",
    year: "2016–present",
    category: "Digital public infrastructure",
    summary:
      "The massive growth of UPI transformed digital payments into a national-scale platform, with far-reaching implications for financial inclusion and service delivery.",
  },
  {
    title: "Jal Jeevan Mission",
    year: "2019–present",
    category: "Water & rural services",
    summary:
      "A large-scale rural water supply initiative aimed at improving drinking-water access and service reliability for households nationally.",
  },
  {
    title: "Ayushman Bharat",
    year: "2018–present",
    category: "Healthcare",
    summary:
      "One of the biggest public-health programs in recent years, built around financial protection and access for vulnerable households.",
  },
  {
    title: "PM Gati Shakti",
    year: "2021–present",
    category: "Infrastructure",
    summary:
      "A coordinated national infrastructure framework designed to improve project sequencing, logistics efficiency, and cross-sector execution.",
  },
  {
    title: "Highway and logistics corridor expansion",
    year: "2014–present",
    category: "Transport",
    summary:
      "Large-scale mobility and logistics investment intensified the visibility of highway, freight, and regional connectivity programs across the country.",
  },
  {
    title: "Vande Bharat and rail modernization",
    year: "2016–present",
    category: "Mobility",
    summary:
      "Modern rail programs and premium service announcements have been framed as part of a broader effort to upgrade transport quality and user experience.",
  },
  {
    title: "Digital identity and public services",
    year: "2015–present",
    category: "Governance technology",
    summary:
      "Digital-identity and service-delivery reforms expanded the use of online registration, beneficiary tracking, and public interaction systems at scale.",
  },
  {
    title: "PM Kisan Samman Nidhi",
    year: "2019–present",
    category: "Agriculture support",
    summary:
      "A direct-income scheme for eligible farmers designed to reduce cash-flow stress and support agricultural households.",
  },
  {
    title: "Pradhan Mantri Ujjwala Yojana",
    year: "2016–present",
    category: "Energy access",
    summary:
      "A household clean-cooking-fuel initiative designed to reduce dependence on traditional biomass and improve domestic energy access.",
  },
  {
    title: "PM Awas Yojana expansion",
    year: "2015–present",
    category: "Housing",
    summary:
      "A housing-support program aimed at improving access to affordable, secure shelter across rural and urban populations.",
  },
  {
    title: "Namami Gange",
    year: "2014–present",
    category: "Environment",
    summary:
      "A large river-cleanup and conservation program focusing on the Ganga basin and related pollution-control measures.",
  },
  {
    title: "BharatNet and digital access",
    year: "2019–present",
    category: "Connectivity",
    summary:
      "A rural broadband push intended to connect villages, improve last-mile access, and expand digital participation.",
  },
];

export default function AchievementsPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">
      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <section className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20">
        <div className="border-t-2 border-[#111111] pt-6">
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[1fr_360px] lg:items-end lg:gap-16">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                Dashboard / 01
              </p>

              <h1 className="mt-5 font-display text-[clamp(4rem,10vw,9rem)] font-medium leading-[0.8] tracking-[-0.06em] text-[#111111]">
                What
                <br />
                changed?
              </h1>
            </div>

            <div className="border-l-2 border-[#111111] pl-5 lg:mb-2">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#6d6d68]">
                Editorial lens
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                This dashboard is not a campaign record. It is a structured
                summary of key policy areas, security events, infrastructure
                programs, and measurable shifts that can be assessed through
                publicly documented evidence.
              </p>

              <p className="mt-4 border-t border-[#d1d1cc] pt-4 text-sm leading-7 text-[#555550]">
                The goal is simple: show the shift, the structure, and the
                claim behind the numbers without collapsing it into slogans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOCUS AREAS
          ===================================================== */}

      <section className="border-y border-[#111111] bg-[#eeeeeb]">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                01
              </p>

              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.04em] text-[#111111] sm:text-4xl">
                Focus areas
              </h2>
            </div>

            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#6d6d68]">
              Overview
            </span>
          </div>

          <div className="grid border-l border-t border-[#111111] sm:grid-cols-2 xl:grid-cols-4">
            {[
              [
                "Digital access",
                "Mass adoption in formal financial and identity systems",
              ],
              [
                "Public infrastructure",
                "Scale-up across transport, water, and energy systems",
              ],
              [
                "Welfare reach",
                "Expanded coverage across health, subsidies, and service delivery",
              ],
              [
                "Strategic posture",
                "Security actions and deterrence debates became central to the national narrative",
              ],
            ].map(([label, value], index) => (
              <div
                key={label}
                className="border-b border-r border-[#111111] bg-[#ffffff] p-6 transition-colors duration-150 hover:bg-[#e52222] hover:text-white sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[9px] font-bold tracking-[0.12em] text-[#e52222] group-hover:text-white">
                    0{index + 1}
                  </span>

                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#8b8b85]">
                    Focus
                  </span>
                </div>

                <h3 className="mt-10 font-display text-2xl font-medium leading-tight tracking-[-0.035em]">
                  {label}
                </h3>

                <p className="mt-4 text-sm leading-6 text-[#555550]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PRIORITY SECTORS
          ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
              02
            </p>

            <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.045em] text-[#111111]">
              Priority sectors
            </h2>
          </div>

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#6d6d68]">
            By theme
          </span>
        </div>

        <div className="border-t border-[#111111]">
          {categories.map((item, index) => (
            <div
              key={item.label}
              className="grid gap-5 border-b border-[#d1d1cc] py-7 transition-colors duration-150 hover:bg-[#eeeeeb] md:grid-cols-[70px_1fr_auto] md:items-center md:gap-8"
            >
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="font-display text-2xl font-medium tracking-[-0.035em] text-[#111111]">
                  {item.label}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#555550]">
                  {item.value}
                </p>
              </div>

              <span className="w-fit border border-[#111111] px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.13em] text-[#111111]">
                {item.note}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          MAJOR ACHIEVEMENTS
          ===================================================== */}

      <section className="border-t-2 border-[#111111] bg-[#eeeeeb]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                03
              </p>

              <h2 className="mt-2 max-w-2xl font-display text-4xl font-medium leading-[0.95] tracking-[-0.045em] text-[#111111] sm:text-5xl">
                Major achievements
                <br />
                and moments
              </h2>
            </div>

            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#6d6d68]">
              Selected record
            </span>
          </div>

          <div className="grid border-l border-t border-[#111111] md:grid-cols-2 xl:grid-cols-3">
            {achievements.map((item, index) => (
              <article
                key={item.title}
                className="group flex min-h-[290px] flex-col border-b border-r border-[#111111] bg-[#ffffff] p-6 transition-colors duration-150 hover:bg-[#111111] hover:text-white sm:p-7"
              >
                <div className="flex items-start justify-between gap-5">
                  <p className="max-w-[70%] font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#6d6d68] group-hover:text-[#aaa9a3]">
                    {item.category}
                  </p>

                  <span className="font-display text-2xl font-medium tracking-[-0.04em] text-[#e52222]">
                    {item.year}
                  </span>
                </div>

                <div className="mt-auto pt-12">
                  <div className="mb-4 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[#aaa9a3]">
                    Record {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="font-display text-2xl font-medium leading-[1] tracking-[-0.04em] text-[#111111] group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-[#555550] group-hover:text-[#d1d1cc]">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER / END MARK
          ===================================================== */}

      <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-t-2 border-[#111111] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#6d6d68]">
            The Record
          </p>

          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8b8b85]">
            Evidence / Context / Record
          </p>
        </div>
      </section>
    </main>
  );
}