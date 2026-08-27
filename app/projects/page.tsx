const projects = [
  {
    name: "Bharatmala Pariyojana",
    scale: "National highway programme",
    summary:
      "A large-scale effort to upgrade and connect the national highway network with a focus on freight efficiency, regional connectivity, and corridor-led logistics expansion.",
  },
  {
    name: "PM Gati Shakti",
    scale: "Digital logistics infrastructure",
    summary:
      "A planning and execution platform intended to integrate transport, logistics, and infrastructure coordination across ministries and states for faster project implementation.",
  },
  {
    name: "Jal Jeevan Mission",
    scale: "Rural water access",
    summary:
      "A nationwide water-access programme designed to provide functional tap connections to rural households and improve household-level water reliability.",
  },
  {
    name: "PM Awas Yojana",
    scale: "Housing delivery",
    summary:
      "A major housing programme aimed at extending formal housing access to rural and urban households with an emphasis on affordability and public delivery.",
  },
  {
    name: "Ayushman Bharat",
    scale: "Public health coverage",
    summary:
      "A public health coverage and hospital infrastructure programme intended to reduce healthcare cost barriers for economically vulnerable households.",
  },
  {
    name: "RBI-supported digital payments scale-up",
    scale: "Financial infrastructure",
    summary:
      "The expansion of digital payments and transaction infrastructure became a flagship delivery story, with a massive increase in retail digital usage over the period.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">

        <div className="border-t-2 border-[#111111] pt-6">

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-20">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#e52222]">
                Projects / 01
              </p>

              <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.82] tracking-[-0.065em]">
                Development
                <br />
                projects
                <br />
                &amp; delivery
              </h1>

            </div>


            <div className="border-l-2 border-[#111111] pl-5">

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                The project record
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                A project record should explain not only the promise but also
                the financing source, implementing agency, location, and the
                primary evidence that supports claims about completion or
                impact.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#555550]">
                This section expands beyond a narrow list to capture national
                and international priorities.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECT INDEX
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">

          <div className="mb-8 flex items-end justify-between border-b border-[#111111] pb-4">

            <div>

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                02 / Project index
              </p>

              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                Major programmes &amp; projects
              </h2>

            </div>

            <span className="hidden font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#6d6d68] sm:block">
              {projects.length} records
            </span>

          </div>


          {/* =================================================
              PROJECT LIST
              ================================================= */}

          <div className="border-t border-[#111111]">

            {projects.map((project, index) => (

              <article
                key={project.name}
                className="group grid gap-5 border-b border-[#cfcfca] py-7 transition-colors duration-150 hover:bg-[#111111] md:grid-cols-[65px_220px_1fr] md:gap-8 lg:gap-12"
              >

                {/* NUMBER */}

                <div>

                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#e52222] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                {/* SCALE */}

                <div>

                  <p className="font-mono text-[8px] font-bold uppercase leading-5 tracking-[0.13em] text-[#777770] group-hover:text-[#aaa9a3]">
                    {project.scale}
                  </p>

                </div>


                {/* CONTENT */}

                <div className="max-w-3xl">

                  <h3 className="project-title font-display text-2xl font-medium leading-[1] tracking-[-0.04em] text-[#111111] transition-colors duration-150 sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="project-summary mt-4 text-sm leading-7 text-[#555550] transition-colors duration-150">
                    {project.summary}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECT CATEGORIES
          ===================================================== */}

      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10 border-b-2 border-[#111111] pb-5">

          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
            03 / Scope
          </p>

          <h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
            What these projects cover
          </h2>

        </div>


        <div className="grid border-l border-t border-[#111111] sm:grid-cols-2 lg:grid-cols-4">

          {[
            "Transport",
            "Urban infrastructure",
            "Energy & technology",
            "Strategic & international",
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
          RECORD NOTE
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
                A project is not automatically an outcome.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#aaa9a3]">
                Project announcements, construction milestones, expenditure,
                completion and measurable impact are separate things. The
                record should distinguish between them rather than treating
                every announced project as a completed success.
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
            Projects / Infrastructure / Delivery
          </span>

        </div>

      </section>

    </main>
  );
}