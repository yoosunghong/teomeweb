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
        image: copy("play-grow", "play-grow-en"),
        alt: copy("눈 내리는 리틀 오빗에서 산타 모자를 쓴 캐릭터가 몸보다 몇 배 큰 눈덩이 행성을 머리 위에 든 장면", "A player holds a Mass Stage 3 planet several times their size on The Little Orbit"),
        caption: captions.grow
      },
      {
        key: "mix", title: copy("조합", "Combine"),
        text: copy("물질 5종의 비율에 따라 행성의 외형과 특성이 바뀝니다. 게이지가 차면 그 물질의 특성 중 하나를 무작위로 얻고, 같은 특성은 중첩됩니다.",
          "The mix of five materials shapes your planet’s appearance and abilities. When a material’s meter fills, you gain one of its traits at random. Identical traits stack."),
        image: "play-mix",
        alt: copy("용암이 갈라진 행성에 불타라·자석 특성이 붙는 순간의 플레이 화면", "A lava-cracked planet gains the Burn and Magnet traits"),
        caption: captions.mix
      },
      {
        key: "blast", title: copy("파괴", "Blast"),
        text: copy("거대한 행성을 던져 폭발과 넉백으로 상대를 날려 버리세요. 공중에서 행성끼리 부딪히면 더 큰 합동 폭발이 일어납니다.",
          "Hurl a giant planet and send rivals flying with the blast. When two planets collide in midair, they create an even bigger explosion."),
        image: "play-blast",
        alt: copy("눈밭에서 행성이 폭발하며 상대가 하늘로 튕겨 날아가는 장면", "A planet explodes on the snow and sends a rival flying into the sky"),
        caption: captions.blast
      },
      {
        key: "mind", title: copy("심리전", "Mind Games"),
        text: copy("더 키울지, 지금 던질지. 행성을 든 채 맞으면 성장의 절반과 특성 절반을 잃습니다.",
          "Keep growing or throw now? Take a hit while holding a planet and you’ll lose half its growth and half its traits."),
        image: "play-mind",
        alt: copy("고리를 두른 상대의 행성이 경고 표시와 함께 바로 앞까지 날아온 장면", "An opponent’s ringed planet closes in with a warning marker"),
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

    // image 가 비어 있으면 자리표시가 나옵니다. 초상은 캐릭터 원화에서 얼굴 부분을 자른 그림입니다.
    characters: [
      { name: copy("바닐", "Vanil"), desc: copy("무심하고 서툴지만 따뜻한 왕", "An aloof, awkward king with a warm heart."), accent: "#FFD98A", image: "../assets/games/orbitparty/king-vanil-face.webp", alt: copy("연한 금발에 졸린 듯한 갈색 눈의 바닐 초상", "Portrait of Vanil, with pale blond hair and sleepy brown eyes") },
      { name: copy("소다", "Soda"), desc: copy("밝고 직설적인 왕", "A cheerful, outspoken king."), accent: "#7FDCF0", image: "../assets/games/orbitparty/king-soda-face.webp", alt: copy("연보라 단발에 파란 눈으로 활짝 웃는 소다 초상", "Portrait of Soda, with a pale lavender bob, blue eyes, and a big smile") },
      { name: copy("베리", "Berry"), desc: copy("까칠하고 승부욕이 강한 왕", "A prickly and fiercely competitive king."), accent: "#FF8FAB", image: "../assets/games/orbitparty/king-berry-face.webp", alt: copy("주황빛 긴 머리에 새침한 눈의 베리 초상", "Portrait of Berry, with long orange hair and a sharp look") },
      { name: copy("초", "Cho"), desc: copy("능청스럽지만 침착한 왕", "A sly, even-tempered king."), accent: "#C89B76", image: "../assets/games/orbitparty/king-cho-face.webp", alt: copy("갈색 웨이브 머리에 미소 짓는 초 초상", "Portrait of Cho, with wavy brown hair and a sly smile") }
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

    // 게임 맵 카탈로그 (Planetoss MapCatalog) 의 현재 맵과 맵 선택 화면 일러스트
    arenas: [
      { image: "map-snow", wide: true, name: copy("눈 내리는 리틀 오빗", "Snowy Little Orbit"), note: copy("크리스마스 이벤트", "Christmas event"), text: copy("함박눈이 쌓인 리틀 오빗. 모두 산타 모자를 쓰고, 선물상자를 모아 눈덩이를 굴려요.", "The Little Orbit under fresh snow. Everyone wears a Santa hat, collecting gift boxes to grow giant snowballs.") },
      { image: "map-little-orbit", name: copy("리틀 오빗", "Little Orbit"), text: copy("우주에 떠 있는 원형 경기장. 파스텔 석판 위에 바위 몇 개만 놓인 표준 맵이에요.", "A round arena floating in space. The standard map, with just a few rocks on pastel stone slabs.") },
      { image: "map-teener", name: copy("티너시티 아레나", "Teener City Arena"), text: copy("로봇 산업 도시 한가운데의 대칭 경기장. 붉은 에너지 코어와 장갑 블록이 여섯 방향으로 놓여 있어요.", "A symmetrical arena in the heart of a robot industrial city. Red energy cores and armored blocks repeat in six directions.") },
      { image: "map-lagoon-ring", name: copy("라군 링", "Lagoon Ring"), text: copy("은하 산호초를 한 바퀴 도는 순환형 경기장. 가운데가 뚫려 있어 안쪽으로 밀리면 그대로 추락!", "A ring-shaped arena around a galactic reef. Get pushed into the open center and you fall!") },
      { image: "map-crystal-core", name: copy("크리스탈 코어", "Crystal Core"), text: copy("행성 심층의 좁은 경기장. 굵은 결정 기둥이 중앙을 둘러싸 시야와 행성을 가로막아요.", "A tight arena deep inside a planet. Thick crystal pillars block sight and incoming planets.") },
      { image: "map-core-gate", name: copy("코어 게이트", "Core Gate"), note: copy("팀전 전용", "Team only"), text: copy("에너지 분계선이 두 진영을 갈라요. 넘어가려면 아군이나 내 행성의 폭발 넉백을 이용하세요.", "An energy divider splits the two sides. Cross it with blast knockback from your own planet or an ally’s.") },
      { image: "map-crystal-rift", name: copy("수정 협곡", "Crystal Gorge"), note: copy("팀전 전용", "Team only"), text: copy("깊은 협곡으로 갈라진 두 암반. 분계선은 폭발 넉백으로만 넘을 수 있고, 떨어지면 끝!", "A deep chasm splits two rocky platforms. Only blast knockback gets you across, and a fall ends it!") },
      { image: "arena-coral", name: copy("산호 군도", "Coral Archipelago"), note: copy("개인전 전용", "Free-for-all only"), text: copy("은하 산호초 위에 떠 있는 섬들. 빛나는 테두리 바깥으로 떨어지지 않게 조심하세요.", "Islands floating over a galactic reef. Don’t fall past the glowing edges.") },
      { image: "arena-mecha-bridge", name: copy("메카 브릿지", "Mecha Bridge"), note: copy("개인전 전용", "Free-for-all only"), text: copy("금속 패널로 짠 로봇 도시의 발판. 노란 경계 패널 바깥은 낙하 구역이에요.", "Platforms of precision metal panels in the robot city. Past the yellow edge panels is a long drop.") },
      { image: "arena-lagoon-court", name: copy("라군 코트", "Lagoon Court"), note: copy("행성 배구", "Planet Volleyball"), text: copy("산호초 위 네트 양쪽의 레드·블루 코트. 행성 하나로 랠리를 이어 가요.", "Red and blue courts on either side of a net above the reef, with one planet in play.") }
    ],

    // 협동전 (오르빗 원정) 챕터 1. Planetoss ExpeditionData.OperationSupernova 기준
    expedition: {
      key: "pve-c1-key",
      stages: [
        { image: copy("coop-factory", "coop-factory-en"), name: copy("티너시티 생산공장", "Teener City Factory"), goal: copy("워커 전원 섬멸", "Eliminate all Walkers"),
          text: copy("순찰 드론과 워커 로봇이 지키는 생산 라인. 모두 쓰러뜨린 뒤 과반수가 다음 방 문 앞에 모이면 격벽이 열려요.", "A production line guarded by patrol drones and Walker robots. Take them all down, then gather a majority at the next door to open the bulkhead."),
          alt: copy("워커 섬멸 92%를 달성한 생산공장에서 동료가 행성을 들고 바닐 옆에 선 장면", "Walker robots close in on the player on the factory floor") },
        { image: "coop-charge", name: copy("에너지 충전실", "Energy Charging Room"), goal: copy("에너지 구체 충전", "Charge the Energy Orb"),
          text: copy("세 방향에서 몰려오는 웨이브를 막으며 중앙의 에너지 구체를 100%까지 충전하세요. 구체가 부서지면 원정 실패!", "Hold off waves from three gates while the central energy orb charges to 100%. If the orb breaks, the expedition fails!"),
          alt: copy("충전 중인 중앙 에너지 구체 앞에서 동료들이 로봇의 공격을 막는 장면", "Teammates hold off robots in front of the charging energy orb") },
        { image: copy("coop-titan", "coop-titan-en"), name: copy("타이탄 격납고", "Titan Hangar"), goal: copy("타이탄 A 파괴", "Destroy Titan A"),
          text: copy("방어막에 싸인 파괴병기와의 3페이즈 보스전. 로켓 펀치를 피해 두 팔을 부수고, 중력장과 레이저포를 버티고, 안전 제한이 풀린 타이탄을 끝까지 몰아붙이세요.", "A three-phase boss fight. Dodge rocket punches to break both arms, survive the gravity field and laser cannon, then finish off Titan A once its safety limits are off."),
          alt: copy("격납고에서 방어막에 싸인 타이탄 A가 기동을 알리고 바닐이 맞서는 장면", "Titan A launches its spinning fists while the player faces it in the hangar") }
      ],
      facts: [
        { value: copy("1~4인", "1–4"), label: copy("협동 원정", "co-op players") },
        { value: copy("3", "3"), label: copy("스테이지", "stages") },
        { value: copy("3페이즈", "3 phases"), label: copy("보스 타이탄 A", "boss: Titan A") }
      ],
      points: [
        copy("스테이지를 넘을 때마다 ‘은하의 축복’ 중 하나를 골라 챕터가 끝날 때까지 강해져요.", "Pick a Galactic Blessing between stages. It powers you up for the rest of the chapter."),
        copy("쓰러진 동료는 그 자리에 남은 별빛 영혼 곁으로 가면 부활시킬 수 있어요.", "Revive downed teammates by reaching the Star Soul they leave behind."),
        copy("혼자서도, AI 동료와도, 친구와도 플레이할 수 있어요.", "Play solo, with AI teammates, or with friends.")
      ]
    },

    // 인게임 앨범 · 스크린샷 탭. image 는 문자열 하나, 또는 언어별 copy("한국어판", "영어판") 파일 이름
    gallery: [
      { image: "play-start", alt: copy("눈 내리는 리틀 오빗에 START! 문구가 뜨며 산타 모자를 쓴 6인 난투가 시작되는 장면", "START! flashes over Snowy Little Orbit as a six-player brawl in Santa hats begins"),
        title: copy("START! 6인 난투", "START! Six-player brawl"), text: copy("눈 내리는 리틀 오빗에서 경기가 시작되는 순간. 시작 신호와 함께 흩어진 선물상자를 먼저 모아야 해요.", "A match kicks off on Snowy Little Orbit. Race to the scattered gift boxes as soon as the signal sounds.") },
      { image: copy("play-grow", "play-grow-en"), alt: copy("눈 내리는 리틀 오빗에서 산타 모자를 쓴 캐릭터가 몸보다 몇 배 큰 눈덩이 행성을 머리 위에 든 장면", "A player holds a Mass Stage 3 planet several times their size on The Little Orbit"),
        title: copy("행성 키우기", "Growing a planet"), text: copy("물질을 모을수록 머리 위 행성이 몸보다 몇 배나 커져요. 커진 만큼 무거워져 움직임은 느려집니다.", "The more matter you collect, the bigger the planet over your head. The extra weight slows you down.") },
      { image: "play-mix", alt: copy("용암이 갈라진 행성에 불타라·자석 특성이 붙는 순간의 플레이 화면", "A lava-cracked planet gains the Burn and Magnet traits"),
        title: copy("특성 획득", "Gaining traits"), text: copy("모은 물질에 따라 행성의 겉모습이 바뀌고 특성이 붙어요. 용암이 갈라진 행성에 불타라와 자석이 붙은 장면입니다.", "Matter changes how your planet looks and what it can do. This lava-cracked planet just gained Burn and Magnet.") },
      { image: "play-blast", alt: copy("눈밭에서 행성이 폭발하며 상대가 하늘로 튕겨 날아가는 장면", "A planet explodes on the snow and sends a rival flying into the sky"),
        title: copy("직격과 폭발", "Direct hit"), text: copy("던진 행성이 터지면 주변 상대가 넉백으로 날아가요. 가장자리에 있던 상대라면 그대로 링아웃!", "A thrown planet explodes and knocks back everyone nearby. Rivals near the edge can fly right out of the arena!") },
      { image: "play-mind", alt: copy("고리를 두른 상대의 행성이 경고 표시와 함께 바로 앞까지 날아온 장면", "An opponent’s ringed planet closes in with a warning marker"),
        title: copy("피할까, 맞받아칠까", "Dodge or throw back?"), text: copy("고리를 두른 상대의 행성이 코앞까지 날아온 순간. 행성을 든 채 맞으면 성장과 특성의 절반을 잃어요.", "A rival’s ringed planet is closing in. Get hit while holding yours and you lose half its growth and traits.") },
      { image: copy("play-volley", "play-volley-en"), alt: copy("라군 코트의 네트 위로 행성이 떠 있는 행성 배구 장면", "A planet hangs above the net on Lagoon Court in Planet Volleyball"),
        title: copy("행성 배구", "Planet Volleyball"), text: copy("라군 코트에서 행성 하나로 겨루는 팀 배구. 점프해서 닿으면 스매시, 7점을 먼저 따면 승리합니다.", "Team volleyball with a single planet on Lagoon Court. Jump into it to spike it. First to 7 points wins.") },
      { image: copy("coop-factory", "coop-factory-en"), alt: copy("워커 섬멸 92%를 달성한 생산공장에서 동료가 행성을 들고 바닐 옆에 선 장면", "Walker robots close in on the player on the factory floor"),
        title: copy("협동전 1: 생산공장", "Co-op 1: Factory"), text: copy("순찰 드론과 워커 로봇이 지키는 생산 라인. 동료와 함께 워커를 모두 쓰러뜨리면 다음 방으로 갈 수 있어요.", "Patrol drones and Walker robots guard the production line. Defeat every Walker with your team to move on.") },
      { image: "coop-charge", alt: copy("충전 중인 중앙 에너지 구체 앞에서 동료들이 로봇의 공격을 막는 장면", "Teammates hold off robots in front of the charging energy orb"),
        title: copy("협동전 2: 에너지 충전실", "Co-op 2: Charging Room"), text: copy("중앙의 에너지 구체가 100% 충전될 때까지 몰려오는 로봇을 막아 내세요.", "Hold off waves of robots until the central energy orb charges to 100%.") },
      { image: copy("coop-titan", "coop-titan-en"), alt: copy("격납고에서 방어막에 싸인 타이탄 A가 기동을 알리고 바닐이 맞서는 장면", "Titan A launches its spinning fists while the player faces it in the hangar"),
        title: copy("협동전 3: 타이탄 A", "Co-op 3: Titan A"), text: copy("격납고에서 기다리는 챕터 1의 보스. 방어막에 싸인 파괴병기와 3페이즈에 걸쳐 싸웁니다.", "The Chapter 1 boss waits in the hangar. Take on the shielded superweapon across three phases.") },
      { image: "ui-lobby", alt: copy("ORBIT PARTY 메인 화면. 원형 무대 위의 바닐과 방 만들기·방 찾기·꾸미기·튜토리얼 메뉴", "The ORBIT PARTY main menu, with Vanil on a round stage beside the Create Room, Find Room, Customize, and Tutorial buttons"),
        title: copy("메인 화면", "Main menu"), text: copy("무대 위의 내 캐릭터를 보며 방 만들기, 방 찾기, 꾸미기, 튜토리얼로 바로 이동해요.", "See your character on stage and jump into Create Room, Find Room, Customize, or the Tutorial.") },
      { image: "ui-rooms", alt: copy("모드·맵·인원 필터와 방 다섯 개가 보이는 방 목록 화면", "The room browser, with mode, map, and player-count filters and five open rooms"),
        title: copy("방 목록", "Room browser"), text: copy("모드, 맵, 인원으로 걸러 원하는 방을 찾고 참가할 수 있어요.", "Filter by mode, map, and player count to find a room to join.") },
      { image: "ui-waiting", alt: copy("원형 무대에 네 명이 모인 팀전 대기실 화면", "A team battle waiting room with four players gathered on a round stage"),
        title: copy("대기실", "Waiting room"), text: copy("참가자들이 원형 무대에 모여 팀을 나누고 경기를 준비해요.", "Players gather on a round stage to pick teams and get ready.") }
    ],

    // 인게임 앨범 · 영상 탭. video 는 mp4 파일 이름, poster 는 이미지 이름, length 는 재생 시간
    clips: [
      { video: "play-snow-1080", poster: "play-start", length: "0:30", title: copy("눈 내리는 리틀 오빗", "Snowy Little Orbit"),
        text: copy("크리스마스 이벤트 맵에서 벌어지는 6인 난투. 산타 모자를 쓰고 선물상자를 모아 눈덩이를 키운 뒤, 상대를 경기장 밖으로 날려 버려요.", "A six-player brawl on the Christmas event map. Don a Santa hat, collect gift boxes to grow a snowball, and blast rivals out of the arena.") },
      { video: "play-orbit-1080", poster: "play-mix", length: "0:17", title: copy("리틀 오빗과 거대 행성 필살기", "The Little Orbit and the giant planet finisher"),
        text: copy("연습 모드에서 물질을 모아 특성을 붙이고 행성을 던지는 과정을 담았어요. 마지막에는 거대 행성 필살기 컷신이 나옵니다.", "Training-mode footage of collecting matter, gaining traits, and throwing planets, ending with the giant planet finisher cutscene.") }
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
