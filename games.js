/*
 * Teome 게임 목록
 * ──────────────────────────────────────────────
 * 게임을 추가/수정하려면 아래 배열만 고치면 됩니다.
 *
 *  title     : 게임 이름
 *  tagline   : 한 줄 소개
 *  genre     : 장르
 *  year      : 출시(예정) 연도
 *  status    : "released" | "development" | "upcoming"
 *  platforms : ["PC", "Mobile", ...]
 *  cover     : 커버 이미지 경로 (예: "assets/games/mygame.jpg"), 없으면 비워두기
 *  coverMobile : (선택) 모바일 카드용 세로 커버 (2:3)
 *  focus     : (선택) 커버를 자를 때 기준 위치 (예: "50% 60%")
 *  url       : 커버(배너)·제목 클릭 시 이동할 주소, 없으면 비워두기
 *              (http로 시작하면 새 탭, "orbitparty/" 같은 사이트 내부 경로는 같은 탭)
 */
window.TEOME_GAMES = [
  {
    title: "Orbit Party",
    tagline: "행성을 키워라, 그리고 던져라! — 최대 8인 파티 서바이벌",
    genre: "Party Brawler",
    year: "TBA",
    status: "development",
    platforms: ["PC"],
    cover: "assets/home/orbit-card.webp",
    coverMobile: "assets/home/orbit-card-mobile.webp",
    url: "orbitparty/"
  },
  {
    title: "illova",
    tagline: "네 명의 어린 왕들과 만들어 나가는 은하 이야기",
    genre: "TBA",
    year: "2026",
    status: "development",
    platforms: ["PC"],
    cover: "assets/games/illova.webp",
    focus: "36% 50%",
    url: "https://illova.app"
  },
  {
    title: "Project 02",
    tagline: "다음 이야기를 준비하고 있습니다.",
    genre: "TBA",
    year: "TBA",
    status: "upcoming",
    platforms: [],
    cover: ""
  }
];

// 상단 소셜 아이콘
window.TEOME_HERO_SOCIALS = [
  { icon: "youtube",   label: "YouTube",   url: "https://www.youtube.com/@TEOMEStudio" },
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/teomestudio/" },
  { icon: "threads",   label: "Threads",   url: "https://www.threads.com/@teomestudio?hl=ko" },
  { icon: "tiktok",    label: "TikTok",    url: "https://www.tiktok.com/@teomestudio" }
];

// 하단 소셜 아이콘 — url 이 비어 있으면 표시되지 않습니다.
window.TEOME_SOCIALS = [
  { icon: "youtube",   label: "YouTube",   url: "" },
  { icon: "x",         label: "X",         url: "" },
  { icon: "instagram", label: "Instagram", url: "" },
  { icon: "discord",   label: "Discord",   url: "" },
  { icon: "mail",      label: "이메일",    url: "mailto:contact@teomestudio.com" }
];
