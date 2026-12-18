/**
 * ORBIT PARTY 페이지 콘텐츠
 * 공용 이미지 경로는 이 페이지(/orbitparty/) 기준 상대 경로입니다.
 * 출시일·가격·스토어 링크는 확정 전까지 넣지 않습니다.
 */
window.ORBIT_PARTY = (() => {
  const copy = (ko, en) => ({ ko, en });
  const captions = {
    grow: copy("몸보다 몇 배 큰 행성, 조합할수록 강해진다", "Grow a planet several times your size and power it up with the right mix."),
    mix: copy("우주 물질을 모으면 행성이 자라고, 새로운 특성이 붙는다", "Collect cosmic matter to grow your planet and gain new traits."),
    blast: copy("직격! 폭발과 함께 경기장 밖으로", "Direct hit! The blast sends your rival flying out of the arena."),
    mind: copy("저 멀리서 날아오는 거대한 행성. 피할까, 맞받아칠까?", "A giant planet is headed your way. Dodge or throw one back?")
  };

  return {
    // 설치 방법과 스크립트 코드는 scripts/orbitparty-wishlist.gs 참고.
    // endpoint를 비우면 방문자의 메일 앱에서 fallbackEmail로 등록할 수 있습니다.
    wishlist: {
      endpoint: "https://script.google.com/macros/s/AKfycbyk4G2gb1xJ7JPIclnlUedlMJnI5O3tFYPU-vZrQoqCe4KPEGyOzQHlfVHJKZHEaSdG0A/exec",
      fallbackEmail: "contact@teomestudio.com",
      privacy: {
        items: copy("이메일 주소", "Email address"),
        purpose: copy("ORBIT PARTY 출시·테스트 소식 안내", "To send ORBIT PARTY launch and playtest updates"),
        retention: copy("출시 안내 발송 후 또는 동의 철회 시 지체 없이 파기", "Deleted promptly after we send the launch announcement or when you withdraw consent"),
        storage: copy("Google 스프레드시트 (Google LLC, 해외 서버에 저장)", "Google Sheets (Google LLC, stored on servers outside South Korea)")
      }
    },

    features: [
      {
        key: "grow", title: copy("성장", "Grow"),
        text: copy("우주 물질을 모을수록 머리 위 행성이 커지고 강해집니다. 대신 무거워져서 이동도, 투척도 느려집니다.",
          "Collect cosmic matter to make the planet above your head bigger and stronger. The extra weight slows you down and makes your throws slower."),
        image: "match-giant",
        alt: copy("팀전에서 바닐 바로 앞의 상대가 몸보다 몇 배 큰 행성을 머리 위에 든 장면", "In a team battle, the rival right in front of Vanil holds a planet several times their size overhead"),
        caption: captions.grow
      },
      {
        key: "mix", title: copy("조합", "Combine"),
        text: copy("물질 5종의 비율에 따라 행성의 외형과 특성이 바뀝니다. 게이지가 차면 그 물질의 특성 중 하나를 무작위로 얻고, 같은 특성은 중첩됩니다.",
          "The mix of five materials shapes your planet’s appearance and abilities. When a material’s meter fills, you gain one of its traits at random. Identical traits stack."),
        image: "matter-pickup",
        alt: copy("우주 물질을 모아 행성에 새로운 특성이 붙는 순간의 플레이 화면", "A planet gaining a new trait after the player collects cosmic matter"),
        caption: captions.mix
      },
      {
        key: "blast", title: copy("파괴", "Blast"),
        text: copy("거대한 행성을 던져 폭발과 넉백으로 상대를 날려 버리세요. 공중에서 행성끼리 부딪히면 더 큰 합동 폭발이 일어납니다.",
          "Hurl a giant planet and send rivals flying with the blast. When two planets collide in midair, they create an even bigger explosion."),
        image: "impact",
        alt: copy("행성 폭발에 맞아 피해 숫자와 함께 날아가는 캐릭터", "A character sent flying by an exploding planet, with the damage number on screen"),
        caption: captions.blast
      },
      {
        key: "mind", title: copy("심리전", "Mind Games"),
        text: copy("더 키울지, 지금 던질지. 행성을 든 채 맞으면 성장의 절반과 특성 절반을 잃습니다.",
          "Keep growing or throw now? Take a hit while holding a planet and you’ll lose half its growth and half its traits."),
        image: "planet-throw",
        alt: copy("멀리서 날아오는 상대의 거대한 행성과 화면 중앙의 조준점", "An opponent’s giant planet flying in from a distance, with a crosshair at the center of the screen"),
        caption: captions.mind
      }
    ],

    flow: [
      { icon: "collect", title: copy("수집", "Collect"), text: copy("경기장에 흩어진 우주 물질을 모아요", "Gather cosmic matter scattered around the arena.") },
      { icon: "grow", title: copy("성장", "Grow"), text: copy("머리 위 행성이 커지고 특성이 붙어요", "The planet above your head grows and gains traits.") },
      { icon: "throw", title: copy("투척", "Throw"), text: copy("우클릭으로 조준, 좌클릭으로 던져요", "Right-click to aim and left-click to throw.") },
      { icon: "survive", title: copy("생존", "Survive"), text: copy("폭발을 피해 끝까지 경기장에 남아요", "Dodge explosions and stay in the arena until the end.") }
    ],

    matters: [
      {
        id: "rock", name: copy("암석", "Rock"), color: "#9E8066",
        traits: [
          { id: "size", name: copy("크기 업!", "Size Up!"), text: copy("크기·질량·폭발 범위·피해 소폭 증가", "Slightly increases size, mass, blast radius, and damage") },
          { id: "fragmentation", name: copy("파편화!", "Fragmentation!"), text: copy("폭발 시 파편 4개", "The blast releases 4 fragments") },
          { id: "satellite", name: copy("위성 소환!", "Summon Satellite!"), text: copy("공격 1회 방어, 투척 시 먼저 날아가 폭발", "Blocks one attack, then flies ahead and explodes when you throw") }
        ]
      },
      {
        id: "fire", name: copy("화염석", "Firestone"), color: "#FF611A",
        traits: [
          { id: "burn", name: copy("불타라!", "Burn!"), text: copy("지속 화상 피해", "Deals burn damage over time") },
          { id: "radius", name: copy("범위 업!", "Range Up!"), text: copy("폭발 범위 증가", "Increases blast radius") },
          { id: "power", name: copy("파워 업!", "Power Up!"), text: copy("피해량 증가", "Increases damage") }
        ]
      },
      {
        id: "ice", name: copy("얼음 결정", "Ice Crystal"), color: "#8CE0FF",
        traits: [
          { id: "freeze", name: copy("얼음!", "Freeze!"), text: copy("넉백 후 기절 +1초", "Adds 1 second of stun after knockback") },
          { id: "icePatch", name: copy("빙상!", "Ice Patch!"), text: copy("폭발 위치에 슬로우 장판", "Leaves a slowing patch where the planet explodes") },
          { id: "chill", name: copy("추워!", "Chill!"), text: copy("행성 주변 슬로우 영역", "Creates a slowing field around the planet") }
        ]
      },
      {
        id: "gas", name: copy("가스", "Gas"), color: "#8CFF9E",
        traits: [
          { id: "speed", name: copy("속도 업!", "Speed Up!"), text: copy("행성 든 상태 이동속도 증가", "Increases movement speed while carrying a planet") },
          { id: "quickThrow", name: copy("빠르게!", "Quick Throw!"), text: copy("투척 속도 증가", "Increases throw speed") },
          { id: "knockback", name: copy("폭발!", "Blast!"), text: copy("넉백량 증가", "Increases knockback") }
        ]
      },
      {
        id: "metal", name: copy("금속", "Metal"), color: "#CCD6E6",
        traits: [
          { id: "durability", name: copy("단단하게!", "Toughen Up!"), text: copy("행성 내구력 증가", "Increases planet durability") },
          { id: "magnet", name: copy("자석!", "Magnet!"), text: copy("물질 흡수 범위 증가", "Increases matter pickup range") },
          { id: "armor", name: copy("철갑!", "Armor!"), text: copy("든 행성이 투척 행성을 1회 더 버팀", "Your held planet can take one extra hit from a thrown planet") }
        ]
      }
    ],

    // image 가 비어 있으면 자리표시가 나옵니다.
    characters: [
      { name: copy("바닐", "Vanil"), desc: copy("무심하고 서툴지만 따뜻한 왕", "An aloof, awkward king with a warm heart."), accent: "#FFD98A", image: "../assets/games/orbitparty/vanil-portrait.webp", alt: copy("바닐 초상화", "Portrait of Vanil") },
      { name: copy("소다", "Soda"), desc: copy("밝고 직설적인 왕", "A cheerful, outspoken king."), accent: "#7FDCF0" },
      { name: copy("베리", "Berry"), desc: copy("까칠하고 승부욕이 강한 왕", "A prickly and fiercely competitive king."), accent: "#FF8FAB" },
      { name: copy("초", "Cho"), desc: copy("능청스럽지만 침착한 왕", "A sly, even-tempered king."), accent: "#C89B76" }
    ],

    modes: [
      { icon: "ffa", name: copy("개인전", "Free for All"), text: copy("모두가 적. 최후의 1인이 승리합니다.", "Everyone’s a target. The last player standing wins.") },
      { icon: "team", name: copy("팀전", "Team Battle"), text: copy("레드 vs 블루. 상대 팀을 모두 탈락시키면 승리.", "Red vs. blue. Eliminate the entire opposing team to win.") },
      { icon: "duel", name: copy("결투", "Duel"), text: copy("1대1 행성 대결.", "A one-on-one planet showdown.") },
      { icon: "respawn", name: copy("데스매치", "Deathmatch"), text: copy("탈락해도 부활. 제한 시간 동안 처치 수로 순위를 가립니다.", "Respawn after elimination and score as many knockouts as you can before time runs out.") },
      { icon: "bot", name: copy("연습", "Training"), text: copy("시간 제한 없이 AI 봇과 행성 조합을 시험합니다.", "Try different planet builds against AI bots with no time limit.") }
    ],

    rules: [
      { name: copy("행성 난투", "Planet Chaos"), text: copy("넉백 1.8배, 행성 성장 2배", "1.8× knockback and 2× planet growth") },
      { name: copy("거대 행성", "Giant Planet"), text: copy("모두가 거대한 행성을 들고 시작", "Everyone starts with a giant planet") },
      { name: copy("좁아지는 경기장", "Shrinking Arena"), text: copy("바깥 타일부터 무너져 점점 좁아짐", "Outer tiles collapse as the arena shrinks") },
      { name: copy("레이저 생존전", "Laser Survival"), text: copy("가장자리 레이저 벽에 장외 대신 튕겨 나옴", "Laser walls bounce you back into the arena") }
    ],

    extraMode: {
      icon: "volley", name: copy("행성 배구", "Planet Volleyball"),
      text: copy("행성 하나로 겨루는 팀 배구. 점프해서 닿으면 스매시, 7점을 먼저 따면 승리합니다.",
        "Team volleyball with a single planet. Jump into it to spike it. The first team to 7 points wins.")
    },

    arenas: [
      { theme: "little", image: "hero-poster", name: copy("리틀 오빗", "The Little Orbit"), text: copy("언덕과 수정 기둥이 있는 표준 원형 경기장", "A classic circular arena with hills and crystal pillars"), note: copy("최신 스크린샷 속 무대", "Featured in the latest screenshots") },
      { theme: "garden", image: "planet-brawl", name: copy("소행성 정원", "Asteroid Garden"), text: copy("소행성과 수정이 빽빽한 넓은 경기장. 엄폐 후 기습.", "A wide arena packed with asteroids and crystals. Use cover to set up an ambush."), note: copy("영상 속 무대", "Featured in gameplay footage") },
      { theme: "frozen", name: copy("얼어붙은 달", "Frozen Moon"), text: copy("미끄러운 얼음 바닥, 넉백에 한참 미끄러짐", "Slippery ice sends you sliding after a hit") },
      { theme: "volcanic", name: copy("화산 별", "Volcanic Star"), text: copy("주기적으로 용암이 분출하는 좁은 경기장", "A tight arena with periodic lava eruptions") },
      { theme: "broken", name: copy("부서진 은하", "Broken Galaxy"), text: copy("여러 조각으로 갈라진 플랫폼, 틈은 점프·대시로", "Jump and dash across gaps between broken platforms") },
      { theme: "blackhole", name: copy("블랙홀", "Black Hole"), text: copy("중앙 블랙홀이 모든 것을 끌어당김", "A black hole at the center pulls everything toward it") }
    ],

    // image 는 문자열 하나, 또는 언어별 copy("한국어판", "영어판") 파일 이름
    gallery: [
      { image: copy("lobby-main", "lobby-main-en"), alt: copy("ORBIT PARTY 메인 화면. 원형 무대 위의 바닐과 방 만들기·방 찾기·꾸미기·튜토리얼 메뉴", "The ORBIT PARTY main menu, with Vanil on a round stage beside the Create Room, Find Room, Customize, and Tutorial buttons"), caption: copy("메인 화면: 방을 만들거나 찾아서 바로 출발", "Main menu: create or find a room and jump right in.") },
      { image: "lobby-rooms", alt: copy("모드·맵·인원 필터와 방 다섯 개가 보이는 방 목록 화면", "The room browser, with mode, map, and player-count filters and five open rooms"), caption: copy("방 목록: 모드·맵·인원으로 골라 참가", "Room browser: filter by mode, map, and player count.") },
      { image: "hero-poster", alt: copy("리틀 오빗 경기장 위로 START! 문구가 뜨며 6인 난투가 시작되는 장면", "A six-player brawl kicks off on The Little Orbit as START! flashes across the arena"), caption: copy("START! 리틀 오빗에서 시작되는 6인 난투", "START! A six-player brawl begins on The Little Orbit.") },
      { image: "match-brawl", alt: copy("행성 폭발에 맞은 캐릭터가 기절하고, 화면 왼쪽에 링아웃 알림이 뜬 개인전 장면", "A free-for-all where a character is stunned by a planet blast while a Ring-Out alert appears on the left"), caption: captions.blast },
      { image: "match-giant", alt: copy("팀전에서 바닐 바로 앞의 상대가 몸보다 몇 배 큰 행성을 머리 위에 든 장면", "In a team battle, the rival right in front of Vanil holds a planet several times their size overhead"), caption: captions.grow }
    ],

    controls: [
      { keys: ["W", "A", "S", "D"], label: copy("이동", "Move") },
      { keys: [copy("마우스", "Mouse")], label: copy("카메라", "Camera") },
      { keys: [copy("우클릭", "Right click")], label: copy("조준", "Aim") },
      { keys: [copy("좌클릭", "Left click")], label: copy("투척", "Throw") },
      { keys: ["Space"], label: copy("점프", "Jump") },
      { keys: ["Shift"], label: copy("회피 대시", "Dodge dash") },
      { keys: ["G"], label: copy("감정 표현", "Emote") }
    ]
  };
})();
