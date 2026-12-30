(function () {
  var D = window.DOLL_DATA;
  var A = window.DOLL_AUDIO;
  var V = window.DOLL_VIEW;
  var SAVE_KEY = 'cherry_doll_v1';

  var state = {
    name: '小櫻桃',
    love: 0,
    mood: 80,
    satiety: 70,
    energy: 85,
    selectedOutfit: 'cream',
    selectedAccessory: 'none',
    autoPajama: true,
    theme: 'day',
    isSleeping: false,
    isDancing: false,
    selectedSong: 'candy',
    sound: true,
    rps: { win: 0, lose: 0, draw: 0 }
  };

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function byId(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return arr[0];
  }
  function activeOutfitId() {
    if (state.theme === 'night' && state.autoPajama) return 'pajama';
    return state.selectedOutfit;
  }

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      Object.keys(state).forEach(function (k) {
        if (parsed[k] !== undefined && k !== 'isDancing') state[k] = parsed[k];
      });
    } catch (e) {}
  }

  function moodWord() {
    if (state.mood >= 80) return '超開心';
    if (state.mood >= 55) return '開心';
    if (state.mood >= 30) return '普通';
    return '想討抱';
  }
  function satWord() {
    if (state.satiety >= 80) return '飽飽的';
    if (state.satiety >= 45) return '剛剛好';
    return '有點餓';
  }
  function energyWord() {
    if (state.energy >= 75) return '元氣滿滿';
    if (state.energy >= 40) return '還可以';
    return '想睡覺';
  }
  function loveTierInfo() {
    var tier = D.LOVE_TIERS[0];
    for (var i = 0; i < D.LOVE_TIERS.length; i++) {
      if (state.love >= D.LOVE_TIERS[i].min) tier = D.LOVE_TIERS[i];
    }
    return tier;
  }

  function addLove(delta) {
    var prev = state.love;
    state.love = Math.max(0, state.love + delta);
    var unlocked = [];
    D.OUTFITS.forEach(function (o) {
      if (prev < o.unlock && state.love >= o.unlock) unlocked.push('服裝「' + o.name + '」');
    });
    D.FOODS.forEach(function (f) {
      if (prev < f.unlock && state.love >= f.unlock) unlocked.push('點心「' + f.name + '」');
    });
    D.SONGS.forEach(function (s) {
      if (prev < s.unlock && state.love >= s.unlock) unlocked.push('歌曲「' + s.title + '」');
    });
    if (unlocked.length) {
      V.burst('🎉', 8);
      A.happy();
      V.say('我們變得更親密了！解鎖了 ' + unlocked.join('、') + ' ♡');
    }
  }

  function renderHud() {
    document.body.setAttribute('data-theme', state.theme);
    document.getElementById('dollName').textContent = state.name;
    document.getElementById('loveVal').textContent = state.love;
    document.getElementById('moodWord').textContent = moodWord();
    document.getElementById('satWord').textContent = satWord();
    document.getElementById('energyWord').textContent = energyWord();
    document.getElementById('timeToggleBtn').textContent = state.theme === 'day' ? '🌙 夜晚' : '☀️ 白天';
    document.getElementById('soundToggleBtn').textContent = state.sound ? '🔊 音效' : '🔇 靜音';
    document.getElementById('sleepBtn').textContent = state.isSleeping ? '☀️ 叫她起床' : '😴 哄她睡覺';

    var worn = byId(D.OUTFITS, activeOutfitId());
    var acc = byId(D.ACCESSORIES, state.selectedAccessory);
    document.getElementById('homeOutfit').textContent = worn.name;
    document.getElementById('homeAcc').textContent = acc.name;

    var tier = loveTierInfo();
    document.getElementById('loveTier').textContent = tier.name;
    var pct = tier.next ? clamp(((state.love - tier.min) / (tier.next - tier.min)) * 100, 0, 100) : 100;
    document.getElementById('loveBar').style.width = pct + '%';
    document.getElementById('loveNextHint').textContent = tier.next
      ? ('距離下一階段還差 ' + (tier.next - state.love) + ' 點親密度')
      : '已經是最高親密階段囉 ♡';
  }

  function renderVisuals() {
    V.setOutfit(byId(D.OUTFITS, activeOutfitId()));
    V.setAccessory(byId(D.ACCESSORIES, state.selectedAccessory));
    if (state.isSleeping) V.setState('sleep');
    else if (state.isDancing) V.setState('dance');
    else V.setState('idle');
  }

  function renderWardrobe() {
    var wornId = activeOutfitId();
    var grid = document.getElementById('outfitGrid');
    grid.innerHTML = D.OUTFITS.map(function (o) {
      var locked = state.love < o.unlock;
      var active = wornId === o.id;
      var badge = locked ? ('🔒 ' + o.unlock) : (active ? '穿著中' : (state.selectedOutfit === o.id ? '已選' : ''));
      return '<button class="outfit-card' + (locked ? ' locked' : '') + (active ? ' active' : '') + '" data-outfit="' + o.id + '">' +
        (badge ? '<span class="badge">' + badge + '</span>' : '') +
        '<span class="swatch" style="background:' + o.color + '"></span>' +
        '<span>' + o.name + '</span><small>' + o.desc + '</small></button>';
    }).join('');

    document.getElementById('outfitStatus').textContent = (state.theme === 'night' && state.autoPajama)
      ? '現在是夜晚，她自動換上了「草莓睡衣」（早上切回白天會換回你的選擇）。'
      : ('目前穿著：「' + byId(D.OUTFITS, wornId).name + '」');

    document.getElementById('autoPajamaChk').checked = !!state.autoPajama;

    var accGrid = document.getElementById('accGrid');
    accGrid.innerHTML = D.ACCESSORIES.map(function (a) {
      var active = state.selectedAccessory === a.id;
      return '<button class="acc-card' + (active ? ' active' : '') + '" data-acc="' + a.id + '">' +
        '<span style="font-size:24px">' + a.icon + '</span><span>' + a.name + '</span></button>';
    }).join('');
  }

  function renderFoods() {
    var grid = document.getElementById('foodGrid');
    grid.innerHTML = D.FOODS.map(function (f) {
      var locked = state.love < f.unlock;
      return '<button class="food-card' + (locked ? ' locked' : '') + '" data-food="' + f.id + '">' +
        (locked ? '<span class="badge">🔒 ' + f.unlock + '</span>' : '') +
        '<span style="font-size:26px">' + f.emo + '</span><span>' + f.name + '</span>' +
        '<small>飽足 +' + f.sat + ' · 心情 +' + f.mood + '</small></button>';
    }).join('');
  }

  function renderDance() {
    var list = document.getElementById('songList');
    list.innerHTML = D.SONGS.map(function (s) {
      var locked = state.love < s.unlock;
      var active = state.selectedSong === s.id;
      return '<button class="song-card' + (locked ? ' locked' : '') + (active ? ' active' : '') + '" data-song="' + s.id + '">' +
        '<div><b>♪ ' + s.title + '</b><br><small>' + s.mood + '</small></div>' +
        '<span>' + (locked ? ('🔒 ' + s.unlock) : (active ? '已選' : '選擇')) + '</span></button>';
    }).join('');

    document.getElementById('danceStartBtn').disabled = state.isDancing;
    document.getElementById('danceStopBtn').disabled = !state.isDancing;
    document.getElementById('cheerClap').disabled = !state.isDancing;
    document.getElementById('cheerHeart').disabled = !state.isDancing;
    document.getElementById('cheerEncore').disabled = !state.isDancing;
    document.getElementById('danceStatus').textContent = state.isDancing
      ? ('正在跳「' + byId(D.SONGS, state.selectedSong).title + '」，快幫她拍手加油！')
      : ('已選擇「' + byId(D.SONGS, state.selectedSong).title + '」，按開始跳舞看她搖擺 ♪');
  }

  function renderAll() {
    renderHud();
    renderVisuals();
    renderWardrobe();
    renderFoods();
    renderDance();
    document.getElementById('rpsScore').textContent =
      state.rps.win + ' 勝 ' + state.rps.lose + ' 敗 ' + state.rps.draw + ' 平';
  }

  function wakeUpIfSleeping() {
    if (!state.isSleeping) return;
    state.isSleeping = false;
    V.setState('idle');
  }

  function stopDanceIfDancing() {
    if (!state.isDancing) return;
    state.isDancing = false;
    A.stopDance();
  }

  /* Tab Switching */
  document.querySelectorAll('.tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab').forEach(function (t) {
        var on = t === btn;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('.view').forEach(function (v) {
        v.classList.toggle('active', v.id === 'view-' + target);
      });
    });
  });

  /* Zone & Quick Interactions */
  function handleInteract(kind) {
    wakeUpIfSleeping();
    stopDanceIfDancing();
    if (kind === 'head' || kind === 'pat') {
      A.squeak();
      V.setState('happy', 1400);
      V.showExpr('💕', 1400);
      V.burst('♥', 6);
      state.mood = clamp(state.mood + 6, 0, 100);
      addLove(2);
      V.say('摸頭好舒服……再多摸一下嘛 ♡');
    } else if (kind === 'cheek') {
      A.squeak();
      V.setState('happy', 1200);
      V.showExpr('😳', 1400);
      V.burst('✨', 5);
      state.mood = clamp(state.mood + 4, 0, 100);
      addLove(2);
      V.say('嘿嘿，臉頰軟軟的對不對～');
    } else if (kind === 'body' || kind === 'hug') {
      A.happy();
      V.setState('hug', 1000);
      V.showExpr('🫂', 1500);
      V.burst('💖', 8);
      state.mood = clamp(state.mood + 10, 0, 100);
      addLove(3);
      V.say('抱抱最暖了！不想放開你 ♡');
    } else if (kind === 'hand' || kind === 'wave') {
      A.squeak();
      V.setState('happy', 1300);
      V.showExpr('👋', 1400);
      V.burst('♪', 5);
      state.mood = clamp(state.mood + 5, 0, 100);
      addLove(1);
      V.say('耶～牽到你的手了，今天也一起加油 ♪');
    } else if (kind === 'sleep') {
      state.isSleeping = !state.isSleeping;
      if (state.isSleeping) {
        state.energy = clamp(state.energy + 25, 0, 100);
        V.say('呼……晚安，我要小睡一下囉 💤');
      } else {
        A.happy();
        V.burst('☀️', 5);
        V.say('早安！我睡飽了，繼續陪你玩 ♡');
      }
    }
    renderAll();
    save();
  }

  document.querySelectorAll('.zone').forEach(function (z) {
    z.addEventListener('click', function () { handleInteract(z.getAttribute('data-zone')); });
  });
  document.querySelectorAll('[data-act]').forEach(function (b) {
    b.addEventListener('click', function () { handleInteract(b.getAttribute('data-act')); });
  });

  /* Wardrobe Events */
  document.getElementById('outfitGrid').addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-outfit]');
    if (!btn) return;
    var o = byId(D.OUTFITS, btn.getAttribute('data-outfit'));
    if (state.love < o.unlock) {
      V.say('這套「' + o.name + '」需要親密度 ' + o.unlock + ' 才能解鎖喔！');
      return;
    }
    wakeUpIfSleeping();
    state.selectedOutfit = o.id;
    A.happy();
    V.setState('happy', 1300);
    V.burst('✨', 7);
    addLove(2);
    V.say(o.lines[Math.floor(Math.random() * o.lines.length)]);
    renderAll();
    save();
  });

  document.getElementById('accGrid').addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-acc]');
    if (!btn) return;
    var a = byId(D.ACCESSORIES, btn.getAttribute('data-acc'));
    state.selectedAccessory = a.id;
    A.squeak();
    V.burst('🎀', 5);
    V.say(a.id === 'none' ? '好，先把頭飾拿下來休息一下～' : ('戴上「' + a.name + '」囉，好看嗎？ ♡'));
    renderAll();
    save();
  });

  document.getElementById('autoPajamaChk').addEventListener('change', function (ev) {
    state.autoPajama = !!ev.target.checked;
    renderAll();
    save();
  });

  /* Feed Events */
  document.getElementById('foodGrid').addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-food]');
    if (!btn) return;
    var f = byId(D.FOODS, btn.getAttribute('data-food'));
    if (state.love < f.unlock) {
      V.say('「' + f.name + '」需要親密度 ' + f.unlock + ' 才會解鎖喔！');
      return;
    }
    wakeUpIfSleeping();
    stopDanceIfDancing();
    A.eat();
    V.setState('eat', 1650);
    V.showExpr(f.emo, 1600);
    V.burst(f.emo, 6);
    state.satiety = clamp(state.satiety + f.sat, 0, 100);
    state.mood = clamp(state.mood + f.mood, 0, 100);
    addLove(f.love);
    V.say(f.line);
    renderAll();
    save();
  });

  /* Dance Events */
  document.getElementById('songList').addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-song]');
    if (!btn) return;
    var s = byId(D.SONGS, btn.getAttribute('data-song'));
    if (state.love < s.unlock) {
      V.say('「' + s.title + '」需要親密度 ' + s.unlock + ' 才會解鎖喔！');
      return;
    }
    state.selectedSong = s.id;
    if (state.isDancing) A.startDance(s.notes);
    renderAll();
    save();
  });

  document.getElementById('danceStartBtn').addEventListener('click', function () {
    wakeUpIfSleeping();
    var s = byId(D.SONGS, state.selectedSong);
    state.isDancing = true;
    state.energy = clamp(state.energy - 8, 0, 100);
    A.startDance(s.notes);
    V.burst('🎵', 6);
    V.say('我要跳「' + s.title + '」囉，看好了 ♪');
    renderAll();
  });

  document.getElementById('danceStopBtn').addEventListener('click', function () {
    stopDanceIfDancing();
    V.say('呼～跳得好開心！謝謝你陪我看表演 ♡');
    renderAll();
  });

  function cheer(icon, msg, deltaLove) {
    if (!state.isDancing) return;
    A.squeak();
    V.burst(icon, 8);
    state.mood = clamp(state.mood + 6, 0, 100);
    addLove(deltaLove);
    V.say(msg);
    renderAll();
    save();
  }
  document.getElementById('cheerClap').addEventListener('click', function () { cheer('👏', '謝謝掌聲！我有跳得更好嗎 ♪', 2); });
  document.getElementById('cheerHeart').addEventListener('click', function () { cheer('💖', '收到你的大愛心了！超有動力 ♡', 3); });
  document.getElementById('cheerEncore').addEventListener('click', function () { cheer('✨', '安可嗎？再為你多跳一圈！', 3); });

  /* Chat Events */
  var chatLog = document.getElementById('chatLog');
  function appendChat(role, text) {
    var div = document.createElement('div');
    div.className = 'msg ' + role;
    div.textContent = text;
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
  }
  function sendChat(text) {
    var msg = (text || '').trim();
    if (!msg) return;
    appendChat('user', msg);
    var reply = D.chatReplyFor(msg, state);
    setTimeout(function () {
      A.squeak();
      appendChat('doll', reply);
      V.say(reply);
      addLove(1);
      renderHud();
      save();
    }, 220);
  }
  document.getElementById('chatForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var inp = document.getElementById('chatInput');
    sendChat(inp.value);
    inp.value = '';
  });
  document.getElementById('chatChips').addEventListener('click', function (ev) {
    var chip = ev.target.closest('[data-msg]');
    if (chip) sendChat(chip.getAttribute('data-msg'));
  });
  appendChat('doll', '嗨！我是' + state.name + '，想跟我聊什麼都可以喔 ♡');

  /* RPS Mini-Game */
  var HANDS = { rock: '✊', paper: '🖐', scissors: '✌️' };
  document.querySelectorAll('.rps-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      wakeUpIfSleeping();
      stopDanceIfDancing();
      var user = btn.getAttribute('data-rps');
      var keys = ['rock', 'paper', 'scissors'];
      var doll = keys[Math.floor(Math.random() * 3)];
      document.getElementById('rpsUserHand').textContent = HANDS[user];
      document.getElementById('rpsDollHand').textContent = HANDS[doll];

      var statusEl = document.getElementById('rpsStatus');
      if (user === doll) {
        state.rps.draw++;
        A.squeak();
        statusEl.textContent = '平手！我們真有默契～';
        V.say('平手耶！再來一局嘛 ♪');
        addLove(1);
      } else if (
        (user === 'rock' && doll === 'scissors') ||
        (user === 'paper' && doll === 'rock') ||
        (user === 'scissors' && doll === 'paper')
      ) {
        state.rps.win++;
        A.win();
        V.setState('happy', 1300);
        V.burst('🏆', 7);
        statusEl.textContent = '你贏了！親密度 +4、心情 +6 ♡';
        V.say('哇，輸給你了～你好厲害喔！');
        state.mood = clamp(state.mood + 6, 0, 100);
        addLove(4);
      } else {
        state.rps.lose++;
        A.lose();
        V.setState('happy', 1000);
        V.burst('😆', 5);
        statusEl.textContent = '她贏囉！再挑戰一次吧～';
        V.say('耶！是我贏了！要給我一點小獎勵嗎 ♡');
        state.mood = clamp(state.mood + 4, 0, 100);
        addLove(2);
      }
      renderAll();
      save();
    });
  });

  /* HUD Controls */
  document.getElementById('timeToggleBtn').addEventListener('click', function () {
    state.theme = state.theme === 'day' ? 'night' : 'day';
    A.squeak();
    if (state.theme === 'night' && state.autoPajama) {
      V.say('天黑了～自動換上草莓睡衣囉 🌙');
    } else if (state.theme === 'day') {
      wakeUpIfSleeping();
      V.say('早安！新的一天開始了 ☀️');
    }
    renderAll();
    save();
  });

  document.getElementById('soundToggleBtn').addEventListener('click', function () {
    state.sound = !state.sound;
    A.setEnabled(state.sound);
    if (state.sound) A.squeak();
    renderHud();
    save();
  });

  document.getElementById('nameBtn').addEventListener('click', function () {
    var next = prompt('幫她取一個新名字吧：', state.name);
    if (next && next.trim()) {
      state.name = next.trim().slice(0, 12);
      V.say('以後請叫我「' + state.name + '」喔 ♡');
      renderHud();
      save();
    }
  });

  document.getElementById('resetBtn').addEventListener('click', function () {
    if (!confirm('確定要重置所有親密度與紀錄嗎？')) return;
    localStorage.removeItem(SAVE_KEY);
    location.reload();
  });

  /* Init */
  load();
  A.setEnabled(state.sound);
  renderAll();
})();
