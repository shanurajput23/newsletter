"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type AchievementItem = {
  category: string;
  title: string;
  description: string;
  status: string;
};

type StateProfile = {
  name: string;
  note: string;
  achievements: AchievementItem[];
};

const aliasMap: Record<string, string> = {
  gujarat: "Gujarat",
  maharashtra: "Maharashtra",
  uttarpradesh: "Uttar Pradesh",
  up: "Uttar Pradesh",
  bihar: "Bihar",
  westbengal: "West Bengal",
  tamilnadu: "Tamil Nadu",
  karnataka: "Karnataka",
  delhi: "Delhi",
  "jammu and kashmir": "Jammu and Kashmir",
  jammukashmir: "Jammu and Kashmir",
  punjab: "Punjab",
  rajasthan: "Rajasthan",
  andhrapradesh: "Andhra Pradesh",
  telangana: "Telangana",
  odisha: "Odisha",
  assam: "Assam",
  himachalpradesh: "Himachal Pradesh",
  uttarakhand: "Uttarakhand",
  madhyapradesh: "Madhya Pradesh",
  chhattisgarh: "Chhattisgarh",
  kerala: "Kerala",
  goa: "Goa",
};

const nationalImpact = [
  { label: "Digital payments and identity access", value: "₹24.77 Lakh Cr", source: "UPI" },
  { label: "National highway network", value: "1,46,145 km", source: "MoRTH" },
  { label: "Households with tap water", value: "18.12 Cr", source: "JJM" },
  { label: "Annual capex push", value: "₹11.11 Lakh Cr", source: "Union Budget" },
  { label: "Rural last-mile connectivity", value: "80%+", source: "PM Gati Shakti" },
  { label: "Public health coverage", value: "~55 Cr", source: "Ayushman Bharat" },
];

const profiles: Record<string, StateProfile> = {
  Gujarat: {
    name: "Gujarat",
    note: "Gujarat remains a key state in the infrastructure and industrial delivery story, with heavy emphasis on logistics, transport, industrial clusters, and public-works scale.",
    achievements: [
      { category: "Infrastructure", title: "Industrial corridor and logistics push", description: "Large-scale industrial and transport investments expanded the state’s role in manufacturing and corridor-led connectivity.", status: "Verified" },
      { category: "Digital", title: "Digital governance footprint", description: "State-level digital public-service expansion aligned with national digital infrastructure and user-facing service delivery.", status: "Verified" },
      { category: "Water", title: "Water and urban systems", description: "Urban water and distribution modernization remained a major execution theme in state development planning.", status: "Partially supported" },
    ],
  },
  Maharashtra: {
    name: "Maharashtra",
    note: "Maharashtra sits at the intersection of fiscal scale, transport, urban infrastructure, and political contestation around delivery and welfare access.",
    achievements: [
      { category: "Infrastructure", title: "Metro and transport expansion", description: "Urban mobility and city connectivity programs received sustained attention in the state’s development agenda.", status: "Verified" },
      { category: "Housing", title: "Urban development push", description: "Housing and urban transformation projects continued to be a large part of the state’s public investment story.", status: "Verified" },
      { category: "Security", title: "Strategic infrastructure and resilience", description: "Key transport and strategic systems were integrated into larger security and logistics planning themes.", status: "Government claim" },
    ],
  },
  "Uttar Pradesh": {
    name: "Uttar Pradesh",
    note: "Uttar Pradesh is central to the national scale of welfare, railway investment, and large-format infrastructure execution, with major political and delivery implications.",
    achievements: [
      { category: "Infrastructure", title: "Rail and connectivity expansion", description: "Large rail and logistics projects changed the state’s transport and freight profile over the period.", status: "Verified" },
      { category: "Housing", title: "Housing and urban access", description: "Urban housing and basic service schemes remained a key public-facing development theme.", status: "Verified" },
      { category: "Digital", title: "Digital service rollout", description: "Digital public-service use and service-delivery architecture expanded across a high-population state.", status: "Partially supported" },
    ],
  },
  Bihar: {
    name: "Bihar",
    note: "The state’s development narrative has been shaped by transport upgrades, rural connectivity, and a strong welfare-state emphasis tied to central programmes.",
    achievements: [
      { category: "Infrastructure", title: "Road and rail upgrades", description: "Connectivity investments were a visible and politically important part of the state’s development push.", status: "Verified" },
      { category: "Water", title: "Rural water access", description: "Access and distribution programmes aimed at reducing service disparities and improving household resilience.", status: "Partially supported" },
      { category: "Housing", title: "Rural housing and basic services", description: "Public service infrastructure continued to expand with a focus on access breadth and house-level delivery.", status: "Verified" },
    ],
  },
  "Tamil Nadu": {
    name: "Tamil Nadu",
    note: "Tamil Nadu is notable for industrial strength, logistics orientation, and a comparatively dense public-service and infrastructure delivery profile.",
    achievements: [
      { category: "Infrastructure", title: "Industrial and port-linked logistics", description: "Port and industrial logistics remained central to the region’s economic and transport strategy.", status: "Verified" },
      { category: "Digital", title: "Digital and service modernization", description: "State-level digitization and service delivery models were aligned with national platforms and public adoption.", status: "Verified" },
      { category: "Housing", title: "Urban infrastructure and public services", description: "Urban housing and service systems remained a steady part of the state’s governance story.", status: "Partially supported" },
    ],
  },
  Karnataka: {
    name: "Karnataka",
    note: "Karnataka’s record combines technology, urban development, and manufacturing logistics, making it a high-visibility state in the national delivery debate.",
    achievements: [
      { category: "Digital", title: "Technology ecosystem and digital services", description: "The state’s digital economy and public-service architecture reinforced a broader national tech narrative.", status: "Verified" },
      { category: "Infrastructure", title: "Urban mobility and logistics", description: "Transport and logistics investments continued to feature heavily in major urban and industrial planning.", status: "Verified" },
      { category: "Housing", title: "Urban infrastructure delivery", description: "Housing and metro-linked development remained a visible public investment theme.", status: "Verified" },
    ],
  },
};

const getGeoName = (geo: any) => {
  const props = geo?.properties ?? {};
  return (
    props.name ||
    props.NAME_1 ||
    props.NAME ||
    props.ST_NAME ||
    props.admin ||
    props.state ||
    "Unknown"
  );
};

const normalizeStateName = (value?: string) => {
  if (!value) return "Unknown";
  const cleaned = value.trim();
  const key = cleaned.toLowerCase().replace(/\s+/g, " ");
  return aliasMap[key] ?? cleaned;
};

const fallbackProfile: StateProfile = {
  name: "Gujarat",
  note: "Gujarat remains a key state in the infrastructure and industrial delivery story, with heavy emphasis on logistics, transport, industrial clusters, and public-works scale.",
  achievements: [
    {
      category: "Infrastructure",
      title: "Industrial corridor and logistics push",
      description:
        "Large-scale industrial and transport investments expanded the state’s role in manufacturing and corridor-led connectivity.",
      status: "Verified",
    },
  ],
};

const getProfile = (name: string): StateProfile => {
  const normalized = normalizeStateName(name);
  return profiles[normalized] ?? fallbackProfile;
};

export default function MapPage() {
  const [selectedState, setSelectedState] = useState("Gujarat");
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [category, setCategory] = useState("All");
  const [svgMarkup, setSvgMarkup] = useState("");
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/india-map.svg")
      .then((response) => response.text())
      .then((text) => setSvgMarkup(text));
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    const svg = mapRef.current.querySelector("svg");
    if (!svg) return;

    const paths = svg.querySelectorAll("path");

    const syncVisualState = () => {
      paths.forEach((path) => {
        const stateName = normalizeStateName(
          path.getAttribute("aria-label") || path.getAttribute("id") || "Unknown"
        );

        const isSelected = stateName === selectedState;
        const isHovered = stateName === hoveredState;

        path.style.fill = isSelected ? "#e52222" : isHovered ? "#d9d9d3" : "#ffffff";
        path.style.stroke = isSelected ? "#111111" : "#777770";
        path.style.strokeWidth = isSelected ? "1.6" : "0.8";
        path.style.cursor = "pointer";
        path.style.transition = "fill 150ms ease, stroke 150ms ease";
      });
    };

    const handleClick = (event: Event) => {
      const target = event.currentTarget as SVGPathElement;
      const stateName = normalizeStateName(
        target.getAttribute("aria-label") || target.getAttribute("id") || "Unknown"
      );
      setSelectedState(stateName);
      setCategory("All");
    };

    const handlePointerEnter = (event: Event) => {
      const target = event.currentTarget as SVGPathElement;
      setHoveredState(
        normalizeStateName(
          target.getAttribute("aria-label") || target.getAttribute("id") || "Unknown"
        )
      );
    };

    const handlePointerLeave = () => {
      setHoveredState(null);
    };

    paths.forEach((path) => {
      path.addEventListener("click", handleClick);
      path.addEventListener("pointerenter", handlePointerEnter);
      path.addEventListener("pointerleave", handlePointerLeave);
    });

    syncVisualState();

    return () => {
      paths.forEach((path) => {
        path.removeEventListener("click", handleClick);
        path.removeEventListener("pointerenter", handlePointerEnter);
        path.removeEventListener("pointerleave", handlePointerLeave);
      });
    };
  }, [selectedState, hoveredState, svgMarkup]);

  const selectedProfile = getProfile(selectedState);

  const categories = useMemo(() => {
    const values = new Set<string>();

    selectedProfile.achievements.forEach((item) => {
      values.add(item.category);
    });

    return ["All", ...Array.from(values)];
  }, [selectedProfile]);

  const filteredAchievements =
    category === "All"
      ? selectedProfile.achievements
      : selectedProfile.achievements.filter(
          (item) => item.category === category
        );

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#111111]">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="mx-auto max-w-[1500px] px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="border-t-2 border-[#111111] pt-6">

          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-end lg:gap-20">

            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#e52222]">
                Regional impact / 01
              </p>

              <h1 className="mt-5 max-w-5xl font-display text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.82] tracking-[-0.065em]">
                India&apos;s
                <br />
                development
                <br />
                footprint
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-[#555550] sm:text-base">
                Explore major programmes, infrastructure projects and policy
                initiatives of the BJP-led Union government since 2014, state
                by state.
              </p>
            </div>

            <div className="border-l-2 border-[#111111] pl-5">

              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                Interactive map
              </p>

              <p className="mt-4 font-display text-3xl font-medium tracking-[-0.04em]">
                2014 → Present
              </p>

              <p className="mt-5 text-sm leading-7 text-[#555550]">
                Select a state or Union Territory to examine the programmes,
                infrastructure projects and policy areas associated with that
                region.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Digital", "Infrastructure", "Housing", "Water", "Security"].map(
                  (label) => (
                    <span
                      key={label}
                      className="border border-[#111111] bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em]"
                    >
                      {label}
                    </span>
                  )
                )}
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          MAP SECTION
          ===================================================== */}

      <section className="border-y-2 border-[#111111] bg-[#eeeeeb]">

        <div className="mx-auto max-w-[1500px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">

          <div className="grid gap-8 xl:grid-cols-[1.55fr_0.85fr]">

            {/* =================================================
                MAP
                ================================================= */}

            <div>

              <div className="mb-5 flex flex-col justify-between gap-4 border-b border-[#111111] pb-4 sm:flex-row sm:items-end">

                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                    02 / Geography
                  </p>

                  <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                    India by state
                  </h2>
                </div>

                <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6d6d68]">
                  Click a region
                </div>

              </div>


              {/* MAP FRAME */}

              <div className="relative overflow-hidden border border-[#111111] bg-[#f7f7f4]">

                <div className="flex flex-col justify-between gap-3 border-b border-[#111111] bg-white px-5 py-4 sm:flex-row sm:items-center">

                  <div>
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#6d6d68]">
                      Selected region
                    </p>

                    <p className="mt-1 font-display text-2xl font-medium tracking-[-0.035em]">
                      {selectedState}
                    </p>
                  </div>

                  {hoveredState && (
                    <div className="border-l-2 border-[#e52222] pl-3">

                      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#6d6d68]">
                        Pointer
                      </p>

                      <p className="mt-1 text-sm font-medium">
                        {hoveredState}
                      </p>

                    </div>
                  )}

                </div>


                {/* ACTUAL INDIA MAP */}

                <div className="relative h-[500px] bg-[#f7f7f4] sm:h-[620px] xl:h-[700px]">

                  {svgMarkup ? (
                    <div
                      ref={mapRef}
                      className="h-full w-full p-4 [&_svg]:h-full [&_svg]:w-full [&_svg]:object-contain [&_path]:pointer-events-auto [&_path]:transition-colors [&_path]:duration-150"
                      dangerouslySetInnerHTML={{ __html: svgMarkup }}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#6d6d68]">
                      Loading map...
                    </div>
                  )}

                  {/* LEGEND */}

                  <div className="absolute bottom-4 left-4 border border-[#111111] bg-white px-4 py-3">

                    <div className="flex items-center gap-3">

                      <span className="h-3 w-3 bg-[#e52222]" />

                      <span className="font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
                        Selected
                      </span>

                    </div>

                    <div className="mt-2 flex items-center gap-3">

                      <span className="h-3 w-3 border border-[#777770] bg-white" />

                      <span className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[#6d6d68]">
                        State / UT
                      </span>

                    </div>

                  </div>


                  {/* MAP NOTE */}

                  <div className="absolute right-4 top-4 max-w-[220px] border border-[#111111] bg-white px-4 py-3">

                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                      Quick lens
                    </p>

                    <p className="mt-2 text-xs leading-5 text-[#555550]">
                      Click a state to see the main programme and project
                      pattern associated with that region.
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                STATE DETAILS
                ================================================= */}

            <aside>

              <div className="mb-5 border-b border-[#111111] pb-4">

                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
                  03 / Regional record
                </p>

                <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                  {selectedProfile.name}
                </h2>

              </div>


              <div className="border border-[#111111] bg-white">

                {/* STATE NOTE */}

                <div className="border-b border-[#111111] p-6">

                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-[#6d6d68]">
                    Regional note
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#444440]">
                    {selectedProfile.note}
                  </p>

                </div>


                {/* FILTER */}

                <div className="border-b border-[#111111] p-5">

                  <div className="mb-3 flex items-center justify-between">

                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-[#6d6d68]">
                      Filter record
                    </p>

                    <span className="font-mono text-[8px] text-[#aaa9a3]">
                      {filteredAchievements.length} items
                    </span>

                  </div>


                  <div className="flex flex-wrap gap-2">

                    {categories.map((item) => {

                      const active = category === item;

                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setCategory(item)}
                          className={`border px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em] transition-colors duration-150 ${
                            active
                              ? "border-[#111111] bg-[#111111] text-white"
                              : "border-[#bdbdb7] bg-white text-[#555550] hover:border-[#111111] hover:text-[#111111]"
                          }`}
                        >
                          {item}
                        </button>
                      );

                    })}

                  </div>

                </div>


                {/* ACHIEVEMENT LIST */}

                <div>

                  {filteredAchievements.map((item, index) => (

                    <article
                      key={`${item.title}-${index}`}
                      className="group border-b border-[#d1d1cc] p-6 last:border-b-0 transition-colors duration-150 hover:bg-[#111111]"
                    >

                      <div className="flex items-start justify-between gap-4">

                        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#e52222]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="border border-[#d1d1cc] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-[#777770] group-hover:border-[#555555] group-hover:text-[#aaa9a3]">
                          {item.status}
                        </span>

                      </div>


                      <p className="mt-5 font-mono text-[8px] font-bold uppercase tracking-[0.13em] text-[#777770] group-hover:text-[#aaa9a3]">
                        {item.category}
                      </p>


                      <h3 className="mt-2 font-display text-2xl font-medium leading-[1] tracking-[-0.04em] text-[#111111] group-hover:text-white">
                        {item.title}
                      </h3>


                      <p className="mt-4 text-sm leading-6 text-[#555550] group-hover:text-[#d1d1cc]">
                        {item.description}
                      </p>

                    </article>

                  ))}

                </div>

              </div>

            </aside>

          </div>

        </div>

      </section>


      {/* =====================================================
          NATIONAL IMPACT
          ===================================================== */}

      <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10 flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-5 sm:flex-row sm:items-end">

          <div>

            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#e52222]">
              04
            </p>

            <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
              National impact
            </h2>

          </div>

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-[#6d6d68]">
            Selected indicators
          </span>

        </div>


        <div className="grid border-l border-t border-[#111111] sm:grid-cols-2 lg:grid-cols-3">

          {nationalImpact.map((item, index) => (

            <article
              key={item.label}
              className="group border-b border-r border-[#111111] bg-white p-6 transition-colors duration-150 hover:bg-[#e52222] sm:p-7"
            >

              <div className="flex items-start justify-between">

                <span className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#e52222] group-hover:text-white">
                  Indicator {String(index + 1).padStart(2, "0")}
                </span>

                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#aaa9a3] group-hover:text-white">
                  {item.source}
                </span>

              </div>


              <div className="mt-12">

                <p className="font-display text-4xl font-medium leading-none tracking-[-0.05em] text-[#111111] group-hover:text-white sm:text-5xl">
                  {item.value}
                </p>

                <p className="mt-4 max-w-sm text-sm leading-6 text-[#555550] group-hover:text-white/80">
                  {item.label}
                </p>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* =====================================================
          FOOTER
          ===================================================== */}

      <section className="mx-auto max-w-[1500px] px-5 pb-10 sm:px-8 lg:px-12">

        <div className="flex flex-col gap-3 border-t-2 border-[#111111] pt-5 sm:flex-row sm:items-center sm:justify-between">

          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
            The Record
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8b8b85]">
            Region / Infrastructure / Delivery
          </span>

        </div>

      </section>

    </main>
  );
}