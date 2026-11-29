// 제품 상세: 브리프, 디자인 포인트, 도면, 분해도, CMF, 프로세스, 스펙, 부품
// 실제 자료 기준: FLOS(래미안 제안서 사이즈·와트·재질), 멀티라이팅(시방서 부품·치수·마감, 팝업 스펙, 중간보고 컨셉)
// 근거 없는 수치는 두지 않는다. Clear Wall Sconce · Linear Table Light는 스터디라 사양·부품·도면 없음.
// 도면은 자료에 있는 바깥 치수만 다시 그린 개략도(dwgSrc). 내부 구조를 추정한 도면은 뺐다.
// parts 번호 = 도면 콜아웃 번호(①②③…). parts: [이름, 재질·마감, 사이즈(선택), 수량(선택)]
// cmf: [이름, 설명, 스와치 CSS background]
const SW = {
  clear: "linear-gradient(135deg,#f4f6f5 0%,#dfe7e6 38%,#fafbfa 52%,#cfdcdb 100%)",
  opal: "radial-gradient(circle at 35% 30%,#ffffff 0%,#f3f1ec 60%,#e6e3dc 100%)",
  frost: "linear-gradient(160deg,#f7f6f2 0%,#e9e8e3 100%)",
  alu: "repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 1px,transparent 1px 3px),linear-gradient(135deg,#cfd1d2 0%,#b3b6b8 45%,#dcdedf 70%,#a9acae 100%)",
  graphite: "repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,transparent 1px 3px),linear-gradient(135deg,#4a4b4d,#2c2d2f)",
  steel: "repeating-linear-gradient(90deg,rgba(255,255,255,.4) 0 1px,transparent 1px 2px),linear-gradient(135deg,#d8d9da,#a7a9ab)"
};

window.DETAILS = {
  flos: {
    brief: "Part of a lighting proposal for Raemian apartments. The main ceiling light is the most visible fixture in a home, yet it is usually a flat white panel. I proposed a rim of stacked clear PC around an edge-lit panel, kept within 45 mm.",
    approach: "Stacked clear tiers. Each tier of ribbed PC steps back from the one above and catches a little of the light leaking from the LED edge. The rim glows; the fixture stays 45 mm thick.",
    points: [
      [
        "Three clear tiers",
        "Each tier is ribbed and set back from the one above. Light leaking from the LED edge is caught tier by tier, so the outline glows."
      ],
      [
        "45 mm in every size",
        "The LEDs sit at the edge of a light guide instead of behind the face, which keeps all three sizes at 45 mm."
      ],
      [
        "Three rooms",
        "650 × 450 for the living room, 650 × 650 for the master bedroom, 600 × 600 for bedrooms. Same rim, same trim."
      ]
    ],
    dwgSrc: "Redrawn from the proposal · schematic · mm", dwgSrcKr: "제안서 치수로 다시 그린 개략도",
    figs: [
      ["plan", "Plan — living room, 650 × 450", 5],
      ["family", "Family — three plan sizes to scale", 7]
    ],
    cmf: [
      ["Clear PC", "Layered rim, ribbed, polished", SW.clear],
      ["Opal diffuser", "Even, glare-free face", SW.opal],
      ["Champagne", "Aluminum trim line", "linear-gradient(135deg,#d9c7a3,#b89c6c 55%,#d6c39d)"],
      ["Warm white", "Steel base, powder coat", "#f1efe8"]
    ],
    process: [
      ["Research", "Main lights currently installed in Raemian apartments, and premium references.", ""],
      ["Sketch", "Hand sketches of the form.", ""],
      ["Design", "Layered glass: clear tiers stacked around an edge-lit panel.", ""],
      ["Modeling", "One rim section, applied to three plan sizes.", ""],
      ["Rendering", "Room scenes and a size line-up for the Raemian proposal.", ""],
      ["Engineering", "Parts and structure to fit inside the 45 mm height.", ""],
      ["Mockup", "Being built now.", ""]
    ],
    specs: [
      ["Living room", "L 650 × W 450 × H 45 mm · LED 60 W"],
      ["Master bedroom", "L 650 × W 650 × H 45 mm · LED 40 W"],
      ["Bedroom", "L 600 × W 600 × H 45 mm · LED 40 W"],
      ["Materials", "PC · aluminum · steel"],
      ["Mounting", "Surface (flush) ceiling mount"],
      ["Light", "Edge-lit LED, light guide + opal diffuser"]
    ],
  },

  "clear-sconce": {
    brief: "A wall light for corridors and bedside walls. Switched off, it is a small piece on the wall; switched on, it lights the wall above and below.",
    approach: "Light travels inside the acrylic. A brushed aluminum band holds the LEDs; the clear sheets above and below guide the light through their thickness and let it out at the curled edges.",
    points: [
      ["Bent sheet", "Each acrylic sheet is heat-bent from one piece. No frame and no visible screws."],
      [
        "Light above and below",
        "Light leaves the band in both directions, enough to frame a doorway or a bedhead."
      ],
      [
        "Plain band",
        "A brushed aluminum band with a slight curve holds both sheets. Nothing else is added to it."
      ]
    ]
  },

  "multi-lighting": {
    brief: "Auxiliary lights in new apartments (wall, powder-room, stair and corridor lights) are rarely upgraded. A separate product for each room means new extrusion and injection tools every time, and apartment volumes are too small to pay them back. So I designed the structure first: one extrusion that can be cut, dressed and lit in different ways.",
    approach: "One die, many products. A single aluminum extrusion is cut to length and combined with hook-on wings, end caps and a translucent diffuser; changing only the PCB and diffuser position turns it into a wall light, a pendant and more — cutting MOQ and cost while the family stays consistent.",
    points: [
      [
        "Shared body",
        "The 70.4 × 27.6 mm extrusion is the same in every product. Cut at 230 mm it is a wall light; at 1,000 mm, a pendant."
      ],
      [
        "Movable PCB and diffuser",
        "The LED board and diffuser can sit at the top, the bottom or both, so the same section gives up-light, down-light or both."
      ],
      [
        "Layered end caps",
        "The end caps step in layers, which softens the cut end of a straight extrusion."
      ]
    ],
    dwgSrc: "Redrawn from the spec sheet · schematic · mm", dwgSrcKr: "시방서 치수로 다시 그린 개략도",
    figs: [
      ["elev", "Pendant elevation, 1:10", 12]
    ],
    asm: "exploded",
    cmf: [
      ["Matte white", "PANTONE 11-4800 TPX, wings · caps · bracket", "#ebeae5"],
      ["Raw aluminum", "Extruded body, unpainted", SW.alu],
      ["Translucent acrylic", "1.8t upper diffuser", SW.frost]
    ],
    process: [
      [
        "OBLIQUE",
        "June 2026. First direction: a multi-angle light on one extrusion, with the PCB and diffuser moved between positions.",
        "Midjourney · Sketch"
      ],
      [
        "MONOFORM",
        "July 2026. The same extrusion with shades and covers: one pendant, three wall lights and a ceiling light.",
        "Rhino · KeyShot"
      ],
      [
        "Engineering",
        "Final section. Ten parts with tolerances and wall thickness, the extrusion drawing, STEP and IGES files.",
        "Rhino · DWG"
      ],
      [
        "Prototype",
        "FDM and TPU prints to test how the wings hook on, how the end caps sit and how it all assembles.",
        "3D printing"
      ],
      [
        "Spec sheet",
        "September 2026. One sheet for the mockup vendor: size, quantity and finish for each part.",
        "PowerPoint · Claude"
      ],
      [
        "Visualization",
        "Renders of the assembled pendant and wall light for the team review.",
        "KeyShot · Photoshop"
      ]
    ],
    specs: [
      ["Pendant", "L 1040 × W 50 × H 95 mm · 30 W (15 + 15)"],
      ["Wall light", "L 254 × W 40 × H 95 mm · 12 W (6 + 6)"],
      ["Color temperature", "4000 K"],
      ["Body section", "70.4 × 27.6 mm aluminum extrusion, shared"],
      ["Emission", "Up through translucent diffuser + direct down"],
      ["Finish", "PANTONE 11-4800 TPX matte white · raw aluminum"],
      ["Mockup", "10 parts, 1:1 · spec sheet issued 2026.09.02"]
    ],
    parts: [
      ["Pendant end cap", "White matte paint", "50 × 96 × 39", 2],
      ["Pendant upper diffuser", "Translucent acrylic", "995.6 × 27.2 × 1.8", 1],
      ["Pendant canopy flange", "White matte paint", "50 × 50 × 9", 1],
      ["Pendant wing", "White matte paint", "969.6 × 95", 2],
      ["Pendant body", "Aluminum extrusion, unpainted", "1000 × 70.4 × 27.6", 1],
      ["Wall end cap L / R", "White matte paint", "41 × 96 × 39", 2],
      ["Wall upper diffuser", "Translucent acrylic", "225.6 × 27.2 × 1.8", 1],
      ["Wall wing", "White matte paint", "199.6 × 95", 1],
      ["Wall body", "Aluminum extrusion, unpainted", "230 × 70.4 × 27.6", 1],
      ["Wall bracket", "White matte paint", "200 × 74.6 × 7", 1]
    ]
  },

  "linear-desk": {
    brief: "Long tables, a home desk or a shared bar, need light along their whole length. A lamp head in the middle gets in the way of the people sitting across from each other.",
    approach: "Reduce the lamp to a line. A slim bar turns down into its legs through one bend, so bar, joint and leg read as a single stroke; the same bar stands on discs along a bar table or clamps to a desk edge.",
    points: [
      ["No joint", "The bar turns straight down into the leg. There is no head and no visible joint."],
      [
        "Full-length light",
        "Light runs the whole bar, so the table is lit end to end with nothing between the people across it."
      ],
      [
        "Discs or a clamp",
        "It stands on small base discs on a bar table and clamps to the edge of a desk."
      ]
    ]
  },

  "cove-studies": {
    brief: "Residents rarely know how indirect light will feel until the ceiling is built — and by then it is too late to change the cove.",
    approach: "Model each room once, then render it under many lighting setups so cove depth, color temperature and fixtures can be chosen from images.",
    points: [
      ["Same room, many lights", "Cove only, cove with ceiling fixtures, day and night — compared side by side."],
      ["Warm vs neutral", "2700 K and 4000 K tested in the same scene to show how scale and mood change."],
      ["With the product", "Coves combined with the Raemian FLOS ceiling light to check balance and glare."]
    ],
    dwg: "CV-03", scale: "NTS",
    figs: [
      ["cove", "Cove section", 6],
      ["rcp", "Reflected ceiling plan", 6]
    ],
    cmf: [
      ["2700 K", "Warm white, evening", "radial-gradient(circle at 50% 0%,#ffe2b4,#f6dcb6 60%,#efe3cf)"],
      ["3000 K", "Soft white, living", "radial-gradient(circle at 50% 0%,#ffebcc,#f6e8d3 60%,#f1ebe1)"],
      ["4000 K", "Neutral white, day", "radial-gradient(circle at 50% 0%,#fbf8f0,#f2f1ec 60%,#eceeee)"]
    ],
    cmfTitle: "Light palette",
    process: [
      ["Planning", "Cove positions and depths per room.", "Sketch"],
      ["Modeling", "Living room, kitchen and bedroom built once.", "Rhino"],
      ["Lighting", "Setups for cove, fixtures, CCT and time of day.", "KeyShot"],
      ["Retouch", "Final grading for side-by-side comparison.", "Photoshop"]
    ],
    specs: [
      ["Scope", "Living room, kitchen, bedroom scenes"],
      ["Cove light", "LED strip 14.4 W/m"],
      ["Color temperature", "2700 K · 4000 K compared"],
      ["Cove pocket", "150 × 120 mm, 600 mm from wall"],
      ["Combinations", "Cove only · cove + ceiling light · day / night"]
    ],
    parts: [
      ["Ceiling slab", "Existing"],
      ["Gypsum board drop", "9.5t, painted"],
      ["Fascia", "Gypsum, hides the source"],
      ["LED strip", "14.4 W/m, in aluminum channel"],
      ["Ceiling light", "Raemian FLOS, 2-lamp"]
    ]
  }
};

// 한글 개요(kr), 큰 질문(q), 디자인 디렉션(dir), 실물·작업 사진(real)
// real.rows: [레이아웃, [[파일, 영문 제목, 한글 설명], ...]]
(() => {
  const X = {
    flos: {
      kr: "래미안 조명 차별화 제안의 일부입니다. 메인등은 집에서 가장 눈에 띄는 조명인데, 대부분 천장에 붙은 평평한 흰 판입니다. 엣지 조명 패널 둘레에 투명 PC를 계단처럼 쌓은 테두리를 제안했고, 두께는 45mm 안에서 끝냈습니다.",
      q: ["How can a ceiling light", "feel lighter than the ceiling?"],
      qkr: "천장보다 가벼워 보이는 천장등",
      dir: { label: "Design direction", t: "Layered Glass", kr: "겹친 유리", img: "flos-07.webp" }
    },
    "clear-sconce": {
      kr: "복도와 침대 옆 벽을 위한 벽등입니다. 꺼져 있을 땐 벽에 붙은 작은 물건이고, 켜지면 위아래로 벽을 비춥니다.",
      q: ["No frame.", "Just a bent sheet."],
      qkr: "빛은 재료가 옮깁니다",
      dir: { label: "Design direction", t: "Bent, not framed", kr: "프레임 대신 구부린 아크릴", img: "multi-02.webp" }
    },
    "multi-lighting": {
      kr: "신축 아파트의 벽등, 파우더룸등, 계단등, 복도등은 거의 바뀌지 않습니다. 방마다 조명을 새로 개발하면 압출과 사출 금형도 매번 새로 만들어야 하는데, 아파트 물량으로는 그 비용을 회수하기 어렵습니다. 그래서 조명보다 구조를 먼저 설계했습니다. 자르고, 덧붙이고, 빛의 방향을 바꿀 수 있는 압출 하나입니다.",
      q: ["One die.", "A whole family of light."],
      qkr: "금형 하나로, 조명 한 가족",
      dir: { label: "Design direction", t: "One profile, many rooms", kr: "같은 단면, 다른 방", img: "multi-05.webp" },
      real: {
        krk: "실물 크기 목업", chap: "Mockup & test",
        lead: "Printed, assembled and hung on a display stand at full size, to check proportion, glare and the split between up and down light before tooling.",
        rows: [
          [
            "pair",
            [
              ["real-multi-stand.webp", "On the stand", "스탠드에 건 벽등과 펜던트"],
              ["real-multi-wall.webp", "Up and down", "위아래로 나뉜 빛"]
            ]
          ]
        ]
      }
    },
    "industrial-pendant": {
      brief: "A free-topic mockup for the product development team. The aim was a plain straight pendant that still gives a dining room an architectural line.",
      approach: "Light both ways, metal at the ends. The body sends 21 W down and 11 W up. The industrial character sits in the hardware: satin-plated end caps with a horizontal hairline and an engraved wordmark, a matching flange and a 300 mm wire adjuster.",
      kr: "팀 자유 주제 목업 프로젝트입니다. 모양은 단순한 일자형으로 두고, 식탁 위 공간에 건축적인 선을 하나 긋는 것을 목표로 했습니다.",
      q: ["A straight line,", "lit both ways."],
      qkr: "식탁도 천장도 밝히는 펜던트",
      dir: { label: "Design direction", t: "Architectural line", kr: "건축적인 선", img: "ind-03.webp" },
      points: [
        ["Both faces lit", "21 W down for the table, 11 W at 2700 K up for the ceiling."],
        [
          "Plated hardware",
          "End caps, flange and wire adjuster share one satin plating with a horizontal hairline. The wordmark is engraved into the end cap."
        ],
        [
          "Hung from the center",
          "Three layouts were compared: both ends, center, and center with a new end cap. Holding the body from the middle gave the best proportion, and it matches the structure: the LED driver sits in the center flange. The third layout was chosen."
        ]
      ],
      figs: [["elev", "Front elevation · 1050 × 70", 12], ["endcap", "End cap · 70.4 × 54.6", 4], ["options", "Suspension options — center selected", 8]],
      asm: "exploded", dwgSrc: "Redrawn from the spec sheet · schematic · mm", dwgSrcKr: "시방서 치수로 다시 그린 개략도",
      cmf: [
        ["Satin silver", "End cap, flange, wire adjuster · satin plating, horizontal hairline", "linear-gradient(90deg,#c9c9c9,#efefef 40%,#bdbdbd 70%,#e6e6e6)"],
        ["Aluminum body", "Extruded, anodized silver", "#cfd0d0"],
        ["Opal PC", "Main and indirect diffusers", "#f4f1ea"],
        ["Engraved mark", "Wordmark cut into the end cap", "#8e8e93"]
      ],
      process: [
        [
          "Idea",
          "A straight pendant with an architectural accent. References and sketches.",
          "Oct 2025 · Midjourney"
        ],
        ["Concept", "Lumen Line: light up and down from one slim body.", "Nov 2025 · Rhino"],
        ["Engineering", "Body, diffusers, PCBs, end caps and suspension modeled for the mockup.", "Rhino"],
        [
          "Options",
          "Three flange and wire layouts compared. Center with a new end cap was selected.",
          "Rhino · KeyShot"
        ],
        [
          "Spec sheet",
          "Sizes, satin plating and hairline direction for each part, sent to the vendor.",
          "Dec 2025"
        ],
        ["Mockup", "Full-size mockup assembled and lit on the display stand.", "Dec 2025"]
      ],
      parts: [
        ["Flange", "ABS · satin plating, horizontal hairline", "L400 × W40 × H36.8", 1],
        ["Length adjuster", "ABS · satin plating", "L300 × H12", 1],
        ["Wire", "Steel suspension wire", "", 4],
        ["PCB", "LED PKG LM281B+ · main 21 W / indirect 11 W", "", 2],
        ["Side cover", "PC", "", 2],
        ["End cap", "ABS · satin plating, engraved wordmark", "H70.4 × W54.6 × D30", 2],
        ["Body", "Aluminum extrusion", "L1050 × D55 × H70", 1],
        ["Diffuser", "Opal PC", "", 2]
      ],
      specs: [
        ["Size", "L1050 × D55 × H70 mm"],
        ["Material", "PC, aluminum"],
        ["Power", "Main 21 W · indirect 11 W"],
        ["LED", "LM281B+"],
        ["Color temp.", "Main 6500 K (CL) / 2700 K (WL) · indirect 2700 K"],
        ["Mounting", "Ceiling, pendant"],
        ["Finish", "Satin plating, horizontal hairline"]
      ],
      real: {
        krk: "실물 크기 목업", chap: "Mockup & test",
        lead: "The full-size mockup, hung and lit on the display stand.",
        rows: [["pair", [["real-ind-warm.webp", "Lit", "쇼룸 스탠드에서 켠 목업"], ["real-ind-end.webp", "End cap", "사틴 엔드캡과 와이어"]]]]
      }
    },
    "linear-desk": {
      kr: "집의 책상이든 여럿이 앉는 바 테이블이든, 긴 테이블은 길이 전체에 빛이 필요합니다. 가운데 선 조명 머리는 마주 앉은 사람 사이를 가로막습니다.",
      q: ["Reduce the lamp", "to a single line."],
      qkr: "머리 없는 테이블 조명",
      dir: { label: "Design direction", t: "One stroke", kr: "한 획으로 이어지는 바와 다리", img: "linear-09.webp" },
      real: {
        krk: "작업실에서 직접 조립", chap: "Hands on", studio: true,
        lead: "I printed the parts, cut the aluminum, wired the LEDs and assembled the lamp by hand, then judged it with the light on.",
        rows: [
          [
            "full",
            [
              ["real-linear-bench.webp", "Workbench", "작업대"],
              ["real-linear-assemble.webp", "Fitting", "출력 부품 맞추기"],
              ["real-linear-wire.webp", "Wiring", "배선"],
              ["real-linear-check.webp", "Height check", "책상 위 높이와 비례 확인"],
              ["real-linear-joint.webp", "Joint", "다리와 바의 연결부"],
              ["real-linear-corner2.webp", "Printed joint", "무광 화이트 출력 조인트"],
              ["real-linear-corner.webp", "Corner", "바와 다리가 꺾이는 모서리"]
            ]
          ]
        ]
      }
    }
  };
  // 섹션 순서: 케이스 스터디는 가장 강한 근거부터, 스터디는 짧게
  const ORDER = {
    "multi-lighting": ["story", "vs", "points", "asm", "real", "process", "gal", "close", "dwg", "cmf", "specs"],
    "industrial-pendant": ["story", "vs", "dir", "points", "dwg", "real", "gal", "close", "asm", "process", "cmf", "specs"],
    flos: ["story", "vs", "dir", "gal", "close", "points", "dwg", "cmf", "process", "specs"],
    "linear-desk": ["story", "vs", "gal", "close", "real", "points"],
    "clear-sconce": ["story", "vs", "gal", "close", "points"]
  };
  for (const k in ORDER) X[k].order = ORDER[k];
  for (const k in X) window.DETAILS[k] = Object.assign(window.DETAILS[k] || {}, X[k]);
})();
