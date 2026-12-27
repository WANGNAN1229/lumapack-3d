export type Lang = "en" | "ko";

export const COPY = {
  en: {
    nav: {
      work: "Work",
      detailPages: "Detail Pages",
      process: "Process",
      inquire: "Inquire",
      cta: "Request Test Render",
    },
    hero: {
      eyebrow: "3D Packaging Visualization & Detail Pages · EN / KR",
      title: "Product visuals and detail pages, crafted in 3D.",
      body: "Send a flat label file. We model your bottle, jar, or can to exact millimeters and deliver ray-traced studio stills, pure-white packshots, 360° turnarounds, and full product detail pages for Shopify, Amazon A+, Coupang, and Naver SmartStore.",
      ctaPrimary: "Book a Free Test Shot",
      ctaSecondary: "View Selected Work",
      facts: [
        { label: "Turnaround", value: "48 Hours" },
        { label: "Early Access", value: "Free Beta" },
        { label: "Formats", value: "4K · GIF · GLB" },
      ],
    },
    stage: {
      hint: "Live 3D Object · Drag to rotate",
      loading: "Loading model…",
      error: "Could not load 3D object.",
      backdrops: { gallery: "Stone", white: "White", charcoal: "Dark" },
      pause: "Pause",
      spin: "Spin",
      models: [
        { id: "serum", index: "01", label: "Aura Botanicals", spec: "30mL Frosted Glass" },
        { id: "supplement", index: "02", label: "Kinetic Labs", spec: "60-Cap Matte Jar" },
        { id: "can", index: "03", label: "Solis Tonic", spec: "330mL Sleek Can" },
      ],
    },
    work: {
      eyebrow: "Selected Work",
      title: "From a single flat label.",
      body: "Every still, white-background packshot, macro frame, and 360° turntable below is ray-traced directly from 2D packaging art — no physical sample shipping required.",
      tabs: { hero: "Editorial", white: "White", detail: "Macro", video: "360°" },
      cases: [
        {
          id: "aura",
          index: "01",
          brand: "Aura Botanicals",
          format: "30mL Frosted Glass Dropper",
          note: "Refractive frosted glass, golden serum fill, fluted brass collar, cotton paper label.",
        },
        {
          id: "kinetic",
          index: "02",
          brand: "Kinetic Labs",
          format: "60-Cap Matte HDPE Bottle",
          note: "Micro-grain dark polymer, knurled titanium screw cap, matte clinical wrap.",
        },
        {
          id: "solis",
          index: "03",
          brand: "Solis Sparkling",
          format: "330mL Sleek Aluminum Can",
          note: "Brushed double-seam lid, sculpted pull tab, chilled condensation droplets.",
        },
      ],
    },
    detailPages: {
      eyebrow: "Detail Pages · 상세페이지",
      title: "Beyond standalone renders: full product detail pages.",
      body1:
        "Most e-commerce conversions happen inside the scroll. We pair our 3D stills and 360° GIFs with structured typography and deliver upload-ready vertical slices tailored to your channel.",
      body2:
        "Available in both English (Amazon A+ / Shopify PDP) and native Korean (Coupang, Naver SmartStore, and Wadiz 860px 상세페이지).",
      cta: "Ask for a sample hero section →",
      rows: [
        {
          num: "01",
          title: "Opening 3D Hero",
          sub: "Main visual hook",
          desc: "Ray-traced product hero, calm typographic hierarchy, and primary value proposition.",
        },
        {
          num: "02",
          title: "Material & Texture Macro",
          sub: "Tactile close-up",
          desc: "Close-up glass refraction, brushed metal caps, or condensation detail that reads unmistakably tactile on mobile.",
        },
        {
          num: "03",
          title: "360° Motion Strip",
          sub: "Looping turntable GIF",
          desc: "Lightweight looping GIF embedded directly in the page so shoppers inspect every side of the bottle or can.",
        },
        {
          num: "04",
          title: "Formula & Spec Architecture",
          sub: "Ingredients & comparison",
          desc: "Clear ingredient breakdown, dosage/volume specs, and routine steps formatted for fast mobile reading.",
        },
        {
          num: "05",
          title: "Channel-Ready Delivery",
          sub: "Upload-ready slices",
          desc: "860px sliced PNG/JPGs for Coupang, SmartStore & Wadiz, plus 970px/1464px Amazon A+ and Shopify web assets.",
        },
      ],
    },
    process: {
      eyebrow: "How We Work",
      title: "Three quiet steps.",
      steps: [
        {
          num: "01",
          title: "Share your label",
          desc: "Send your flat PNG, PDF, or AI artwork along with container dimensions or a quick reference photo.",
        },
        {
          num: "02",
          title: "Review lighting & angle",
          desc: "We send a lighting proof and interactive 3D preview within 24 hours so you can dial in finish and framing.",
        },
        {
          num: "03",
          title: "Receive final assets",
          desc: "Download 4K stills, white packshots, 360° MP4/GIFs, .GLB files, or sliced detail pages ready to publish.",
        },
      ],
      betaEyebrow: "Current Availability · Free Beta",
      betaTitle: "5 complimentary founding spots open.",
      betaP1Lead: "While we expand our 2026 packaging portfolio, we are producing ",
      betaP1Strong: "complimentary test renders ($0, full commercial rights)",
      betaP1Tail:
        " for 5 skincare, supplement, or beverage brands — either 1 editorial hero + white packshot, or a 3D detail-page hero module (English or Korean).",
      betaP2:
        "No subscription, no credit card, and no obligation. If you like the result and want your full catalog or complete detail page built, we quote simply per SKU.",
    },
    inquire: {
      eyebrow: "Inquire",
      title: "Start with a free test render.",
      body1:
        "Tell us about your bottle, jar, or can — or drop a link to your current store page. English and Korean inquiries are both welcome.",
      body2:
        "We reply within one business day with your test-render schedule.",
    },
    form: {
      name: "Name *",
      namePh: "Your name",
      email: "Email *",
      emailPh: "name@brand.com",
      brand: "Brand *",
      brandPh: "Brand name",
      storeUrl: "Store / Product URL",
      storeUrlPh: "Shopify, Amazon, SmartStore, or Coupang link",
      category: "Container Type",
      categories: [
        "Skincare / Dropper Bottle",
        "Supplement / Nootropic Jar",
        "Beverage Aluminum Can",
        "Cosmetic Tube / Pump Bottle",
        "Rigid Box / Pouch",
        "Other Packaging",
      ],
      need: "What You Need",
      needs: [
        "Free Beta Sample — 1 Hero + White Packshot ($0)",
        "Free Beta — 3D Visuals + Detail Page Hero ($0)",
        "Full 3D Product Detail Page (Amazon A+ / Shopify / 상세페이지)",
        "Multi-SKU Catalog / Custom CAD",
      ],
      skuCount: "SKU Count",
      labelLink: "Label File Link (Optional)",
      labelLinkPh: "Google Drive, Dropbox, or Figma link",
      notes: "Project Notes",
      notesPh:
        "Container dimensions, material finish, or detail-page channel (Amazon A+, Shopify, Coupang/SmartStore)...",
      submit: "Send Inquiry",
      submitting: "Sending…",
      footnote: "Free early-access test render available · Reply within 24h",
      doneEyebrow: "Inquiry Received",
      doneTitle: (name: string) => `Thank you, ${name}.`,
      doneBody: (brand: string, email: string) =>
        `We received your notes for ${brand} and will reply to ${email} within one business day with a test-render timeline.`,
      doneAgain: "Send another inquiry",
    },
    footer: {
      desc: "3D Packaging Visualization · Amazon A+ · Shopify · 상세페이지",
    },
  },
  ko: {
    nav: {
      work: "작업물",
      detailPages: "상세페이지",
      process: "진행 방식",
      inquire: "문의하기",
      cta: "무료 시안 요청",
    },
    hero: {
      eyebrow: "3D 제품 비주얼 & 상세페이지 스튜디오 · KR / EN",
      title: "제품 사진과 상세페이지, 3D로 더 선명하게.",
      body: "평면 라벨 파일만 보내주세요. 유리병·영양제 용기·음료 캔을 밀리미터 단위로 정밀 모델링해 4K 스튜디오 컷, 화이트 누끼 컷, 360° 회전 GIF, 그리고 쿠팡·네이버 스마트스토어·와디즈(860px)와 아마존 A+용 상세페이지까지 48시간 안에 완성해 드립니다.",
      ctaPrimary: "무료 테스트 시안 신청",
      ctaSecondary: "작업물 보기",
      facts: [
        { label: "제작 기간", value: "48시간" },
        { label: "오픈 베타", value: "무료 시안" },
        { label: "납품 포맷", value: "4K · GIF · GLB" },
      ],
    },
    stage: {
      hint: "실시간 3D 오브젝트 · 드래그하여 회전",
      loading: "3D 모델 불러오는 중…",
      error: "3D 오브젝트를 불러오지 못했습니다.",
      backdrops: { gallery: "스톤", white: "화이트", charcoal: "다크" },
      pause: "정지",
      spin: "회전",
      models: [
        { id: "serum", index: "01", label: "Aura Botanicals", spec: "30mL 프로스트 유리 스포이드" },
        { id: "supplement", index: "02", label: "Kinetic Labs", spec: "60정 무광 영양제 보틀" },
        { id: "can", index: "03", label: "Solis Tonic", spec: "330mL 슬릭 알루미늄 캔" },
      ],
    },
    work: {
      eyebrow: "선별 작업물",
      title: "평면 라벨 한 장으로 완성한 3D 비주얼.",
      body: "아래의 스튜디오 연출 컷, 화이트 배경 컷, 클로즈업 매크로, 360° 회전 영상 모두 실물 샘플 배송 없이 2D 라벨 파일만으로 레이트레이싱 렌더링한 결과물입니다.",
      tabs: { hero: "연출 컷", white: "화이트", detail: "클로즈업", video: "360°" },
      cases: [
        {
          id: "aura",
          index: "01",
          brand: "Aura Botanicals",
          format: "30mL 프로스트 유리 스포이드",
          note: "반투명 유리 굴절, 골드 세럼 수면 표현, 플루티드 골드 칼라, 코튼 페이퍼 라벨 질감.",
        },
        {
          id: "kinetic",
          index: "02",
          brand: "Kinetic Labs",
          format: "60정 무광 HDPE 영양제 보틀",
          note: "미세 입자 무광 블랙 바디, 널링 가공 브러시드 티타늄 캡, 클리니컬 그리드 라벨.",
        },
        {
          id: "solis",
          index: "03",
          brand: "Solis Sparkling",
          format: "330mL 슬릭 알루미늄 캔",
          note: "더블 심(Double-Seam) 알루미늄 상단 림, 풀탭 디테일, 차가운 표면 결로 물방울 표현.",
        },
      ],
    },
    detailPages: {
      eyebrow: "상세페이지 제작 · Detail Pages",
      title: "단독 3D 컷을 넘어, 전환되는 상세페이지까지.",
      body1:
        "온라인 구매 결정은 스크롤 안에서 일어납니다. 스튜디오급 3D 렌더링과 시선을 잡는 360° 회전 GIF, 깔끔한 타이포그래피를 결합해 바로 업로드할 수 있는 상세페이지로 납품합니다.",
      body2:
        "쿠팡 · 네이버 스마트스토어 · 와디즈 규격(가로 860px)에 맞춘 한국어 상세페이지와 글로벌 쇼피파이·아마존 A+ 영문 버전까지 함께 제작할 수 있습니다.",
      cta: "상세페이지 히어로 시안 무료 문의 →",
      rows: [
        {
          num: "01",
          title: "메인 히어로 섹션",
          sub: "Opening 3D Hero",
          desc: "스크롤을 멈추게 하는 고해상도 3D 메인 컷과 핵심 셀링 포인트를 간결하게 배치합니다.",
        },
        {
          num: "02",
          title: "소재·제형 클로즈업",
          sub: "Material & Texture Macro",
          desc: "유리 굴절, 브러시드 금속 캡, 탄산 결로 등 모바일 화면에서도 촉감이 전해지는 매크로 컷을 구성합니다.",
        },
        {
          num: "03",
          title: "360° 회전 GIF 섹션",
          sub: "360° Motion Strip",
          desc: "상세페이지 중간에 바로 삽입 가능한 저용량 고화질 회전 움짤로 제품 전면을 직관적으로 보여줍니다.",
        },
        {
          num: "04",
          title: "성분·스펙·비교표",
          sub: "Formula & Spec",
          desc: "핵심 원료, 함량, 사용 루틴, 비교 정보를 모바일 가독성에 맞춰 정돈된 레이아웃으로 정리합니다.",
        },
        {
          num: "05",
          title: "플랫폼 규격 맞춤 납품",
          sub: "Upload-Ready Delivery",
          desc: "쿠팡·스마트스토어·와디즈용 860px 분할 PNG/JPG 슬라이스와 아마존 A+·쇼피파이 규격 파일을 모두 제공합니다.",
        },
      ],
    },
    process: {
      eyebrow: "진행 방식",
      title: "샘플 배송 없이, 세 단계로 완성됩니다.",
      steps: [
        {
          num: "01",
          title: "라벨 파일 공유",
          desc: "평면 라벨 파일(PNG, PDF, AI)과 용기 치수 또는 기존 제품 사진·링크를 보내주세요.",
        },
        {
          num: "02",
          title: "조명·구도 시안 확인",
          desc: "24시간 내에 3D 조명 시안과 회전 미리보기를 전달드려 재질감과 구도를 조율합니다.",
        },
        {
          num: "03",
          title: "최종 원본·상세페이지 납품",
          desc: "4K 연출 컷, 화이트 누끼 컷, 360° MP4/GIF, 웹 3D(.GLB) 또는 860px 상세페이지 슬라이스를 전달합니다.",
        },
      ],
      betaEyebrow: "오픈 베타 안내 · 무료 시안",
      betaTitle: "초기 5개 브랜드 한정, 무료 테스트 시안을 제작해 드립니다.",
      betaP1Lead: "2026년 포트폴리오 확장 기간 동안 스킨케어·건기식·음료 브랜드 5곳에 한해 ",
      betaP1Strong: "상업적 사용이 가능한 테스트 시안(0원)",
      betaP1Tail:
        "을 무료로 제작해 드립니다. 3D 메인 연출 컷 + 화이트 컷 조합, 또는 상세페이지 메인 히어로 섹션 시안 중 선택하실 수 있습니다.",
      betaP2:
        "결제 정보나 사전 약정은 일절 필요 없습니다. 결과물을 직접 보신 뒤 전체 SKU 렌더링이나 풀 상세페이지 제작이 필요하실 때만 합리적으로 견적을 안내해 드립니다.",
    },
    inquire: {
      eyebrow: "문의하기",
      title: "무료 테스트 시안으로 먼저 확인해 보세요.",
      body1:
        "제품 용기 형태와 라벨 파일, 또는 현재 판매 중인 스마트스토어·쿠팡·쇼피파이 링크만 남겨주시면 됩니다.",
      body2:
        "영업일 기준 24시간 내에 확인 후 무료 시안 제작 일정을 안내해 드립니다.",
    },
    form: {
      name: "담당자 성함 *",
      namePh: "성함을 입력해 주세요",
      email: "이메일 *",
      emailPh: "name@brand.co.kr",
      brand: "브랜드명 *",
      brandPh: "브랜드 또는 제품명",
      storeUrl: "판매 페이지 / 스토어 링크",
      storeUrlPh: "스마트스토어, 쿠팡, 와디즈, 쇼피파이 등",
      category: "용기 형태",
      categories: [
        "스킨케어 / 유리 스포이드 병",
        "영양제 / 건기식 보틀·자(Jar)",
        "음료 알루미늄 캔",
        "화장품 튜브 / 펌프 용기",
        "단상자 / 파우치 패키지",
        "기타 패키징",
      ],
      need: "희망 작업 범위",
      needs: [
        "무료 베타 시안 — 3D 메인 컷 + 화이트 컷 (0원)",
        "무료 베타 시안 — 3D 컷 + 상세페이지 히어로 섹션 (0원)",
        "3D 상세페이지 전체 제작 (쿠팡·스마트스토어·와디즈 860px)",
        "다품종(SKU) 전체 렌더링 / 커스텀 3D 모델링",
      ],
      skuCount: "제품(SKU) 수량",
      labelLink: "라벨 파일 링크 (선택)",
      labelLinkPh: "구글 드라이브, 노션, 피그마 등 공유 링크",
      notes: "요청 사항",
      notesPh:
        "용기 사이즈, 희망 분위기(화이트/스톤/다크), 상세페이지 입점 채널(쿠팡·스마트스토어·아마존 등)을 자유롭게 적어주세요.",
      submit: "무료 시안 문의 보내기",
      submitting: "전송 중…",
      footnote: "초기 베타 무료 시안 가능 · 24시간 내 회신",
      doneEyebrow: "문의 접수 완료",
      doneTitle: (name: string) => `${name}님, 문의가 정상 접수되었습니다.`,
      doneBody: (brand: string, email: string) =>
        `${brand} 제품 내용을 확인한 뒤 영업일 기준 24시간 내에 ${email} 주소로 테스트 시안 일정을 안내해 드리겠습니다.`,
      doneAgain: "다른 제품 추가로 문의하기",
    },
    footer: {
      desc: "3D 제품 비주얼 · 쿠팡/스마트스토어 상세페이지 · Amazon A+ · Shopify",
    },
  },
} as const;
