/**
 * 隱番圖鑑庫 (AniAtlas) 全站共用原生 JavaScript
 * 僅使用 Vanilla JS DOM API，無任何前端框架依賴
 */

const ANIME_CATALOG = [
  {
    id: 'mushishi',
    title: '蟲師',
    originalTitle: '蟲師 (Mushishi)',
    aliases: '銀古, 蟲師第一季',
    year: 2005,
    episodes: '26 集',
    studio: 'Artland',
    director: '長濱博史',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/mushishi.svg',
    tags: ['奇幻民俗', '單元劇', '慢熱神作', '銀髮/白髮角色', '無反派', '治癒與哲思'],
    memoryClue: '銀髮單眼男子背著木箱徒步旅行，處理名為「蟲」的奇異自然生命現象。',
    synopsis:
      '主角「銀古」是遊走於山林村落之間的蟲師，為因「蟲」而遭遇怪異現象的人們尋找共存之道。全作節奏沉靜、配樂空靈，沒有傳統反派與打鬥，每一集皆如同一則關於自然與人心的寓言。'
  },
  {
    id: 'mononoke',
    title: '物怪',
    originalTitle: 'モノノ怪 (Mononoke)',
    aliases: '賣藥郎, 怪化貓外傳',
    year: 2007,
    episodes: '12 集',
    studio: '東映動畫',
    director: '中村健治',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/mononoke.svg',
    tags: ['奇幻民俗', '懸疑推理', '單元劇', '實驗美術', '銀髮/白髮角色', '職人匠心', '一季完結'],
    memoryClue: '浮世繪和紙拼貼畫風，尖耳朵神秘「賣藥郎」必須查明「形、真、理」才能拔出退魔劍。',
    synopsis:
      '以江戶時代為舞台的怪談推理動畫。神祕的「賣藥郎」手持無法輕易出鞘的退魔劍，唯有揭開隱藏在人性執念背後的物怪「形、真、理」，方能將之斬除。視覺色彩極度強烈華麗，極具藝術價值。'
  },
  {
    id: 'kino',
    title: '奇諾之旅 (2003)',
    originalTitle: 'キノの旅 -the Beautiful World-',
    aliases: '會說話的摩托車, 漢密斯',
    year: 2003,
    episodes: '13 集',
    studio: 'A.C.G.T',
    director: '中村隆太郎',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/kino.svg',
    tags: ['奇幻民俗', '公路旅行', '單元劇', '無反派', '一季完結', '治癒與哲思'],
    memoryClue: '騎著會說話的摩托車「漢密斯」的短髮旅人，規定每個國家只停留三天兩夜。',
    synopsis:
      '旅人奇諾與會說話的摩托車漢密斯穿梭於風格迥異、價值觀奇特的各個國家，以旁觀者的冷靜視角記錄當地人的生活與制度。世界並不美麗，但也因此美麗，是公路寓言動畫的經典代表。'
  },
  {
    id: 'tatami',
    title: '四疊半神話大系',
    originalTitle: '四畳半神話大系 (The Tatami Galaxy)',
    aliases: '四疊半宿舍, 青春輪迴',
    year: 2010,
    episodes: '11 集',
    studio: 'MADHOUSE',
    director: '湯淺政明',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/tatami.svg',
    tags: ['時間迴圈', '學生社團', '實驗美術', '一季完結', '致鬱反轉'],
    memoryClue: '京都大學生為了玫瑰色校園生活不斷重來大一，語速極快、每集都從四疊半房間開始。',
    synopsis:
      '一名京都男大生在每集選擇加入不同的社團，卻總是與損友小津攪和在一起而迎來慘澹收場，於是時光倒流重回大一。直到最後兩集，所有平行宇宙的伏筆才一口氣收束成令人驚嘆的結局。'
  },
  {
    id: 'baccano',
    title: '永生之酒',
    originalTitle: 'バッカーノ！ (Baccano!)',
    aliases: '黑幫列車, 不死酒, 笨蛋推理',
    year: 2007,
    episodes: '13 集',
    studio: 'Brain\'s Base',
    director: '大森貴弘',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/baccano.svg',
    tags: ['懸疑推理', '群像劇', '致鬱反轉', '一季完結', '雙主角'],
    memoryClue: '1930年代美國黑幫火車劫案、喝下就會長生不老的藥水，多條時間線跳躍剪輯的爵士群像劇。',
    synopsis:
      '橫跨 1930 至 1932 年美國禁酒令時期，煉金術師、不死藥水、跨大陸特快列車與多個黑幫勢力交織成一場瘋狂又精準的敘事拼圖。沒有單一主角，卻讓每一個登場人物都光芒四射。'
  },
  {
    id: 'oddtaxi',
    title: '奇巧計程車',
    originalTitle: 'オッドタクシー (ODD TAXI)',
    aliases: '海象計程車, 動物擬人懸疑',
    year: 2021,
    episodes: '13 集',
    studio: 'P.I.C.S. / OLM',
    director: '木下麥',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/oddtaxi.svg',
    tags: ['懸疑推理', '群像劇', '非人主角', '致鬱反轉', '一季完結'],
    memoryClue: '畫風可愛的全動物擬人世界，主角是沉默寡言的海象計程車司機，捲入女高中生失蹤案。',
    synopsis:
      '41 歲的海象司機小戶川每天載著形形色色的乘客穿梭東京街頭，看似日常的對話碎片卻逐步指向一樁偶像失蹤案與巨額搶案。原創劇本伏筆密布，最後一集的反轉極具震撼力。'
  },
  {
    id: 'dennoh-coil',
    title: '電腦線圈',
    originalTitle: '電脳コイル (Dennō Coil)',
    aliases: 'AR眼鏡, 電子寵物, 伊利加爾',
    year: 2007,
    episodes: '26 集',
    studio: 'MADHOUSE',
    director: '磯光雄',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/dennoh-coil.svg',
    tags: ['硬派科幻', '懸疑推理', '學生社團', '致鬱反轉', '實驗美術'],
    memoryClue: '戴上AR電腦眼鏡就能看見電子寵物與都市傳說「迷路空間」，小學生在古老都市解謎。',
    synopsis:
      '在擴增實境普及的近未來城市「大黑市」，孩子們配戴電腦眼鏡飼養電子狗、進行駭客對戰，卻逐漸觸及連接現實與意識深淵的禁忌BUG。前期如童年冒險，後期探討生死與記憶令人潸然淚下。'
  },
  {
    id: 'haibane',
    title: '灰羽連盟',
    originalTitle: '灰羽連盟 (Haibane Renmei)',
    aliases: '高牆小鎮, 灰色翅膀少女, 礫',
    year: 2002,
    episodes: '13 集',
    studio: 'Radix',
    director: '所智一 / 安倍吉俊',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/haibane.svg',
    tags: ['奇幻民俗', '日常療癒', '慢熱神作', '無反派', '一季完結', '治癒與哲思'],
    memoryClue: '被高牆包圍的復古小鎮裡，從巨大繭中誕生、背上有灰色小翅膀卻不能飛的少女們。',
    synopsis:
      '在無法跨越的高牆內「格利之街」，背生灰羽、頭戴光環的「灰羽」們只能穿著二手衣物、使用代幣低調生活。主角落下從繭中甦醒，陪伴同伴「礫」面對罪惡感與自我救贖的溫柔故事。'
  },
  {
    id: 'girls-last-tour',
    title: '少女終末旅行',
    originalTitle: '少女終末旅行 (Girls\' Last Tour)',
    aliases: '末日摩托車, 尤莉與千都',
    year: 2017,
    episodes: '12 集',
    studio: 'WHITE FOX',
    director: '尾崎隆晴',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/girls-last-tour.svg',
    tags: ['硬派科幻', '公路旅行', '雙主角', '無反派', '日常療癒', '一季完結'],
    memoryClue: '文明毀滅後的巨大鋼鐵廢墟，兩位戴鋼盔的少女開著半履帶摩托車到處找食物和汽油。',
    synopsis:
      '人類文明早已終結，千都與尤莉駕駛履帶車在多層結構的廢棄都市中漫無目的地向上層移動。全作以輕鬆日常的步調在絕望廢墟裡尋找「活著的微光」，氣氛孤寂卻無比溫柔。'
  },
  {
    id: 'sonny-boy',
    title: '漂流少年',
    originalTitle: 'Sonny Boy',
    aliases: '學校漂流異世界, 超能力群像',
    year: 2021,
    episodes: '12 集',
    studio: 'MADHOUSE',
    director: '夏目真悟',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/sonny-boy.svg',
    tags: ['實驗美術', '群像劇', '時間迴圈', '慢熱神作', '一季完結', '治癒與哲思'],
    memoryClue: '整間中學在暑假突然漂流到全黑的異次元空間，部分學生獲得超能力並分成多派。',
    synopsis:
      '沒有背景音樂、極簡銳利的色塊美術與充滿哲學隱喻的對白。36 名國中生連同校舍被捲入無盡的「此界」漂流，描寫青春期的迷惘、權力秩序崩解與最終獨自面對未來的勇氣。'
  },
  {
    id: 'aria',
    title: '水星領航員',
    originalTitle: 'ARIA The ANIMATION',
    aliases: '新威尼斯, 火星水都, 鳳尾船',
    year: 2005,
    episodes: '13 集',
    studio: 'HAL FILM MAKER',
    director: '佐藤順一',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/aria.svg',
    tags: ['日常療癒', '職人匠心', '無反派', '慢熱神作', '一季完結'],
    memoryClue: '改造成水都威尼斯的未來火星「新威尼斯」，少女划著貢多拉鳳尾船練習成為觀光領航員。',
    synopsis:
      '被譽為「治癒系動畫天花板」。地球少女水無燈里來到美麗的火星觀光都市「新威尼斯」，在嚴厲卻溫柔的前輩指導下學習划船技術與待客之道，用細膩視角捕捉日常生活中閃閃發亮的幸福。'
  },
  {
    id: 'rakugo',
    title: '昭和元祿落語心中',
    originalTitle: '昭和元禄落語心中',
    aliases: '日本單口相聲, 八雲師父',
    year: 2016,
    episodes: '13 集',
    studio: 'Studio DEEN',
    director: '畠山守',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/rakugo.svg',
    tags: ['音樂藝術', '職人匠心', '雙主角', '致鬱反轉', '慢熱神作'],
    memoryClue: '剛出獄的青年拜傳統落語大師為師，回顧師父年輕時與天才搭檔助六及藝妓的愛恨糾葛。',
    synopsis:
      '以日本傳統說唱藝術「落語」為骨幹，配音員一人分飾多角的舞台演出張力驚人。細膩刻劃昭和時代藝人的宿命、才華妒忌與時代變遷，是一部極具文學厚度的成人職人劇。'
  },
  {
    id: 'ping-pong',
    title: '乒乓',
    originalTitle: 'ピンポン (Ping Pong The Animation)',
    aliases: '桌球動畫, 星野裕與月本誠',
    year: 2014,
    episodes: '11 集',
    studio: '龍之子 Production',
    director: '湯淺政明',
    rarity: '小眾口碑',
    rarityLevel: 2,
    poster: 'img/posters/ping-pong.svg',
    tags: ['運動群像', '實驗美術', '雙主角', '無反派', '一季完結'],
    memoryClue: '極具張力的狂野手繪線條桌球動畫，從不笑的眼鏡少年「Smile」與熱血好友「Peco」。',
    synopsis:
      '改編自松本大洋漫畫。不靠超能力必殺技，而是透過分割畫面與大膽變形的線條，描寫「天賦」與「熱愛」的碰撞。每個選手都有血有肉，是運動番中罕見的藝術傑作。'
  },
  {
    id: 'planetes',
    title: '惑星奇航',
    originalTitle: 'プラネテス (Planetes)',
    aliases: '太空垃圾回收員, 殘骸課',
    year: 2003,
    episodes: '26 集',
    studio: 'SUNRISE',
    director: '谷口悟朗',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/planetes.svg',
    tags: ['硬派科幻', '職人匠心', '群像劇', '治癒與哲思'],
    memoryClue: '寫實近未來太空職場劇，主角在宇宙軌道工作專門打撈危險的「太空垃圾」維生。',
    synopsis:
      '背景設定於 2075 年的近未來，沒有雷射與外星人，只有嚴格遵守物理定律的失重空間與上班族辛酸。從看似枯燥的太空殘骸回收工作出發，逐步展開對資源掠奪與人類宇宙夢的深刻叩問。'
  },
  {
    id: 'kaiba',
    title: '海馬',
    originalTitle: 'カイバ (Kaiba)',
    aliases: '記憶晶片, 身體交換, 胸口有個洞',
    year: 2008,
    episodes: '12 集',
    studio: 'MADHOUSE',
    director: '湯淺政明',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/kaiba.svg',
    tags: ['硬派科幻', '實驗美術', '公路旅行', '致鬱反轉', '一季完結'],
    memoryClue: '復古手塚治蟲風圓潤畫風，記憶可以存成晶片並買賣更換身體，失去記憶的男子胸口有個洞。',
    synopsis:
      '外觀看似可愛童話，內裡卻是極其殘酷淒美的科幻反烏托邦。在人類靈魂與記憶能被數位抽取、貧富階層藉此換取年輕肉體的宇宙中，主角穿越各個星球拼湊自己真正的過去與愛戀。'
  },
  {
    id: 'bokurano',
    title: '地球防衛少年',
    originalTitle: 'ぼくらの (Bokurano)',
    aliases: '黑色巨大機器人, 15個小孩輪流駕駛',
    year: 2007,
    episodes: '24 集',
    studio: 'GONZO',
    director: '森田宏幸',
    rarity: '極冷門遺珠',
    rarityLevel: 3,
    poster: 'img/posters/bokurano.svg',
    tags: ['硬派科幻', '群像劇', '致鬱反轉', '非人主角'],
    memoryClue: '十五名國中生在暑假山洞簽約測試巨大機器人，每贏一場戰鬥就會消耗駕駛員生命。',
    synopsis:
      '徹底顛覆熱血機器人動畫的黑暗寫實之作。孩子們被迫在「自己死亡」或「全地球毀滅」之間抉擇，每一集輪流聚焦一位駕駛員的家庭與心境，沉重而震撼人心。'
  },
  {
    id: 'made-in-abyss',
    title: '來自深淵',
    originalTitle: 'メイドインアビス (Made in Abyss)',
    aliases: '阿比斯深坑, 莉可與雷格, 毛茸茸娜娜奇',
    year: 2017,
    episodes: '13 集',
    studio: 'Kinema Citrus',
    director: '小島正幸',
    rarity: '經典代表',
    rarityLevel: 1,
    poster: 'img/posters/made-in-abyss.svg',
    tags: ['奇幻民俗', '雙主角', '非人主角', '致鬱反轉', '一季完結'],
    memoryClue: '可愛童話畫風但故事極度殘酷，紅髮女孩與失去記憶的機器人少年一起往巨大深坑下潛。',
    synopsis:
      '人類最後的秘境巨大垂直洞穴「阿比斯」藏有無數遺物與「上升負荷詛咒」。孤兒莉可為了尋找母親，與神祕機器人雷格展開一場美得令人屏息、卻也痛徹心扉的探險。'
  },
  {
    id: 'steins-gate',
    title: '命運石之門',
    originalTitle: 'シュタインズ・ゲート (Steins;Gate)',
    aliases: '時光微波爐, 綠色香蕉, 鳳凰院凶真',
    year: 2011,
    episodes: '24 集',
    studio: 'WHITE FOX',
    director: '佐藤卓哉 / 濱崎博嗣',
    rarity: '經典代表',
    rarityLevel: 1,
    poster: 'img/posters/steins-gate.svg',
    tags: ['時間迴圈', '硬派科幻', '懸疑推理', '慢熱神作', '致鬱反轉'],
    memoryClue: '秋葉原中二大學生用微波爐將香蕉變成綠色果凍，意外做出能把簡訊傳回過去的機器。',
    synopsis:
      '前期為秋葉原宅文化日常鋪陳，第 12 集後急轉直下進入絕望的世界線收束救援戰。主角為了拯救最重要的人，在時間迴圈中無數次孤身奮戰，被譽為時間穿越題材巔峰之一。'
  }
];

const TAG_DIMENSIONS = [
  {
    group: '題材與世界觀',
    tags: ['奇幻民俗', '硬派科幻', '懸疑推理', '日常療癒', '音樂藝術', '運動群像']
  },
  {
    group: '敘事手法與氛圍',
    tags: ['時間迴圈', '單元劇', '公路旅行', '群像劇', '致鬱反轉', '慢熱神作', '治癒與哲思']
  },
  {
    group: '角色特徵與記憶線索',
    tags: ['銀髮/白髮角色', '非人主角', '無反派', '雙主角', '學生社團', '職人匠心', '實驗美術']
  },
  {
    group: '冷門度與篇幅規格',
    tags: ['極冷門遺珠', '小眾口碑', '經典代表', '一季完結']
  }
];

/**
 * 全站手機版漢堡選單開合控制
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-links');
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('is-open');
    toggleBtn.textContent = expanded ? '☰' : '✕';
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.textContent = '☰';
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('is-open')) {
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.textContent = '☰';
    }
  });
}

function getRarityBadgeClass(rarity) {
  if (rarity === '極冷門遺珠') return 'badge-rare';
  if (rarity === '小眾口碑') return 'badge-niche';
  return 'badge-classic';
}

/**
 * 首頁 (index.html) 精選冷門推薦卡片與熱門記憶標籤初始化
 */
function initHomePage() {
  const featuredContainer = document.getElementById('featured-gems-grid');
  if (!featuredContainer) return;

  const featuredIds = ['mononoke', 'dennoh-coil', 'oddtaxi'];
  const featuredList = featuredIds
    .map((id) => ANIME_CATALOG.find((item) => item.id === id))
    .filter(Boolean);

  featuredContainer.innerHTML = featuredList
    .map(
      (anime) => `
      <article class="anime-card">
        <div class="anime-poster-wrap">
          <img src="${anime.poster}" alt="${anime.title} 典藏視覺海報">
          <div class="anime-poster-badges">
            <span class="badge ${getRarityBadgeClass(anime.rarity)}">${anime.rarity}</span>
            <span class="year-pill">${anime.year} · ${anime.episodes}</span>
          </div>
        </div>
        <div class="anime-card-body">
          <h3 class="anime-title">${anime.title}</h3>
          <p class="anime-original-title">${anime.originalTitle}</p>
          <div class="anime-clue-box">記憶線索：${anime.memoryClue}</div>
          <p class="anime-synopsis">${anime.synopsis}</p>
          <div class="anime-tags-list">
            ${anime.tags
              .slice(0, 4)
              .map(
                (tag) =>
                  `<a class="tag-chip" href="catalog.html?tag=${encodeURIComponent(tag)}"># ${tag}</a>`
              )
              .join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/**
 * 全部動漫圖鑑 (catalog.html) 多維度標籤反查與 Modal 詳情系統
 */
function initCatalogPage() {
  const gridEl = document.getElementById('anime-grid');
  if (!gridEl) return;

  const dimensionsEl = document.getElementById('tag-dimensions');
  const searchInput = document.getElementById('search-input');
  const matchModeSelect = document.getElementById('match-mode');
  const sortSelect = document.getElementById('sort-select');
  const resetBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const resultsSummaryEl = document.getElementById('results-summary');
  const emptyStateEl = document.getElementById('empty-state');

  const modalBackdrop = document.getElementById('anime-modal');
  const modalBody = document.getElementById('modal-body-content');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const selectedTags = new Set();

  // 解析網址列 ?tag=... 或 ?q=...
  const urlParams = new URLSearchParams(window.location.search);
  const initialTag = urlParams.get('tag');
  const initialQuery = urlParams.get('q');

  if (initialTag) {
    selectedTags.add(initialTag);
  }
  if (initialQuery && searchInput) {
    searchInput.value = initialQuery;
  }

  // 渲染四大維度標籤篩選面板
  dimensionsEl.innerHTML = TAG_DIMENSIONS.map(
    (dim) => `
      <div class="tag-group">
        <h3 class="tag-group-title">${dim.group}</h3>
        <div class="tag-buttons-wrap">
          ${dim.tags
            .map((tag) => {
              const isSelected = selectedTags.has(tag);
              return `<button type="button" class="filter-tag-btn${
                isSelected ? ' is-selected' : ''
              }" data-tag="${tag}" aria-pressed="${isSelected}">${tag}</button>`;
            })
            .join('')}
        </div>
      </div>
    `
  ).join('');

  function syncTagButtonStates() {
    dimensionsEl.querySelectorAll('.filter-tag-btn').forEach((btn) => {
      const active = selectedTags.has(btn.dataset.tag);
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function openModal(animeId) {
    const anime = ANIME_CATALOG.find((item) => item.id === animeId);
    if (!anime || !modalBackdrop || !modalBody) return;

    modalBody.innerHTML = `
      <div class="modal-layout">
        <div class="modal-poster">
          <img src="${anime.poster}" alt="${anime.title} 典藏視覺海報">
        </div>
        <div>
          <span class="badge ${getRarityBadgeClass(anime.rarity)}">${anime.rarity}</span>
          <h2 id="modal-title" style="margin: 0.65rem 0 0.25rem; font-family: var(--font-heading);">
            ${anime.title}
          </h2>
          <p class="anime-original-title" style="margin-bottom: 0.75rem;">
            ${anime.originalTitle} ／ 常見關鍵字：${anime.aliases}
          </p>

          <div class="modal-meta-grid">
            <div><span>首播年份</span><strong>${anime.year} 年</strong></div>
            <div><span>集數規格</span><strong>${anime.episodes}</strong></div>
            <div><span>動畫製作</span><strong>${anime.studio}</strong></div>
            <div><span>監督 / 原案</span><strong>${anime.director}</strong></div>
          </div>

          <div class="anime-clue-box" style="margin-bottom: 1rem;">
            <strong>記憶線索提示：</strong>${anime.memoryClue}
          </div>

          <p style="margin: 0 0 1.15rem; color: #CBD5E1; font-size: 0.95rem;">
            ${anime.synopsis}
          </p>

          <p style="margin: 0 0 0.5rem; font-size: 0.84rem; color: var(--color-primary); font-weight: 700;">
            點擊任一標籤立即尋找相似作品：
          </p>
          <div class="anime-tags-list">
            ${anime.tags
              .map(
                (tag) =>
                  `<button type="button" class="tag-chip modal-tag-jump" data-tag="${tag}"># ${tag}</button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    modalBody.querySelectorAll('.modal-tag-jump').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTags.clear();
        selectedTags.add(btn.dataset.tag);
        if (searchInput) searchInput.value = '';
        syncTagButtonStates();
        renderCatalog();
        closeModal();
      });
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function renderCatalog() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const matchMode = matchModeSelect ? matchModeSelect.value : 'AND';
    const sortBy = sortSelect ? sortSelect.value : 'default';
    const activeTagArray = Array.from(selectedTags);

    let filtered = ANIME_CATALOG.filter((anime) => {
      // 1. 標籤條件檢查 (冷門度標籤也包含在 anime.tags 內)
      if (activeTagArray.length > 0) {
        const tagMatch =
          matchMode === 'AND'
            ? activeTagArray.every((tag) => anime.tags.includes(tag))
            : activeTagArray.some((tag) => anime.tags.includes(tag));
        if (!tagMatch) return false;
      }

      // 2. 模糊關鍵字與記憶線索搜尋
      if (query) {
        const haystack = [
          anime.title,
          anime.originalTitle,
          anime.aliases,
          anime.director,
          anime.studio,
          anime.memoryClue,
          anime.synopsis,
          anime.tags.join(' '),
          String(anime.year)
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    if (sortBy === 'rarity') {
      filtered = [...filtered].sort((a, b) => b.rarityLevel - a.rarityLevel || a.year - b.year);
    } else if (sortBy === 'year-desc') {
      filtered = [...filtered].sort((a, b) => b.year - a.year);
    } else if (sortBy === 'year-asc') {
      filtered = [...filtered].sort((a, b) => a.year - b.year);
    }

    const total = ANIME_CATALOG.length;
    const isFiltered = activeTagArray.length > 0 || query.length > 0;
    resultsSummaryEl.innerHTML = isFiltered
      ? `符合條件的作品：共 <strong>${filtered.length}</strong> / ${total} 部現有動漫`
      : `目前顯示站內現有全部收錄：共 <strong>${total}</strong> 部動漫`;

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyStateEl.hidden = false;
      return;
    }

    emptyStateEl.hidden = true;
    gridEl.innerHTML = filtered
      .map(
        (anime) => `
        <article class="anime-card">
          <div class="anime-poster-wrap">
            <img src="${anime.poster}" alt="${anime.title} 典藏視覺海報">
            <div class="anime-poster-badges">
              <span class="badge ${getRarityBadgeClass(anime.rarity)}">${anime.rarity}</span>
              <span class="year-pill">${anime.year} · ${anime.episodes}</span>
            </div>
          </div>
          <div class="anime-card-body">
            <h3 class="anime-title">${anime.title}</h3>
            <p class="anime-original-title">${anime.originalTitle}</p>
            <div class="anime-clue-box">記憶線索：${anime.memoryClue}</div>
            <p class="anime-synopsis">${anime.synopsis}</p>
            <div class="anime-tags-list">
              ${anime.tags
                .map((tag) => {
                  const isHit = selectedTags.has(tag);
                  return `<button type="button" class="tag-chip card-tag-btn${
                    isHit ? ' is-selected' : ''
                  }" data-tag="${tag}"># ${tag}</button>`;
                })
                .join('')}
            </div>
            <div class="anime-card-footer">
              <span class="anime-meta-mini">${anime.studio}</span>
              <button type="button" class="btn btn-outline btn-sm open-detail-btn" data-id="${anime.id}">
                查看詳情
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    gridEl.querySelectorAll('.open-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.id));
    });

    gridEl.querySelectorAll('.card-tag-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.tag;
        if (selectedTags.has(tag)) {
          selectedTags.delete(tag);
        } else {
          selectedTags.add(tag);
        }
        syncTagButtonStates();
        renderCatalog();
      });
    });
  }

  function resetAllFilters() {
    selectedTags.clear();
    if (searchInput) searchInput.value = '';
    if (matchModeSelect) matchModeSelect.value = 'AND';
    if (sortSelect) sortSelect.value = 'default';
    syncTagButtonStates();
    renderCatalog();
    if (window.history.replaceState) {
      window.history.replaceState({}, '', 'catalog.html');
    }
  }

  dimensionsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-tag-btn');
    if (!btn) return;
    const tag = btn.dataset.tag;
    if (selectedTags.has(tag)) {
      selectedTags.delete(tag);
    } else {
      selectedTags.add(tag);
    }
    syncTagButtonStates();
    renderCatalog();
  });

  if (searchInput) searchInput.addEventListener('input', renderCatalog);
  if (matchModeSelect) matchModeSelect.addEventListener('change', renderCatalog);
  if (sortSelect) sortSelect.addEventListener('change', renderCatalog);
  if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  renderCatalog();
}

/**
 * 尋番與投稿頁 (submit.html) FAQ 摺疊與雙模式互動表單
 */
function initSubmitPage() {
  const faqButtons = document.querySelectorAll('.faq-trigger');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  const form = document.getElementById('anime-submit-form');
  if (!form) return;

  const tabBtns = document.querySelectorAll('.form-tab-btn');
  const modeInput = document.getElementById('form-mode-input');
  const titleLabel = document.getElementById('entry-title-label');
  const titleInput = document.getElementById('entry-title');
  const clueLabel = document.getElementById('entry-clue-label');
  const clueInput = document.getElementById('entry-clue');
  const feedbackEl = document.getElementById('form-feedback');

  tabBtns.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('is-active'));
      tab.classList.add('is-active');
      const mode = tab.dataset.mode;
      if (modeInput) modeInput.value = mode;

      if (mode === 'find') {
        titleLabel.textContent = '記得的模糊關鍵字 / 角色特徵（想不起片名可簡述）';
        titleInput.placeholder = '例如：白色頭髮、戴面具、好像在火車上打架...';
        clueLabel.textContent = '詳細劇情或畫面記憶線索（越具體越容易協尋）';
        clueInput.placeholder = '請描述主角外觀、年代感、畫風、看過的平台或印象最深的一幕...';
      } else {
        titleLabel.textContent = '推薦收錄的冷門動漫名稱';
        titleInput.placeholder = '例如：灰羽連盟 / Haibane Renmei';
        clueLabel.textContent = '推薦理由與建議記憶線索（幫助沒看過的人靠標籤搜尋）';
        clueInput.placeholder = '說明這部作品為什麼值得推薦，以及哪些特徵最容易被記住...';
      }
      if (feedbackEl) feedbackEl.hidden = true;
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nickname = document.getElementById('user-nickname').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const entryTitle = titleInput.value.trim();
    const entryClue = clueInput.value.trim();
    const checkedTags = Array.from(form.querySelectorAll('input[name="tags"]:checked')).map(
      (el) => el.value
    );

    if (!nickname || !email || !entryTitle || !entryClue) {
      feedbackEl.className = 'form-feedback is-error';
      feedbackEl.textContent = '請完整填寫暱稱、Email、作品名稱／關鍵字與記憶線索描述後再送出。';
      feedbackEl.hidden = false;
      return;
    }

    const modeText = modeInput && modeInput.value === 'find' ? '尋番線索協尋單' : '冷門動漫收錄投稿';
    const tagSummary = checkedTags.length > 0 ? checkedTags.join('、') : '未勾選額外標籤';

    feedbackEl.className = 'form-feedback is-success';
    feedbackEl.innerHTML = `
      <strong>已收到您的「${modeText}」！</strong><br>
      感謝 <strong>${nickname}</strong> 的回饋。系統已暫存您提供的線索「${entryTitle}」（關聯標籤：${tagSummary}）。
      提醒您：也可直接帶著這些標籤前往 <a href="catalog.html" style="text-decoration: underline; color: var(--color-primary);">全部動漫圖鑑</a> 進行交集比對！
    `;
    feedbackEl.hidden = false;
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initHomePage();
  initCatalogPage();
  initSubmitPage();
});
