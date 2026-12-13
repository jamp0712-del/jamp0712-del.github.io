// 포트폴리오 내용은 전부 여기서 수정.
// gallery: 한 줄에 이미지 1장(크게) 또는 2장(반반)
// 순서 = 사이트 순서. study: true 는 짧은 스터디 페이지
window.SITE = {
  name: "HOJUN YU",
  role: "Industrial Designer",
  statement: "I design lighting and see it through: sketch, Rhino parts, printed mockups and final images.",
  statementKr: "스케치, 설계, 3D 프린팅 목업, 렌더링까지. 제품이 만들어지는 모든 단계를 처음부터 끝까지 직접 맡습니다.",
  email: "jamp0712@naver.com",
  instagram: "",
  behance: "",
  about: [
    "I'm an industrial designer in Seoul, mostly working on lighting. I don't stop at the sketch. I model the parts in Rhino, print and assemble them myself, and make the call with the light switched on."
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
      d: "Residential lighting for housing developers, consumer lights and lighting controls. Eight to ten new products a year, from research through tooling, certification and packaging to mass production. I brought 3D printing into the team, took a lighting-control remote to 220 injection-molded units and registered the design of a smart-home IoT module." },
    { y0: "2019", y1: "2021", from: 2019.58, to: 2021.0, k: "Freelance", t: "Freelance", r: "Product Designer",
      d: "Shoe dryers, insoles, lighting, car fragrance diffusers and masks, each taken from concept and CAD to a printed mockup. Also product-page renders for a consumer electronics brand." },
    { y0: "2012", y1: "2019", from: 2012.17, to: 2019.58, k: "Study", t: "Dankook University", r: "Fashion & Industrial Design", d: "" }
  ]
};

window.PROJECTS = [
  {
    slug: "flos",
    theme: "light",
    tagline: "A 50 mm ceiling light with a three‑tier clear rim.",
    title: "Raemian FLOS",
    kr: "래미안 플로스",
    category: "Ceiling Light",
    year: "2026",
    role: "Product Design · 3D Modeling · Rendering",
    client: "Raemian — upgrade-option proposal",
    summary: "A flush-mount main light for Raemian apartments, in three sizes for the living room and bedrooms. Three tiers of clear PC step around an edge-lit panel, and the fixture stays 50 mm thick.",
    outcome: ["Status", "In progress. A 500 × 500 × 50 mm mockup is in design."],
    body: [],
    chip: "flos-d3.webp",
    cover: "flos-08.webp",
    gallery: [
      ["flos-16.webp"],
      ["flos-07.webp"],
      ["flos-10.webp"],
      ["flos-14.webp"],
      ["flos-01.webp"]
    ]
  },
  {
    slug: "pebble-sensor",
    theme: "light",
    tagline: "A LiDAR sensor that runs the lights on its own.",
    title: "Pebble Sensor",
    kr: "조약돌 LiDAR 센서 · 벽면형 · 스탠드형",
    category: "Smart Home Sensor",
    year: "2026",
    role: "Product Design · 3D Engineering · Mockup",
    client: "Product Development Team",
    summary: "An IoT sensor that detects people with LiDAR and lets AI control the lights. One pebble-shaped body fits two mounts: a 30° magnetic wall bracket and a weighted shelf stand.",
    outcome: ["Status", "In progress. Mockup CAD and the spec sheet went to the vendor in December 2026."],
    body: [],
    chip: "peb-detail.webp",
    cover: "peb-hero.webp",
    thumb: "peb-front.webp",
    gallery: [
      ["peb-wall.webp"],
      ["peb-wall-side.webp"]
    ]
  },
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
    body: [],
    chip: "multi-d3.webp",
    cover: "multi-10.webp",
    thumb: "multi-d3.webp",
    gallery: [
      ["multi-11.webp"],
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
    body: [],
    chip: "ind-d1.webp",
    cover: "ind-09.webp",
    thumb: "ind-08.webp",
    gallery: [
      ["ind-07.webp"],
      ["ind-08.webp"]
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
    summary: "A light for long tables. The bar bends down into its own legs, so there is no lamp head between the people sitting across from each other.",
    outcome: ["Status", "In progress. Refining the joint and fastening."],
    body: [],
    chip: "linear-d1.webp",
    cover: "linear-11.webp",
    thumb: "linear-02.webp",
    gallery: [
      ["linear-01.webp", "linear-02.webp"],
      ["linear-09.webp"]
    ]
  }
];
