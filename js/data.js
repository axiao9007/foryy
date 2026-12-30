window.DOLL_DATA = {
  OUTFITS: [
    {
      id: 'cream',
      name: '奶油日常服',
      desc: '白毛衣 · 軟軟暖暖',
      color: '#fff6ee',
      img: 'assets/doll-cream.webp',
      photoMode: false,
      unlock: 0,
      lines: [
        '奶油日常服登場！這樣最有安全感了 ♡',
        '換回白毛衣啦，袖子暖暖的好舒服～'
      ]
    },
    {
      id: 'pajama',
      name: '草莓睡衣',
      desc: '粉紅圓點 · 夜間自動換上',
      color: '#f98aa8',
      img: 'assets/doll-pajama.webp',
      photoMode: false,
      unlock: 0,
      lines: [
        '草莓睡衣！穿上就想抱著小枕頭睡覺了～',
        '睡衣派對開始！好啦，再陪你玩一下下 ♡'
      ]
    },
    {
      id: 'mint',
      name: '薄荷毛衣',
      desc: '薄荷綠 · 清清涼涼',
      color: '#5ecfa0',
      img: 'assets/doll-mint.webp',
      photoMode: false,
      unlock: 15,
      lines: [
        '薄荷毛衣！像吃了一口薄荷冰淇淋一樣清爽 ♪',
        '換上薄荷綠，整個人都清醒了呢！'
      ]
    },
    {
      id: 'festival',
      name: '櫻桃慶典洋裝',
      desc: '紅裙金蝴蝶結 · 華麗登場',
      color: '#d92e45',
      img: 'assets/doll-festival.webp',
      photoMode: false,
      unlock: 30,
      lines: [
        '櫻桃慶典洋裝！轉一圈給你看，閃閃發亮吧 ♪',
        '穿上這套慶典紅裙就想跳舞了！'
      ]
    },
    {
      id: 'cherryPhoto',
      name: '櫻桃慶典寫真',
      desc: '你的專屬慶典立繪收藏',
      color: '#c81d38',
      img: 'assets/doll-cherry-photo.jpg',
      photoMode: true,
      unlock: 0,
      lines: [
        '這套櫻桃慶典寫真好精緻！喜歡我這樣看著你嗎 ♡',
        '戴著小熊耳櫻桃髮箍，今天我是你的小公主 ♪'
      ]
    }
  ],

  ACCESSORIES: [
    { id: 'none', name: '不配戴', icon: '✖️', badge: '' },
    { id: 'bow', name: '粉紅蝴蝶結', icon: '🎀', badge: '🎀' },
    { id: 'glasses', name: '圓框眼鏡', icon: '👓', badge: '👓' },
    { id: 'crown', name: '小皇冠', icon: '👑', badge: '👑' },
    { id: 'clip', name: '星星髮夾', icon: '🌟', badge: '🌟' }
  ],

  FOODS: [
    { id: 'cake', name: '草莓蛋糕', emo: '🍰', sat: 25, mood: 14, love: 4, unlock: 0, line: '草莓蛋糕最幸福了！奶油甜甜的 ♡' },
    { id: 'pudding', name: '焦糖布丁', emo: '🍮', sat: 20, mood: 12, love: 3, unlock: 0, line: '布丁ㄉㄨㄞ ㄉㄨㄞ的，好好吃～' },
    { id: 'cookie', name: '奶油餅乾', emo: '🍪', sat: 15, mood: 9, love: 2, unlock: 0, line: '咔滋咔滋～分你一半！' },
    { id: 'cherry', name: '鮮紅櫻桃', emo: '🍒', sat: 12, mood: 16, love: 5, unlock: 10, line: '是櫻桃！跟我頭上的那顆一樣甜 ♡' },
    { id: 'milk', name: '溫熱牛奶', emo: '🥛', sat: 18, mood: 10, love: 3, unlock: 20, line: '喝完熱牛奶，身體都暖起來了～' },
    { id: 'cocoa', name: '棉花糖可可', emo: '☕', sat: 22, mood: 18, love: 5, unlock: 35, line: '上面還有棉花糖耶，最喜歡你了！' }
  ],

  SONGS: [
    { id: 'candy', title: '糖果圓舞曲', mood: '輕快甜美', unlock: 0, notes: [523.25, 659.25, 783.99, 659.25] },
    { id: 'waltz', title: '星空華爾滋', mood: '溫柔優雅', unlock: 0, notes: [440, 554.37, 659.25, 554.37] },
    { id: 'lullaby', title: '晚安搖籃曲', mood: '軟綿療癒', unlock: 20, notes: [392, 493.88, 587.33, 493.88] },
    { id: 'festival', title: '櫻桃慶典舞', mood: '熱鬧歡呼', unlock: 35, notes: [587.33, 739.99, 880, 1046.5] }
  ],

  LOVE_TIERS: [
    { min: 0, name: '初見面', next: 20 },
    { min: 20, name: '有點熟了', next: 45 },
    { min: 45, name: '好朋友', next: 80 },
    { min: 80, name: '超親密夥伴', next: 130 },
    { min: 130, name: '靈魂小甜心', next: null }
  ],

  chatReplyFor: function (text, ctx) {
    var t = (text || '').trim();
    if (!t) return '嗯？你想跟我說什麼呀？';
    if (ctx.isSleeping) return '唔……我有點想睡了，再陪我說一句就要閉眼睛囉…… 💤';
    if (/早安|早上好/.test(t)) return '早安！今天也要元氣滿滿地一起玩喔 ☀️';
    if (/晚安|睡覺/.test(t)) return '晚安～蓋好被子，明天見 ♡';
    if (/愛|喜歡|可愛|漂亮/.test(t)) return '嗚哇……突然這樣說我會害羞啦！我也最喜歡你了 ♡';
    if (/吃|餓|點心|蛋糕|櫻桃/.test(t)) return '講到點心我眼睛都亮了！去「餵食」分頁選一個給我吃嘛～ 🍰';
    if (/衣|穿|裙|睡衣|薄荷|洋裝|換/.test(t)) return '想看我換衣服嗎？點「衣櫃」就能幫我挑新衣服跟頭飾喔 👗';
    if (/跳|舞|歌|音/.test(t)) return '我準備好表演了！去「跳舞」分頁點一首歌讓我跳給你看 ♪';
    if (/猜拳|玩/.test(t)) return '來決一勝負吧！點「猜拳」分頁，我今天手氣很好的 ✌️';
    if (/累|難過|辛苦/.test(t)) return '辛苦你了……來，給你一個大大的抱抱，我在這裡陪你 🫂';
    if (/名字|叫什麼/.test(t)) return '我是「' + ctx.name + '」呀！點左上角還可以幫我取新名字喔。';
    var pool = [
      '真的嗎？多跟我說一點嘛，我很喜歡聽你講話 ♡',
      '嘿嘿，跟你待在一起的時候時間都過得好快～',
      '（歪頭看著你）今天有發生什麼好玩的事嗎？',
      '有你在身邊我就覺得好安心喔 ♪'
    ];
    return pool[Math.floor(Math.random() * pool.length)];
  }
};
