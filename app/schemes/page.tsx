const schemes = [
  {
    name: "PM Gati Shakti",
    ministry: "Ministry of Commerce & Industry / logistics agencies",
    summary: "A coordinated infrastructure planning framework intended to integrate transport, energy, digital, and industrial execution.",
    source: "https://gati.shakti.gov.in/",
  },
  {
    name: "Pradhan Mantri Jan Dhan Yojana",
    ministry: "Ministry of Finance",
    summary: "A financial-inclusion scheme aimed at expanding access to bank accounts, direct transfers, and formal financial participation.",
    source: "https://pmjdy.gov.in/",
  },
  {
    name: "Jal Jeevan Mission",
    ministry: "Ministry of Jal Shakti",
    summary: "A rural water-access initiative intended to provide functional household tap connections and improve service reliability.",
    source: "https://ejalshakti.gov.in/",
  },
  {
    name: "Ayushman Bharat",
    ministry: "Ministry of Health & Family Welfare",
    summary: "A public-health and insurance scheme designed to reduce financial barriers to primary and secondary care.",
    source: "https://ab-hwc.nhp.gov.in/",
  },
  {
    name: "PM Kisan Samman Nidhi",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    summary: "A direct-income support scheme for eligible farmers, with periodic installment transfers and beneficiary validation.",
    source: "https://pmkisan.gov.in/",
  },
  {
    name: "Pradhan Mantri Ujjwala Yojana",
    ministry: "Ministry of Petroleum & Natural Gas",
    summary: "A clean-cooking-fuel scheme designed to replace traditional biomass use with LPG connections for households.",
    source: "https://pmuy.gov.in/",
  },
  {
    name: "PM Awas Yojana",
    ministry: "Ministry of Housing & Urban Affairs / Rural Development",
    summary: "A housing-support scheme designed to expand affordable access to pucca housing in rural and urban areas.",
    source: "https://pmaymis.gov.in/",
  },
  {
    name: "PM SVANidhi",
    ministry: "Ministry of Housing & Urban Affairs",
    summary: "A micro-credit and informal-worker support scheme aimed at street vendors and small retailers.",
    source: "https://www.pmsvanidhi.mohua.gov.in/",
  },
  {
    name: "Namami Gange",
    ministry: "Ministry of Jal Shakti",
    summary: "A river-rejuvenation and pollution-control initiative focused on the Ganga basin and related environmental cleanup.",
    source: "https://namamigange.gov.in/",
  },
  {
    name: "Digital India",
    ministry: "Ministry of Electronics & Information Technology",
    summary: "A broad digital-transformation program focused on connectivity, digital services, online delivery, and technology adoption.",
    source: "https://www.digitalindia.gov.in/",
  },
  {
    name: "SAGARMALA",
    ministry: "Ministry of Ports, Shipping & Waterways",
    summary: "A port-led development strategy aimed at improving logistics competitiveness, coastal connectivity, and port infrastructure.",
    source: "https://sagarmala.gov.in/",
  },
  {
    name: "BharatNet",
    ministry: "Department of Telecommunications",
    summary: "A rural broadband-connectivity program intended to extend fiber connectivity and digital access to villages.",
    source: "https://www.bharatnet.gov.in/",
  },
  {
    name: "National Education Policy implementation",
    ministry: "Ministry of Education",
    summary: "A long-form education reform push focused on curriculum, pedagogy, digital learning, and institutional restructuring.",
    source: "https://www.education.gov.in/",
  },
  {
    name: "Atmanirbhar Bharat Abhiyan",
    ministry: "Multiple ministries",
    summary: "A self-reliance push covering manufacturing, supply chains, local capacity, and strategic domestic production.",
    source: "https://www.makeinindia.com/",
  },
  {
    name: "Make in India",
    ministry: "Department for Promotion of Industry and Internal Trade",
    summary: "An industrial policy and investment push designed to expand manufacturing, local value-addition, and global competitiveness.",
    source: "https://www.makeinindia.com/",
  },
  {
    name: "Startup India",
    ministry: "Department for Promotion of Industry and Internal Trade",
    summary: "A startup ecosystem program supporting entrepreneurship, innovation, and easier market entry for new ventures.",
    source: "https://www.startupindia.gov.in/",
  },
  {
    name: "Skill India",
    ministry: "Ministry of Skill Development and Entrepreneurship",
    summary: "A workforce-skilling and employability initiative intended to boost vocational readiness and industrial capacity.",
    source: "https://www.skillindia.gov.in/",
  },
  {
    name: "PM Fasal Bima Yojana",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    summary: "A crop-insurance program designed to reduce weather and crop-vulnerability risk for farmers.",
    source: "https://pmfby.gov.in/",
  },
  {
    name: "One Nation One Ration Card",
    ministry: "Ministry of Consumer Affairs, Food & Public Distribution",
    summary: "A portability scheme intended to let beneficiaries access food entitlements across states.",
    source: "https://dfpd.gov.in/",
  },
  {
    name: "Azadi Ka Amrit Mahotsav",
    ministry: "Ministry of Culture",
    summary: "A commemorative public-history and cultural-program initiative connecting national memory, heritage, and public narrative.",
    source: "https://amritmahotsav.nic.in/",
  },
  {
    name: "Mission LiFE",
    ministry: "Ministry of Environment, Forest and Climate Change",
    summary: "A public behavioral and sustainability initiative focused on lifestyle change, resource conservation, and climate-conscious consumption.",
    source: "https://missionlife-moefcc.nic.in/",
  },
];
export default function SchemesPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">

        <div className="border-t-2 border-[#111111] pt-6">

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-20">

            {/* LEFT */}

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#e52222]">
                Schemes / 01
              </p>

              <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.82] tracking-[-0.065em]">
                Government
                <br />
                initiatives
                <br />
                tracked
              </h1>

            </div>


            {/* RIGHT */}

            <div className="border-l-2 border-[#111111] pl-5">

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                The scheme record
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                This catalog records the major programs associated with the
                current national governance period, including welfare,
                infrastructure, public health, digital delivery, and rural
                service expansion.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                Each item includes a source link and a note on what it was
                designed to achieve.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SCHEME INDEX
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">

          {/* SECTION HEADER */}

          <div className="mb-8 flex items-end justify-between border-b border-[#111111] pb-4">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                02 / Scheme index
              </p>

              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                Major government programmes
              </h2>

            </div>

            <span className="hidden font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#6d6d68] sm:block">
              {schemes.length} records
            </span>

          </div>


          {/* =================================================
              SCHEME LIST
              ================================================= */}

          <div className="border-t border-[#111111]">

            {schemes.map((scheme, index) => (

              <article
                key={scheme.name}
                className="group grid gap-6 border-b border-[#cfcfca] py-8 transition-colors duration-150 hover:bg-[#111111] md:grid-cols-[65px_240px_1fr_130px] md:gap-8 lg:gap-12"
              >

                {/* NUMBER */}

                <div>

                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                {/* PROGRAM */}

                <div>

                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#777770] group-hover:text-[#aaa9a3]">
                    Programme
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-medium leading-[1] tracking-[-0.04em] text-[#111111] group-hover:text-white">
                    {scheme.name}
                  </h3>

                </div>


                {/* DESCRIPTION */}

                <div className="max-w-2xl">

                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.13em] text-[#777770] group-hover:text-[#aaa9a3]">
                    Implementing ministry
                  </p>

                  <p className="mt-2 text-sm font-medium leading-6 text-[#333333] group-hover:text-white">
                    {scheme.ministry}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#555550] group-hover:text-[#d1d1cc]">
                    {scheme.summary}
                  </p>

                </div>


                {/* SOURCE */}

                <div className="flex items-start md:justify-end">

                  <a
                    href={scheme.source}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex border border-[#111111] bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[#111111] transition-colors duration-150 hover:bg-[#e52222] hover:text-white group-hover:border-white group-hover:bg-transparent group-hover:text-white"
                  >
                    Official source
                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CATEGORIES
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10 border-b-2 border-[#111111] pb-5">

          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
            03 / Coverage
          </p>

          <h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
            What the catalogue covers
          </h2>

        </div>


        <div className="grid border-l border-t border-[#111111] sm:grid-cols-2 lg:grid-cols-4">

          {[
            "Welfare & inclusion",
            "Infrastructure",
            "Digital delivery",
            "Health & education",
          ].map((category, index) => (

            <div
              key={category}
              className="group border-b border-r border-[#111111] bg-white p-6 transition-colors duration-150 hover:bg-[#e52222] sm:p-7"
            >

              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#e52222] group-hover:text-white">
                {String(index + 1).padStart(2, "0")}
              </p>

              <p className="mt-12 font-display text-2xl font-medium leading-none tracking-[-0.04em] text-[#111111] group-hover:text-white">
                {category}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          READING THE RECORD
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#111111] text-white">

        <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                04 / Reading the record
              </p>

            </div>


            <div className="max-w-3xl">

              <h2 className="font-display text-3xl font-medium leading-[1] tracking-[-0.045em] sm:text-4xl">
                A scheme&apos;s announcement is not its outcome.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#aaa9a3]">
                A government programme can move through several stages:
                announcement, funding, implementation, coverage and measurable
                results. These stages should be distinguished when evaluating
                what a scheme actually delivered.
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
            Schemes / Evidence / Delivery
          </span>

        </div>

      </section>

    </main>
  );
}