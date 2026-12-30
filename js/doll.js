window.DOLL_VIEW = (function () {
  var stage = document.getElementById('stage');
  var dollImg = document.getElementById('dollImg');
  var accOverlay = document.getElementById('accOverlay');
  var exprBadge = document.getElementById('exprBadge');
  var fxLayer = document.getElementById('fxLayer');
  var speechEl = document.getElementById('speech');

  var stateTimer = null;
  var exprTimer = null;

  function setOutfit(outfitObj) {
    if (!outfitObj) return;
    stage.setAttribute('data-outfit', outfitObj.id);
    dollImg.src = outfitObj.img;
    dollImg.alt = outfitObj.name;
    dollImg.classList.toggle('photo-mode', !!outfitObj.photoMode);
  }

  function setAccessory(accObj) {
    if (!accObj || accObj.id === 'none') {
      accOverlay.textContent = '';
      accOverlay.removeAttribute('data-acc');
      return;
    }
    accOverlay.setAttribute('data-acc', accObj.id);
    accOverlay.textContent = accObj.badge;
  }

  function setState(state, revertMs) {
    clearTimeout(stateTimer);
    stage.setAttribute('data-state', state || 'idle');
    if (revertMs && state !== 'idle' && state !== 'sleep' && state !== 'dance') {
      stateTimer = setTimeout(function () {
        stage.setAttribute('data-state', 'idle');
      }, revertMs);
    }
  }

  function showExpr(icon, ms) {
    clearTimeout(exprTimer);
    exprBadge.textContent = icon;
    exprBadge.classList.add('show');
    exprTimer = setTimeout(function () {
      exprBadge.classList.remove('show');
    }, ms || 1800);
  }

  function say(text) {
    speechEl.textContent = text;
  }

  function burst(icon, count) {
    var total = count || 6;
    for (var i = 0; i < total; i++) {
      (function (idx) {
        setTimeout(function () {
          var el = document.createElement('span');
          el.className = 'fx-item';
          el.textContent = icon || '♥';
          el.style.left = (35 + Math.random() * 30) + '%';
          el.style.bottom = (28 + Math.random() * 25) + '%';
          fxLayer.appendChild(el);
          setTimeout(function () { el.remove(); }, 1050);
        }, idx * 70);
      })(i);
    }
  }

  return {
    setOutfit: setOutfit,
    setAccessory: setAccessory,
    setState: setState,
    showExpr: showExpr,
    say: say,
    burst: burst
  };
})();
