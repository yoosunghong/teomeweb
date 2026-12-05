/*
 * ORBIT PARTY (오르빗파티) 페이지 콘텐츠
 * ──────────────────────────────────────────────
 * 문구·모드·캐릭터·물질 데이터는 이 파일만 고치면 됩니다.
 * 이미지 경로는 이 페이지(/orbitparty/) 기준 상대 경로입니다.
 * 출시일·가격·스토어 링크는 확정 전까지 넣지 않습니다.
 */
window.ORBIT_PARTY = {
  // ── 위시리스트(출시 알림) 이메일 등록 ─────────────
  // 이메일은 구글 시트에 저장됩니다(Google Apps Script 웹 앱).
  //  - endpoint: 웹 앱 URL (https://script.google.com/macros/s/…/exec)
  //    설치 방법과 스크립트 코드는 저장소의 scripts/orbitparty-wishlist.gs 참고
  //  - 비워 두면 방문자의 메일 앱이 열려 fallbackEmail 로 등록 메일을 보냅니다.
  // TODO: 개인정보 수집·이용 안내 문구(보유 기간 등) 최종 확인
  wishlist: {
    endpoint: "https://script.google.com/macros/s/AKfycbyk4G2gb1xJ7JPIclnlUedlMJnI5O3tFYPU-vZrQoqCe4KPEGyOzQHlfVHJKZHEaSdG0A/exec",
    fallbackEmail: "contact@teomestudio.com",
    privacy: {
      items: "이메일 주소",
      purpose: "ORBIT PARTY 출시·테스트 소식 안내",
      retention: "출시 안내 발송 후 또는 동의 철회 시 지체 없이 파기",
      storage: "Google 스프레드시트 (Google LLC, 해외 서버에 저장)"
    }
  },

  features: [
    {
      key: "grow", no: "01", en: "Grow", title: "성장",
      text: "우주 물질을 모을수록 머리 위 행성이 커지고 강해집니다. 대신 무거워져서 이동도, 투척도 느려집니다.",
      image: "grown-planet",
      alt: "몸보다 몇 배 큰 행성을 머리 위에 든 바닐과 파워 업·파편화 특성 표시",
      caption: "몸보다 몇 배 큰 행성, 조합할수록 강해진다"
    },
    {
      key: "mix", no: "02", en: "Combine", title: "조합",
      text: "물질 5종의 비율에 따라 행성의 외형과 특성이 바뀝니다. 게이지가 차면 그 물질의 특성 중 하나를 무작위로 얻고, 같은 특성은 중첩됩니다.",
      image: "matter-pickup",
      alt: "우주 물질을 모아 행성에 새로운 특성이 붙는 순간의 플레이 화면",
      caption: "우주 물질을 모으면 행성이 자라고, 새로운 특성이 붙는다"
    },
    {
      key: "blast", no: "03", en: "Blast", title: "파괴",
      text: "거대한 행성을 던져 폭발과 넉백으로 상대를 날려 버리세요. 공중에서 행성끼리 부딪히면 더 큰 합동 폭발이 일어납니다.",
      image: "impact",
      alt: "행성 폭발에 맞아 피해 숫자와 함께 날아가는 캐릭터",
      caption: "직격! 폭발과 함께 경기장 밖으로"
    },
    {
      key: "mind", no: "04", en: "Mind Game", title: "심리전",
      text: "더 키울지, 지금 던질지. 행성을 든 채 맞으면 성장의 절반과 특성 절반을 잃습니다.",
      image: "planet-throw",
      alt: "멀리서 날아오는 상대의 거대한 행성과 화면 중앙의 조준점",
      caption: "저 멀리서 날아오는 거대한 행성. 피할까, 맞받아칠까?"
    }
  ],

  flow: [
    { icon: "collect", title: "수집", text: "경기장에 흩어진 우주 물질을 모아요" },
    { icon: "grow", title: "성장", text: "머리 위 행성이 커지고 특성이 붙어요" },
    { icon: "throw", title: "투척", text: "우클릭으로 조준, 좌클릭으로 던져요" },
    { icon: "survive", title: "생존", text: "폭발을 피해 끝까지 경기장에 남아요" }
  ],

  matters: [
    {
      id: "rock", name: "암석", en: "Rock", color: "#9E8066",
      traits: [
        { name: "크기 업!", text: "크기·질량·폭발 범위·피해 소폭 증가" },
        { name: "파편화!", text: "폭발 시 파편 4개" },
        { name: "위성 소환!", text: "공격 1회 방어, 투척 시 먼저 날아가 폭발" }
      ]
    },
    {
      id: "fire", name: "화염석", en: "Firestone", color: "#FF611A",
      traits: [
        { name: "불타라!", text: "지속 화상 피해" },
        { name: "범위 업!", text: "폭발 범위 증가" },
        { name: "파워 업!", text: "피해량 증가" }
      ]
    },
    {
      id: "ice", name: "얼음 결정", en: "Ice Crystal", color: "#8CE0FF",
      traits: [
        { name: "얼음!", text: "넉백 후 기절 +1초" },
        { name: "빙상!", text: "폭발 위치에 슬로우 장판" },
        { name: "추워!", text: "행성 주변 슬로우 영역" }
      ]
    },
    {
      id: "gas", name: "가스", en: "Gas", color: "#8CFF9E",
      traits: [
        { name: "속도 업!", text: "행성 든 상태 이동속도 증가" },
        { name: "빠르게!", text: "투척 속도 증가" },
        { name: "폭발!", text: "넉백량 증가" }
      ]
    },
    {
      id: "metal", name: "금속", en: "Metal", color: "#CCD6E6",
      traits: [
        { name: "단단하게!", text: "행성 내구력 증가" },
        { name: "자석!", text: "물질 흡수 범위 증가" },
        { name: "철갑!", text: "든 행성이 투척 행성을 1회 더 버팀" }
      ]
    }
  ],

  // image 가 비어 있으면 자리표시가 나옵니다. 캐릭터 이미지를 받으면 경로만 넣으세요.
  characters: [
    { name: "바닐", en: "Vanil", desc: "무심하고 서툴지만 따뜻한 왕", accent: "#FFD98A", image: "../assets/games/orbitparty/vanil-portrait.webp", alt: "바닐 초상화" },
    { name: "소다", en: "Soda", desc: "밝고 직설적인 왕", accent: "#7FDCF0", image: "", alt: "" },
    { name: "베리", en: "Berry", desc: "까칠하고 승부욕이 강한 왕", accent: "#FF8FAB", image: "", alt: "" },
    { name: "초", en: "Cho", desc: "능청스럽지만 침착한 왕", accent: "#C89B76", image: "", alt: "" }
  ],

  modes: [
    { icon: "ffa", name: "개인전", en: "FREE FOR ALL", text: "모두가 적. 최후의 1인이 승리합니다." },
    { icon: "team", name: "팀전", en: "TEAM BATTLE", text: "레드 vs 블루. 상대 팀을 모두 탈락시키면 승리." },
    { icon: "duel", name: "결투", en: "DUEL", text: "1대1 행성 대결." },
    { icon: "respawn", name: "데스매치", en: "DEATHMATCH", text: "탈락해도 부활. 제한 시간 동안 처치 수로 순위를 가립니다." },
    { icon: "bot", name: "연습", en: "TRAINING", text: "시간 제한 없이 AI 봇과 행성 조합을 시험합니다." }
  ],

  rules: [
    { name: "행성 난투", en: "PLANET CHAOS", text: "넉백 1.8배, 행성 성장 2배" },
    { name: "거대 행성", en: "GIANT PLANET", text: "모두가 거대한 행성을 들고 시작" },
    { name: "좁아지는 경기장", en: "SHRINKING ARENA", text: "바깥 타일부터 무너져 점점 좁아짐" },
    { name: "레이저 생존전", en: "LASER SURVIVAL", text: "가장자리 레이저 벽에 장외 대신 튕겨 나옴" }
  ],

  extraMode: {
    icon: "volley", name: "행성 배구", en: "PLANET VOLLEYBALL",
    text: "행성 하나로 겨루는 팀 배구. 점프해서 닿으면 스매시, 7점을 먼저 따면 승리합니다."
  },

  arenas: [
    { theme: "little", name: "리틀 오빗", en: "The Little Orbit", text: "언덕과 수정 기둥이 있는 표준 원형 경기장" },
    { theme: "garden", image: "planet-brawl", name: "소행성 정원", en: "Asteroid Garden", text: "소행성과 수정이 빽빽한 넓은 경기장. 엄폐 후 기습.", note: "영상·스크린샷 속 무대" },
    { theme: "frozen", name: "얼어붙은 달", en: "Frozen Moon", text: "미끄러운 얼음 바닥, 넉백에 한참 미끄러짐" },
    { theme: "volcanic", name: "화산 별", en: "Volcanic Star", text: "주기적으로 용암이 분출하는 좁은 경기장" },
    { theme: "broken", name: "부서진 은하", en: "Broken Galaxy", text: "여러 조각으로 갈라진 플랫폼, 틈은 점프·대시로" },
    { theme: "blackhole", name: "블랙홀", en: "Black Hole", text: "중앙 블랙홀이 모든 것을 끌어당김" }
  ],

  gallery: [
    { image: "matter-pickup", alt: "소행성 정원에서 우주 물질을 모아 행성에 '추워' 특성이 붙는 장면", caption: "우주 물질을 모으면 행성이 자라고, 새로운 특성이 붙는다" },
    { image: "grown-planet", alt: "성장한 행성을 머리 위에 들고 소행성 정원을 달리는 바닐", caption: "몸보다 몇 배 큰 행성, 조합할수록 강해진다" },
    { image: "planet-throw", alt: "상대가 던진 거대한 행성이 바닐 쪽으로 날아오는 장면", caption: "저 멀리서 날아오는 거대한 행성. 피할까, 맞받아칠까?" },
    { image: "impact", alt: "폭발에 맞아 피해 숫자 16과 함께 공중으로 날아가는 캐릭터", caption: "직격! 폭발과 함께 경기장 밖으로" },
    { image: "planet-brawl", alt: "여러 플레이어가 각자 행성을 들고 소행성 정원에서 난투하는 전경", caption: "최대 8명이 각자의 행성을 들고 벌이는 난투" }
  ],

  controls: [
    { keys: ["W", "A", "S", "D"], label: "이동" },
    { keys: ["마우스"], label: "카메라" },
    { keys: ["우클릭"], label: "조준" },
    { keys: ["좌클릭"], label: "투척" },
    { keys: ["Space"], label: "점프" },
    { keys: ["Shift"], label: "회피 대시" },
    { keys: ["G"], label: "감정 표현" }
  ]
};
