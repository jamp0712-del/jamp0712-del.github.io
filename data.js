// 포트폴리오 내용은 전부 여기서 수정.
// gallery: 한 줄에 이미지 1장(크게) 또는 2장(반반)
// 순서 = 사이트 순서. study: true 는 짧은 스터디 페이지
window.SITE = {
  name: "HOJUN YU",
  role: "Industrial Designer",
  statement: "I design lighting and see it through: sketch, Rhino parts, printed mockups and final images.",
  statementKr: "스케치, 설계, 3D 프린팅 목업, 렌더링. 제품이 태어나는 모든 단계를 한 사람이 끝까지 쥐고 갑니다.",
  email: "jamp0712@naver.com",
  instagram: "",
  behance: "",
  about: [
    "I'm an industrial designer in Seoul, mostly working on lighting. I don't stop at the sketch. I model the parts in Rhino, print and assemble them myself, and make the call with the light switched on.",
    "AI is part of the daily toolkit: Midjourney for early direction, Claude and ChatGPT for research, specifications and documents. It shortens the time between an idea and a mockup I can test."
  ],
  // 역량 (Info 섹션)
  capabilities: [
    { t: "Product Design", d: "Form, proportion and detail, from the first sketch to the finished product." },
    { t: "3D Engineering", d: "Production-ready parts in Rhino, down to brackets, end caps and tolerances." },
    { t: "3D Printing & Mockup", d: "Full-size mockups, printed and assembled in the studio before tooling." },
    { t: "Rendering", d: "KeyShot scenes for proposals and design reviews." },
    { t: "AI-assisted Design", d: "Midjourney for direction; Claude and ChatGPT for research and specs." }
  ],
  skills: ["Rhino", "KeyShot", "SketchUp", "AutoCAD", "Inventor", "Illustrator", "Photoshop", "3D Printing", "Midjourney", "Claude", "ChatGPT", "Sketching"],
  // 경력 (Info 섹션). 회사·클라이언트 이름은 쓰지 않음. 근거: 포/이력서/
  // 경력 숫자 (Info 03 상단). 근거: 이력서 통합본·주간업무보고
  stats: [
    { n: "6", u: "yrs", t: "In lighting product development" },
    { n: "8–10", u: "/yr", t: "New products taken to production" },
    { n: "220", u: "units", t: "Control remotes, injection-molded" }
  ],
  // from/to: 연도(소수=월). to가 없으면 현재. k: 타임라인 바 라벨
  experience: [
    { y0: "2021", from: 2021.0, to: null, k: "Lighting", t: "Lighting manufacturer, Seoul", r: "Product Development Team",
      d: "Residential lighting for housing developers, consumer lights and lighting controls. Eight to ten new products a year, from research through tooling, certification and packaging to mass production. I brought 3D printing into the team, ran a control remote to 220 injection-molded units and took a smart-home IoT module to a registered design." },
    { y0: "2019", y1: "2021", from: 2019.58, to: 2021.0, k: "Freelance", t: "Freelance", r: "Product Designer",
      d: "Shoe dryers, insoles, lighting, car fragrance diffusers and masks, each from concept and CAD to a printed mockup. Product-page renders for a consumer electronics brand." },
    { y0: "2012", y1: "2019", from: 2012.17, to: 2019.58, k: "Study", t: "Dankook University", r: "Fashion & Industrial Design", d: "" }
  ]
};

window.PROJECTS = [
  {
    slug: "multi-lighting",
    theme: "light",
    tagline: "One extrusion, cut to length.",
    title: "Multi Lighting",
    kr: "멀티라이팅 벽등 · 펜던트",
    category: "Wall & Pendant",
    year: "2026",
    role: "Design · Engineering · Mockup · Rendering",
    client: "Product Development Team",
    summary: "A wall light and a pendant cut from the same 70.4 × 27.6 mm aluminum extrusion. Wings, end caps and a diffuser clip on, and only the length changes, so one die covers the whole family.",
    outcome: ["Outcome", "The team review found the idea strong and likely to lower unit cost in mass production. It was an internal project, so it ended at the mockup."],
    body: [
      "Every part was modeled in Rhino, then printed in FDM and TPU to test how the wings hook on and how the end caps sit.",
      "The mockup vendor got one spec sheet for all ten parts: size, quantity and finish, a line each."
    ],
    chip: "multi-d1.webp",
    cover: "multi-01.webp",
    gallery: [
      ["multi-05.webp"],
      ["multi-08.webp"]
    ]
  },
  {
    slug: "industrial-pendant",
    theme: "light",
    tagline: "A pendant that lights the ceiling too.",
    title: "Industrial Pendant",
    kr: "인더스트리얼 라인 펜던트 · Lumen Line",
    category: "Pendant Light",
    year: "2025",
    role: "Design · Engineering · Mockup · Rendering",
    client: "Product Development Team — mockup project 02",
    summary: "Lumen Line, a straight dining pendant. A 55 × 70 mm aluminum body sends 21 W down to the table and 11 W up to the ceiling, finished with satin-plated end caps, flange and wire adjuster.",
    body: [
      "The brief was a plain straight pendant that still gives the room an architectural line. Lighting both faces of the body keeps the ceiling above the table from going dark."
    ],
    chip: "ind-04.webp",
    cover: "ind-01.webp",
    gallery: [
      ["ind-03.webp", "ind-04.webp"],
      ["ind-02.webp"],
      ["ind-07.webp"],
      ["ind-05.webp", "ind-06.webp"],
      ["multi-06.webp"]
    ]
  },
  {
    slug: "flos",
    theme: "light",
    tagline: "A 45 mm ceiling light with a three‑tier clear rim.",
    title: "Raemian FLOS",
    kr: "래미안 플로스",
    category: "Ceiling Light",
    year: "2026",
    role: "Product Design · 3D Modeling · Rendering",
    client: "Raemian — design proposal",
    summary: "A flush-mount main light proposed for Raemian apartments, in three sizes for the living room and bedrooms. Three tiers of clear PC step around an edge-lit panel, and the whole fixture stays 45 mm thick.",
    outcome: ["Status", "In progress. The proposal moved to a 500 × 50 mockup, which is in design now."],
    body: [
      "Most main lights in new apartments are a flat white panel. The question was whether a ceiling light could look lighter than the ceiling it is fixed to.",
      "The rim section and trim are the same in all three sizes, so the living room and the bedrooms share one family of lights."
    ],
    chip: "flos-08.webp",
    cover: "flos-24.webp",
    gallery: [
      ["flos-01.webp"],
            ["flos-07.webp", "flos-08.webp"],
      ["flos-16.webp"],
      ["flos-10.webp"],
      ["flos-14.webp"],
      ["flos-22.webp"]
    ]
  },
  {
    slug: "linear-desk",
    study: true,
    theme: "dark",
    tagline: "A table light without a head.",
    title: "Linear Table Light",
    kr: "리니어 테이블 조명",
    category: "Table Light",
    year: "2026",
    role: "Concept · 3D Modeling · Rendering",
    client: "Concept",
    summary: "A light for long tables. The bar bends down into its own legs, so there is no lamp head between the people sitting across from each other. It stands on small discs or clamps to a desk.",
    outcome: ["Status", "In progress. Working out the joint and fastening structure."],
    body: [
      "The light source, the bar and the legs are one continuous line. I built it by hand in the studio to check its height and proportion on a real desk."
    ],
    chip: "linear-d1.webp",
    cover: "linear-11.webp",
    gallery: [
      ["linear-01.webp", "linear-02.webp"],
      ["linear-09.webp"]
    ]
  },
  {
    slug: "clear-sconce",
    study: true,
    theme: "dark",
    tagline: "Two bent sheets of acrylic and a band of aluminum.",
    title: "Clear Wall Sconce",
    kr: "아크릴 벽등",
    category: "Wall Light",
    year: "2026",
    role: "Product Design · Rendering",
    client: "In-house",
    summary: "A wall light made of a brushed aluminum band and two heat-bent acrylic sheets. Light travels through the sheets and leaves at their curled edges, above and below the band.",
    body: [
      "The acrylic is bent instead of framed, so every edge works as a light guide. The band was left plain on purpose; what matters is the light on the wall."
    ],
    chip: "sconce-d1.webp",
    cover: "multi-03.webp",
    gallery: [
      ["multi-02.webp"]
    ]
  }
];
