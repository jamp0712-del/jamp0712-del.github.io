// 제품 상세: 브리프, 디자인 포인트, 도면, 분해도, CMF, 프로세스, 스펙, 부품
// 실제 자료 기준: 천장등(제안서 사이즈·와트·재질), 멀티라이팅(시방서 부품·치수·마감)
// 근거 없는 수치는 두지 않는다. Linear Table Light는 스터디라 사양·부품·도면 없음.
// 도면은 자료에 있는 바깥 치수만 다시 그린 개략도(dwgSrc). 내부 구조를 추정한 도면은 뺐다.
// parts 번호 = 도면 콜아웃 번호(①②③…). parts: [이름, 재질·마감, 사이즈(선택), 수량(선택)]
// cmf: [이름, 설명, 스와치 CSS background]. 화면에는 이름만 나온다
// 글은 짧게: 문단은 영어·한글 각각 한두 문장. 같은 내용을 두 섹션에 쓰지 않는다
const SW = {
  clear: "linear-gradient(135deg,#f4f6f5 0%,#dfe7e6 38%,#fafbfa 52%,#cfdcdb 100%)",
  opal: "radial-gradient(circle at 35% 30%,#ffffff 0%,#f3f1ec 60%,#e6e3dc 100%)",
  frost: "linear-gradient(160deg,#f7f6f2 0%,#e9e8e3 100%)",
  alu: "repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 1px,transparent 1px 3px),linear-gradient(135deg,#cfd1d2 0%,#b3b6b8 45%,#dcdedf 70%,#a9acae 100%)",
  graphite: "repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,transparent 1px 3px),linear-gradient(135deg,#4a4b4d,#2c2d2f)",
  steel: "repeating-linear-gradient(90deg,rgba(255,255,255,.4) 0 1px,transparent 1px 2px),linear-gradient(135deg,#d8d9da,#a7a9ab)"
};

window.DETAILS = {
  "ceiling-light": {
    brief: "Part of an upgrade-option lighting proposal for apartments. The main ceiling light is the most visible fixture in a home, yet it is usually a flat white panel.",
    approach: "The rim is a single curved skin of clear PC. Its 23 ribs, 2.5 mm apart, pick up light from an indirect LED ring.",
    points: [
      ["50 mm in every size", "The LEDs sit beside the light guide, not behind the face."],
      ["Three rooms", "650 × 450 living room, 650 × 650 master bedroom, 600 × 600 bedrooms."]
    ],
    dwgSrc: "Make2D from the Rhino model, v78h · mm", dwgSrcKr: "Rhino 모델(v78h, 500 목업)에서 뽑은 도면",
    figs: [
      ["cad-ceil-plan", "Mockup plan · 500 × 500", 6],
      ["cad-ceil-back", "Back, mounting side", 6],
      ["cad-ceil-elev", "Mockup elevation · 500 × 50", 12],
      ["cad-ceil-iso", "Isometric", 12]
    ],
    cmf: [
      ["Clear PC", "Curved rim, ribbed, polished", SW.clear],
      ["Opal diffuser", "Even, glare-free face", SW.opal],
      ["Champagne", "Aluminum trim line", "linear-gradient(135deg,#d9c7a3,#b89c6c 55%,#d6c39d)"],
      ["Warm white", "Steel base, powder coat", "#f1efe8"]
    ],
    process: [
      ["Research", "Main lights currently installed in apartments, and premium references.", ""],
      ["Design", "Started from clear tiers stacked around an edge-lit panel.", ""],
      ["Modeling", "One rim section, applied to three plan sizes.", ""],
      ["Rendering", "Room scenes and a size line-up for the proposal.", ""],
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
    // 제안 맥락. 다른 제품은 팀 작업이라 이미지·이름 없이 구성만.
    line: {
      head: ["31 lights, three tiers.", "I designed this ceiling light."],
      intro: ["The proposal sorts 31 upgrade-option lights for apartments by tier. This is the main light of the middle one.", "아파트 유상옵션 조명 31종을 세 단계로 나눈 제안입니다. 이 천장등은 가운데 단계의 메인등입니다."],
      tiers: [
        ["Basic"],
        ["Luxury", "Ceiling light"],
        ["High-End UX"]
      ]
    },
  },


  "multi-lighting": {
    brief: "Auxiliary lights in new apartments rarely change. Each new one needs its own tooling, and the volumes are too small to pay it back. So I designed the structure first: one extrusion, cut to length.",
    points: [
      ["Shared body", "Cut at 230 mm it is a wall light; at 1,000 mm, a pendant."],
      ["Movable PCB and diffuser", "They slot in at the top, the bottom or both."],
      ["Layered end caps", "Thin layers finish the cut end of the extrusion."]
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
        "Concept 1",
        "June 2026. First direction: a multi-angle light on one extrusion, with the PCB and diffuser moved between positions.",
        "Midjourney · Sketch"
      ],
      [
        "Concept 2",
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
    brief: "Presence sensors usually look like security cameras: a dark box on the wall. This one holds its LiDAR, boards and USB-C port inside a smooth 102 mm pebble.",
    approach: "Front and rear covers meet on one parting line, and only the mount changes: a magnetic bracket on the wall, a weighted stand on the shelf.",
    points: [
      ["Tilted 30° on the wall", "The LiDAR looks down at the floor where people walk. Two magnets hold it, no tools needed."],
      ["Weighted stand", "An 84 g steel plate and a non-slip pad keep the tall body upright."],
      ["Ready for the mockup shop", "Walls are at least 2.6 mm. The logo became a 0.4 mm deboss after the shop's feedback."]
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
      ["White stone", "Wall type · matte paint with fine flecks", "radial-gradient(circle at 30% 30%,#f7f7f6 0%,#e9e9e8 70%,#dbdbda 100%)"],
      ["Beige stone", "Stand type · matte paint with fine flecks", "radial-gradient(circle at 30% 30%,#e2d9d0 0%,#cdc2b7 70%,#b9aea3 100%)"],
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
    brief: "A long table needs light along its whole length, but a lamp head in the middle gets between the people facing each other. Here the bar itself bends down and becomes the legs.",
    points: [
      ["No joint", "The bar turns into the leg with no visible joint."],
      ["Discs or a clamp", "Small discs on a bar table, a clamp on a desk."]
    ]
  },

  "cove-studies": {
    brief: "Residents rarely know how indirect light will feel until the ceiling is built — and by then it is too late to change the cove.",
    approach: "Model each room once, then render it under many lighting setups so cove depth, color temperature and fixtures can be chosen from images.",
    points: [
      ["Same room, many lights", "Cove only, cove with ceiling fixtures, day and night — compared side by side."],
      ["Warm vs neutral", "2700 K and 4000 K tested in the same scene to show how scale and mood change."],
      ["With the product", "Coves combined with the ceiling light to check balance and glare."]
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
      ["Ceiling light", "2-lamp"]
    ]
  }
};

// 한글 개요(kr), 큰 질문(q), 디자인 디렉션(dir), 실물·작업 사진(real)
// real.rows: [레이아웃, [[파일, 영문 제목, 한글 설명], ...]]
(() => {
  const X = {
    "ceiling-light": {
      kr: "아파트 유상옵션 조명 제안의 일부입니다. 메인등은 집에서 가장 눈에 띄는 조명입니다. 대부분은 천장에 붙은 평평한 흰 판입니다.",
      q: ["How can a ceiling light", "feel lighter than the ceiling?"],
      qkr: "천장보다 가벼워 보이는 천장등",
      dir: { label: "Design direction", t: "Ribbed clear rim", kr: "리브를 새긴 투명 테두리", img: "ceil-white.webp" }
    },
    "multi-lighting": {
      kr: "신축 아파트의 보조 조명은 잘 바뀌지 않습니다. 새 제품마다 금형이 필요하기 때문입니다. 아파트 물량으로는 금형비를 회수하기 어렵습니다. 그래서 길이만 달리 자르는 압출부터 설계했습니다.",
      q: ["One die.", "A whole family of light."],
      qkr: "금형 하나로 만드는 조명 제품군",
      dir: { label: "Design direction", t: "One profile, many rooms", kr: "같은 단면, 다른 방", img: "multi-white.webp" },
      real: {
        krk: "실물 크기 목업", chap: "Mockup & test",
        lead: "Printed and hung at full size to check proportion, glare and the up / down light split.",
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
      brief: "A mockup project for the product development team. The form stays a plain straight bar, lit on both faces: 21 W down to the table, 11 W up to the ceiling.",
      approach: "The character sits in the hardware: end caps, flange and wire adjuster share one satin plating with a horizontal hairline.",
      kr: "상품개발팀 자유 주제 목업입니다. 일자 몸체에서 위아래로 빛을 냅니다. 식탁 쪽은 21W, 천장 쪽은 11W입니다.",
      q: ["A straight line,", "lit both ways."],
      qkr: "식탁도 천장도 밝히는 펜던트",
      dir: { label: "Design direction", t: "Architectural line", kr: "건축적인 선", img: "ind-set.webp" },
      points: [
        ["Hung from the center", "Best proportion of the three layouts I compared. The LED driver also sits in the center flange."],
        ["Engraved mark", "The wordmark is cut into the end cap."]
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
        ["Concept", "Light up and down from one slim body.", "Nov 2025 · Rhino"],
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
        ["PCB", "Main 21 W / indirect 11 W", "", 2],
        ["Side cover", "PC", "", 2],
        ["End cap", "ABS · satin plating, engraved wordmark", "H70.4 × W54.6 × D30", 2],
        ["Body", "Aluminum extrusion", "L1050 × D55 × H70", 1],
        ["Diffuser", "Opal PC", "", 2]
      ],
      specs: [
        ["Size", "L1050 × D55 × H70 mm"],
        ["Material", "Aluminum, PC, ABS"],
        ["Power", "Main 21 W · indirect 11 W"],
        ["Color temp.", "Main 6500 K or 2700 K (two versions) · indirect 2700 K"],
        ["Mounting", "Ceiling, pendant"],
        ["Finish", "Satin plating, horizontal hairline"]
      ],
      real: {
        krk: "실물 크기 목업", chap: "Mockup & test",
        lead: "The full-size mockup, lit on the stand.",
        rows: [["pair", [["real-ind-warm.webp", "Lit", "쇼룸 스탠드에서 점등한 목업"], ["real-ind-end.webp", "End cap", "사틴 엔드캡과 와이어"]]]]
      }
    },
    "pebble-sensor": {
      kr: "재실 센서는 대개 검은 보안 카메라처럼 보입니다. 이 센서의 몸체는 폭 102mm 조약돌 모양입니다. 안에 LiDAR, 기판, USB-C 포트를 넣었습니다.",
      q: ["A sensor that looks", "like a pebble."],
      qkr: "조약돌처럼 생긴 센서",
      dir: { label: "Design direction", t: "Object, not device", kr: "기기보다 물건", img: "peb-white.webp" },
      // 실물 목업 (사진 2026.12.16 가공, 12.17 도장). 스탠드의 회사 로고와 뒤쪽 작업실은 지운 사진
      real: {
        chap: "Mockup", cls: "m4",
        lead: "Machined, then sprayed in two stone finishes.",
        rows: [
          [
            "lead",
            [
              ["real-peb-hand.webp", "Painted body, beige stone", "베이지 스톤으로 도장한 몸체"],
              ["real-peb-raw.webp", "Machined, before paint", "도장 전 가공 상태"],
              ["real-peb-chip.webp", "Paint sample on the parts", "부품 위에 올린 도장 샘플"],
              ["real-peb-painted.webp", "White and beige, front and rear covers", "화이트와 베이지, 앞뒤 커버"]
            ]
          ]
        ]
      }
    },
    "linear-desk": {
      kr: "긴 테이블에는 끝까지 고른 빛이 필요합니다. 가운데 램프 헤드는 마주 앉은 사람 사이를 가립니다. 그래서 헤드를 없애고 바를 꺾어 다리로 썼습니다.",
      q: ["Reduce the lamp", "to a single line."],
      qkr: "헤드 없는 테이블 조명",
      dir: { label: "Design direction", t: "One stroke", kr: "한 획으로 이어지는 바와 다리", img: "linear-09.webp" },
      real: {
        krk: "작업실에서 직접 조립", chap: "Hands on", studio: true,
        lead: "I printed the parts, cut the aluminum, wired the LEDs and put it together.",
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

  // 천장등 500 목업 설계 (진행 중). 출처: 목업 제안 발표 자료, 설계 기록 v44~v78h, Rhino v78h 모델 단면
  X["ceiling-light"].mock = {
    head: ["Height over size.", "The mockup is 500 × 50."],
    intro: ["The first plan was 650 × 45. I raised the height to 50 and set the mockup at 500. The product itself will be 650.",
            "처음 안은 650 × 45였습니다. 높이를 50으로 올리고 목업은 500으로 설계했습니다. 실제 제품은 650으로 만듭니다."],
    render: "ceil500-render.webp",
    // [이미지, 영문 캡션, 한글 캡션]
    figs: [
      ["ceil500-proportion.svg", "At 1 : 14 it looks like a flat panel. At 1 : 10 the rounded rim has room to show.", "1 : 14는 납작한 판처럼 보입니다. 1 : 10이면 둥근 테두리가 드러납니다."],
      ["ceil500-light.svg", "At 46 mm the support lip left a dark band at the rim. At 50 mm its brightness goes from 10 % to 57 % (2D calculation).", "높이 46에서는 받침 턱 그림자가 띠로 남았습니다. 50에서는 밝기가 10 %에서 평균 57 %로 오릅니다. 2D 단면으로 계산한 값입니다."]
    ],
    section: {
      img: "ceil500-section.svg",
      cap: ["The inside comes from a proven 520 mm fixture. The skin, the front diffuser and the height are new.", "내부는 검증된 520mm 조명의 부품입니다. 투명 외피, 앞 확산판, 높이는 새로 설계했습니다."],
      parts: ["Clear skin, outer serration", "Decorative band", "Front diffuser 2.0t, one piece", "Light-guide stack", "LED bar", "Indirect LED PCB, 15 wide", "Body", "Stack clamp"]
    },
    serration: ["ceil500-serration.svg", "23 ribs at a 2.5 mm pitch, drawn with arcs and lines only. No undercut, so the skin leaves the mold.", "원호와 직선만으로 그린 리브 23줄입니다. 간격은 2.5mm입니다. 언더컷이 없어 금형에서 그대로 빠집니다."],
    // 버전 기록은 접힌 줄로 보여 준다: [날짜, 버전, 영문, 한글]
    log: {
      t: "40 versions in 13 days",
      rows: [
        ["11.18", "v44–46", "Proven 520 structure resized to 500 □", "검증된 520 구조를 500□로 옮김"],
        ["11.18", "v47–53", "Round section on that structure; top ring fixing", "그 구조 위에 둥근 단면, 상부 링 체결 검토"],
        ["11.19", "v54–61", "Surfaces cleaned, every part a closed solid · first final", "면 정리, 모든 부품 닫힌 솔리드 · 1차 최종"],
        ["11.19", "v63–66", "Diffuser liner tests; files for a 1/4 corner light mockup", "확산 라이너 비교, 1/4 코너 빛 확인 목업 파일"],
        ["11.20", "v67–69", "Rebuilt from my own section sketch; corner hooks", "직접 그린 단면으로 다시 설계, 코너 후크"],
        ["11.23", "v70–73", "Thinner rim, depth 14.5 → 11.6 · second final", "테두리 얇게, 깊이 14.5 → 11.6 · 2차 최종"],
        ["11.24", "v74–75", "Frameless, one-piece front diffuser; height 46 → 50 · third final", "프레임리스, 앞 확산판 한 장, 높이 46 → 50 · 3차 최종"],
        ["11.25", "v76–77", "Diffuser step and R3 clear lip from my sketch · fourth final, presented", "직접 그린 단면으로 확산판 단차와 R3 투명 턱 · 4차 최종, 발표"],
        ["11.26", "v78–78e", "Outer serration, rebuilt as arcs and lines · fifth final", "바깥 세리에이션, 원호와 직선으로 다시 그림 · 5차 최종"],
        ["11.30", "v78f–78h", "Tight spots in assembly: hooks, 0.15 corner gap, window 33", "조립이 뻑뻑한 곳 정리: 후크, 모서리 틈 0.15, 창 폭 33"]
      ]
    }
  };
  // 문제 → 조형 → 구조 → 실물 → 색·재료 → 확대컷 → 설치 장면 순서.
  // 섹션 순서. 사양(specs)과 과정(process)은 여기 없이 맨 아래 접힌 줄로 나온다
  const ORDER = {
    "ceiling-light": ["story", "line", "dir", "points", "mock", "dwg", "cmf", "close", "gal"],
    "pebble-sensor": ["story", "dir", "points", "dwg", "asm", "real", "cmf", "close", "gal"],
    "multi-lighting": ["story", "points", "asm", "dwg", "real", "cmf", "close", "gal"],
    "industrial-pendant": ["story", "dir", "points", "dwg", "asm", "real", "cmf", "close", "gal"],
    "linear-desk": ["story", "points", "real", "close", "gal"]
  };
  for (const k in ORDER) X[k].order = ORDER[k];
  for (const k in X) window.DETAILS[k] = Object.assign(window.DETAILS[k] || {}, X[k]);
})();
