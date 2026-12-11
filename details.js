// 제품 상세: 브리프, 디자인 포인트, 도면, 분해도, CMF, 프로세스, 스펙, 부품
// 실제 자료 기준: FLOS(래미안 제안서 사이즈·와트·재질), 멀티라이팅(시방서 부품·치수·마감, 팝업 스펙, 중간보고 컨셉)
// 근거 없는 수치는 두지 않는다. Linear Table Light는 스터디라 사양·부품·도면 없음.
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
    brief: "Part of a lighting proposal for Raemian apartments. The main ceiling light is the most visible fixture in a home, yet it is usually a flat white panel.",
    approach: "Three tiers of ribbed clear PC, each set a little inside the one above. Every tier catches some of the light leaking from the LED edge, so the whole rim glows.",
    points: [
      [
        "50 mm in every size",
        "The LEDs sit at the edge of a light guide instead of behind the face, which keeps all three sizes at 50 mm."
      ],
      [
        "Three rooms",
        "650 × 450 for the living room, 650 × 650 for the master bedroom, 600 × 600 for the bedrooms. The rim and trim are the same in all three."
      ]
    ],
    dwgSrc: "Make2D from the Rhino model, v78h · mm", dwgSrcKr: "Rhino 모델(v78h, 500 목업)에서 뽑은 도면",
    figs: [
      ["cad-flos-plan", "Plan · 500 × 500", 6],
      ["cad-flos-back", "Back, mounting side", 6],
      ["cad-flos-elev", "Elevation · 500 × 50", 12],
      ["cad-flos-iso", "Isometric", 12]
    ],
    cmf: [
      ["Clear PC", "Layered rim, ribbed, polished", SW.clear],
      ["Opal diffuser", "Even, glare-free face", SW.opal],
      ["Champagne", "Aluminum trim line", "linear-gradient(135deg,#d9c7a3,#b89c6c 55%,#d6c39d)"],
      ["Warm white", "Steel base, powder coat", "#f1efe8"]
    ],
    process: [
      ["Research", "Main lights currently installed in Raemian apartments, and premium references.", ""],
      ["Design", "Layered glass: clear tiers stacked around an edge-lit panel.", ""],
      ["Modeling", "One rim section, applied to three plan sizes.", ""],
      ["Rendering", "Room scenes and a size line-up for the Raemian proposal.", ""],
      ["Engineering", "Parts and structure to fit inside the 50 mm height.", ""]
    ],
    specs: [
      ["Living room", "L 650 × W 450 × H 50 mm · LED 60 W"],
      ["Master bedroom", "L 650 × W 650 × H 50 mm · LED 40 W"],
      ["Bedroom", "L 600 × W 600 × H 50 mm · LED 40 W"],
      ["Materials", "PC · aluminum · steel"],
      ["Mounting", "Surface (flush) ceiling mount"],
      ["Light", "Edge-lit LED, light guide + opal diffuser"]
    ],
    // 제안 맥락: 래미안 라이팅 컬렉션 북 v11 (2026.11, E:5 래미안 유상옵션 아이디어). 다른 제품은 팀 작업이라 이미지·이름 없이 구성만.
    line: {
      label: ["Raemian upgrade options", "31 lights", "3 tiers"],
      head: ["31 lights, three tiers.", "FLOS is the part I designed."],
      intro: [
        "The proposal grouped 31 lights for Raemian apartments into three paid-upgrade tiers, set apart by form, material and experience. FLOS is the main light of the middle tier.",
        "래미안 아파트 유상옵션으로 조명 31종을 형태, 소재, 경험 세 단계로 나눠 제안했습니다. FLOS는 그중 가운데 단계의 메인등입니다."
      ],
      stats: [["31", "lights", "In the collection"], ["3", "tiers", "Basic · Luxury · High-End UX"], ["50", "mm", "FLOS, in every size"]],
      tiers: [
        ["Basic", "슬림 · 베젤리스", "Pared-back form. Main lights for the living room and bedrooms.", "군더더기를 덜어낸 형태입니다. 거실과 침실 메인등."],
        ["Luxury", "소재와 마감", "Material and finish that show up close. Main lights and dining downlights.", "가까이서 보면 차이가 드러나는 소재와 마감입니다. 메인등과 다이닝 매입등.", true],
        ["High-End UX", "경험", "Designed around how the room is used. Living-room features for premium units.", "공간을 쓰는 방식까지 설계합니다. 프리미엄 평형의 거실 특화 조명."]
      ]
    },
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
    dwgSrc: "Make2D from the final Rhino model · mm", dwgSrcKr: "최종 Rhino 모델에서 뽑은 도면",
    figs: [
      ["cad-multi-elev", "Pendant elevation", 8],
      ["cad-multi-end", "End view · body 27.6 wide", 4]
    ],
    asm: "cad-multi-x",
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

  "pebble-sensor": {
    brief: "Presence sensors usually look like security cameras: a dark box on the wall. This one is meant to sit in the home as an object, with the LiDAR module, boards and USB-C port inside a smooth 102 mm pebble.",
    approach: "The front and rear covers meet on one parting line, and only the mount changes. On the wall, two magnets in the rear cover hold it on a 30° bracket. On a shelf, it drops into a stand weighted with a steel plate.",
    points: [
      ["Tilted 30° on the wall", "The bracket holds the body 30° down, so the LiDAR looks at the floor where people walk. Two 4 mm magnets hold it, and it lifts off without tools."],
      ["Weighted stand", "An 84 g steel plate and a non-slip pad sit in the base of the stand, so the tall body stays upright on a shelf."],
      ["Ready for the mockup shop", "Walls are at least 2.6 mm, gaps too narrow for the cutter were filled, and the logo became a 0.4 mm deboss after the shop's feedback."]
    ],
    dwgSrc: "Make2D from the final Rhino model · mm", dwgSrcKr: "최종 Rhino 모델에서 뽑은 도면",
    figs: [
      ["cad-pebble-stand", "Stand · front and side", 6],
      ["cad-pebble-wall", "Wall mount · 30° bracket", 6]
    ],
    asm: "cad-pebble-x",
    parts: [
      ["Front cover", "ABS · matte stone paint", "102 × 17.3 × 142.4", 1],
      ["Rear cover", "ABS · matte stone paint, two magnet pockets", "102 × 17.3 × 142.4", 1],
      ["Stand", "ABS · matte stone paint, 0.4 mm deboss", "111.2 × 53.2 × 40.5", 1],
      ["Weight plate", "Steel 3.0t, about 84 g", "102.6 × 44.8 × 3", 1],
      ["Non-slip pad", "Silicone 1.2t", "106.2 × 48.5 × 1.2", 1],
      ["Wall bracket", "ABS · matte stone paint, two M4 holes", "50 × 43.4 × 58", 1]
    ],
    cmf: [
      ["White stone", "Wall type · matte paint with fine flecks", "radial-gradient(circle at 30% 30%,#f7f6f2 0%,#eceae4 70%,#e2dfd7 100%)"],
      ["Beige stone", "Stand type · matte paint with fine flecks", "radial-gradient(circle at 30% 30%,#e8dfd0 0%,#d7cbb8 70%,#c8bba6 100%)"],
      ["Steel", "Weight plate inside the stand", SW.steel],
      ["Dark gray silicone", "Non-slip pad", SW.graphite]
    ],
    specs: [
      ["Body", "102 × 34.6 × 142.4 mm"],
      ["Wall bracket", "50 × 43.4 × 58 mm · 30° down · 2 magnets"],
      ["Stand", "111.2 × 53.2 × 40.5 mm · 84 g steel plate"],
      ["Sensing", "LiDAR presence detection"],
      ["Control", "AI lighting control over IoT"],
      ["Finish", "Matte stone paint, white or beige"],
      ["Mockup", "Wall type × 2, stand type × 1"]
    ]
  },

  "linear-desk": {
    brief: "A long table, whether a desk at home or a shared bar, needs light along its whole length. A lamp head in the middle gets in the way of the people sitting across from each other.",
    approach: "Reduce the lamp to a line. A slim bar turns down into its legs through one bend, so bar, joint and leg read as a single stroke; the same bar stands on discs along a bar table or clamps to a desk edge.",
    points: [
      ["No joint", "The bar turns straight down into the leg. There is no head and no visible joint."],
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
      kr: "래미안 조명 차별화 제안의 일부입니다. 메인등은 집에서 가장 눈에 띄는 조명인데, 대부분 천장에 붙은 평평한 흰 판입니다.",
      q: ["How can a ceiling light", "feel lighter than the ceiling?"],
      qkr: "천장보다 가벼워 보이는 천장등",
      dir: { label: "Design direction", t: "Layered Glass", kr: "겹친 유리", img: "flos-07.webp" }
    },
    "multi-lighting": {
      kr: "신축 아파트의 벽등, 파우더룸등, 계단등, 복도등은 거의 바뀌지 않습니다. 방마다 조명을 새로 개발하면 압출과 사출 금형도 매번 새로 만들어야 하는데, 아파트 물량으로는 그 비용을 회수하기 어렵습니다. 그래서 조명보다 구조를 먼저 설계했습니다. 길이대로 자르고, 부품을 덧붙이고, 빛의 방향까지 바꿀 수 있는 압출 하나입니다.",
      q: ["One die.", "A whole family of light."],
      qkr: "금형 하나로 만드는 조명 제품군",
      dir: { label: "Design direction", t: "One profile, many rooms", kr: "같은 단면, 다른 방", img: "multi-08.webp" },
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
      approach: "Light both ways, metal at the ends. The industrial character sits in the hardware: satin-plated end caps with a horizontal hairline and an engraved wordmark, a matching flange and a 300 mm wire adjuster.",
      kr: "팀 자유 주제 목업 프로젝트입니다. 모양은 단순한 일자형으로 두고, 식탁 위 공간에 건축적인 선을 하나 긋는 것을 목표로 했습니다.",
      q: ["A straight line,", "lit both ways."],
      qkr: "식탁도 천장도 밝히는 펜던트",
      dir: { label: "Design direction", t: "Architectural line", kr: "건축적인 선", img: "ind-07.webp", draft: ["Early draft render, before the final mockup.", "최종 목업 전 초안 렌더입니다."] },
      points: [
        [
          "Plated hardware",
          "End caps, flange and wire adjuster share one satin plating with a horizontal hairline. The wordmark is engraved into the end cap."
        ],
        [
          "Hung from the center",
          "Three layouts were compared: both ends, center, and center with a new end cap. Hanging it from the center gave the best proportion and suits the structure, since the LED driver sits in the center flange. The third layout was chosen."
        ]
      ],
      figs: [["cad-ind-elev", "Front elevation · 1050 × 487", 12], ["cad-ind-end", "End cap · 54.6 × 70.4", 4], ["cad-ind-iso", "Isometric, from below", 8]],
      asm: "cad-ind-x", dwgSrc: "Make2D from the final Rhino model · mm", dwgSrcKr: "최종 Rhino 모델에서 뽑은 도면",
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
          "Spec sheet",
          "Sizes, satin plating and hairline direction for each part, sent to the vendor.",
          "Dec 2025"
        ]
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
        ["Material", "Aluminum, PC, ABS"],
        ["Power", "Main 21 W · indirect 11 W"],
        ["LED", "LM281B+"],
        ["Color temp.", "Main 6500 K or 2700 K (two versions) · indirect 2700 K"],
        ["Mounting", "Ceiling, pendant"],
        ["Finish", "Satin plating, horizontal hairline"]
      ],
      real: {
        krk: "실물 크기 목업", chap: "Mockup & test",
        lead: "The full-size mockup, hung and lit on the display stand.",
        rows: [["pair", [["real-ind-warm.webp", "Lit", "쇼룸 스탠드에서 점등한 목업"], ["real-ind-end.webp", "End cap", "사틴 엔드캡과 와이어"]]]]
      }
    },
    "pebble-sensor": {
      kr: "재실 센서는 대개 벽에 붙은 검은 보안 카메라처럼 보입니다. 이 센서는 집 안에 놓인 물건처럼 보이도록, LiDAR 모듈과 기판, USB-C 포트를 폭 102mm의 매끈한 조약돌 몸체 안에 넣었습니다.",
      q: ["A sensor that looks", "like a pebble."],
      qkr: "조약돌처럼 생긴 센서",
      dir: { label: "Design direction", t: "Object, not device", kr: "기기보다 물건", img: "pebble-02.webp" }
    },
    "linear-desk": {
      kr: "집의 책상이든 여럿이 앉는 바 테이블이든, 긴 테이블에는 전체 길이에 고른 빛이 필요합니다. 그런데 가운데 선 램프 헤드는 마주 앉은 사람 사이를 가립니다.",
      q: ["Reduce the lamp", "to a single line."],
      qkr: "헤드 없는 테이블 조명",
      dir: { label: "Design direction", t: "One stroke", kr: "한 획으로 이어지는 바와 다리", img: "linear-09.webp" },
      real: {
        krk: "작업실에서 직접 조립", chap: "Hands on", studio: true,
        lead: "I printed the parts, cut the aluminum, wired the LEDs and assembled it by hand, then judged it with the light on.",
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

  // FLOS 500 목업 설계 (진행 중). 출처: 목업 제안 발표 자료(2026.11.25), 설계 기록 v44~v78h, Rhino v78h 모델 단면
  X.flos.mock = {
    label: ["500 × 50", "Nov 2026", "In progress"],
    head: ["Height over size.", "The mockup is 500 × 50."],
    intro: ["The original plan was 650 × 650 × 45; I proposed 500 × 500 × 50 for the mockup. The size can change after the mockup, but the 50 mm height stays, even at 650.",
            "원래 검토안은 650 × 650 × 45였고, 목업은 500 × 500 × 50으로 제안했습니다. 크기는 목업을 보고 다시 정할 수 있지만, 650으로 가더라도 높이 50은 유지합니다."],
    render: ["flos500-render.webp", "Proportion render, 500 × 50", "비율 확인용 렌더"],
    why: [
      ["Proven parts", "검증된 부품", "The LED bar, indirect PCB, light-guide stack, fixings and mounting plate come from a proven 520 mm fixture. What is new: the clear skin, a one-piece front diffuser and the height.", "LED바, 간접 PCB, 도광판 적층, 체결부, 금구는 이미 검증된 520mm 조명의 부품을 그대로 씁니다. 새로 설계한 것은 투명 외피와 한 장짜리 앞 확산판, 그리고 높이입니다."],
      ["Light to the rim", "테두리까지 고른 빛", "At 46 mm the diffuser sat right under the support lip, and the lip's shadow showed as a dark band at the rim. At 50 the diffuser drops 2.5 mm and light reaches under the lip from both sides.", "높이 46에서는 확산판이 받침 턱 바로 아래에 붙어 있어, 턱 그림자가 테두리에 어두운 띠로 보였습니다. 높이를 50으로 늘리면 확산판이 2.5mm 내려가고, 양쪽에서 빛이 턱 아래까지 들어옵니다."],
      ["Proportion", "비율", "650 × 45 is about 1 : 14 and looks like a flat panel. 500 × 50 is 1 : 10, enough depth for the rounded rim and the clear layers to show.", "650 × 45는 약 1 : 14로 넓고 납작한 판처럼 보입니다. 500 × 50은 1 : 10이라 둥근 테두리와 투명 레이어가 드러날 만큼 두께가 생깁니다."]
    ],
    figs: [
      ["flos500-proportion.svg", "Same scale: original plan and mockup", "같은 축척으로 본 원래 안과 목업"],
      ["flos500-light.svg", "Brightness under the lip at height 46 vs 50: 10 % → 57 % on average (2D section calculation)", "높이 46 → 50: 받침 턱 아래 밝기 10 % → 평균 57 % (2D 단면 계산)"]
    ],
    section: {
      img: "flos500-section.svg",
      cap: ["Section through the rim, from the v78h model", "v78h 모델에서 자른 테두리 단면"],
      parts: [
        ["Clear skin, outer serration", "투명 외피, 바깥 세리에이션"],
        ["Decorative band, engraved", "장식 밴드, 각인"],
        ["Front diffuser 2.0t, one piece", "앞 확산판 2.0t, 한 장"],
        ["Light-guide stack", "도광판 적층"],
        ["LED bar", "메인 PCB (LED바)"],
        ["Indirect LED PCB, 15 wide", "간접 PCB, 폭 15"],
        ["Body", "몸체"],
        ["Stack clamp", "적층 체결"]
      ]
    },
    serration: {
      img: "flos500-serration.svg",
      t: ["Serration from arcs and lines", "원호와 직선으로 만든 세리에이션"],
      en: "23 ribs at a 2.5 mm pitch on the outside of the skin. Each rib is two arcs and two lines, crest R0.8 and trough R0.35, tangent at every joint. The depth is 0.8 at the bottom and eases to 0.15 up the side, so the skin still leaves the mold with no undercut. The section went from about 1,350 control points to 265.",
      kr: "투명 외피 바깥에 2.5mm 간격으로 리브 23줄을 넣었습니다. 리브 하나는 원호 두 개와 직선 두 개로 이루어지고, 마루 R0.8과 골 R0.35가 접선으로 이어집니다. 깊이는 바닥면 0.8에서 옆면으로 갈수록 0.15까지 얕아져, 언더컷 없이 금형에서 빠집니다. 단면 제어점도 약 1,350개에서 265개로 줄였습니다."
    },
    log: {
      t: ["40 versions in 13 days", "13일 동안 40개 버전"],
      rows: [
        ["11.18", "v44–46", "Proven 520 structure resized to 500 □", "검증된 520 구조를 500□로 옮김"],
        ["11.18", "v47–53", "FLOS round section on that structure; top ring fixing", "그 구조 위에 FLOS 둥근 단면, 상부 링 체결 검토"],
        ["11.19", "v54–61", "Surfaces cleaned, every part a closed solid · first final", "면 정리, 모든 부품 닫힌 솔리드 · 1차 최종"],
        ["11.19", "v63–66", "Diffuser liner tests; files for a 1/4 corner light mockup", "확산 라이너 비교, 1/4 코너 빛 확인 목업 파일"],
        ["11.20", "v67–69", "Rebuilt from my own section sketch; corner hooks", "직접 그린 단면으로 다시 설계, 코너 후크"],
        ["11.23", "v70–73", "Thinner rim, depth 14.5 → 11.6 · second final", "테두리 얇게, 깊이 14.5 → 11.6 · 2차 최종"],
        ["11.24", "v74–75", "Frameless, one-piece front diffuser; height 46 → 50 · third final", "프레임리스, 앞 확산판 한 장, 높이 46 → 50 · 3차 최종"],
        ["11.25", "v76–77", "Diffuser step and R3 clear lip from my sketch · fourth final, presented", "직접 그린 단면으로 확산판 단차와 R3 투명 턱 · 4차 최종, 발표"],
        ["11.26", "v78–78e", "Outer serration, rebuilt as arcs and lines · fifth final", "바깥 세리에이션, 원호와 직선으로 다시 그림 · 5차 최종"],
        ["11.30", "v78f–78h", "Tight spots in assembly: hooks, 0.15 corner gap, window 33", "조립이 뻑뻑한 곳 정리: 후크, 모서리 틈 0.15, 창 폭 33"]
      ],
      note: ["Each version was checked in the model: closed solids, no overlap between parts, 22 assembly steps.", "버전마다 모델에서 확인했습니다. 닫힌 솔리드, 부품끼리 겹침 0, 조립 22단계."]
    },
    next: [
      ["Mockup", "목업 제작", "500 × 50, built on the fourth-final model and the proven parts.", "4차 최종 모델과 검증된 부품으로 500 × 50 제작", true],
      ["Lighting review", "점등 검토", "Rim shading, diffuser sag, the clear lip line.", "테두리 음영, 확산판 처짐, 투명 턱 라인"],
      ["Spec", "사양 확정", "Size decided from the mockup; height 50 stays.", "목업 결과로 크기 결정, 높이 50 유지"],
      ["Production design", "양산 설계", "Mold and cost review, production spec.", "금형·원가 검토 후 양산 사양 정리"]
    ]
  };
  // 섹션 순서: 케이스 스터디는 가장 강한 근거부터, 스터디는 짧게
  const ORDER = {
    "multi-lighting": ["story", "vs", "points", "asm", "real", "process", "gal", "close", "dwg", "cmf", "specs"],
    "industrial-pendant": ["story", "vs", "dir", "points", "dwg", "real", "gal", "close", "asm", "process", "cmf", "specs"],
    flos: ["story", "line", "vs", "dir", "gal", "close", "points", "mock", "dwg", "cmf", "process", "specs"],
    "pebble-sensor": ["story", "vs", "dir", "gal", "close", "points", "dwg", "asm", "cmf", "specs"],
    "linear-desk": ["story", "vs", "gal", "close", "real", "points"]
  };
  for (const k in ORDER) X[k].order = ORDER[k];
  for (const k in X) window.DETAILS[k] = Object.assign(window.DETAILS[k] || {}, X[k]);
})();
