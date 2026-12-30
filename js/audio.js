window.DOLL_AUDIO = (function () {
  var ctx = null;
  var enabled = true;
  var danceTimer = null;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playTone(freq, dur, type, vol) {
    var c = ensureCtx();
    if (!c) return;
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, c.currentTime);
    gain.gain.setValueAtTime(vol || 0.08, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (dur || 0.18));
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + (dur || 0.18));
  }

  function playSeq(notes, stepMs) {
    notes.forEach(function (n, idx) {
      setTimeout(function () { playTone(n, 0.22, 'triangle', 0.07); }, idx * (stepMs || 110));
    });
  }

  return {
    setEnabled: function (val) {
      enabled = !!val;
      if (!enabled) this.stopDance();
    },
    isEnabled: function () { return enabled; },
    squeak: function () { playSeq([660, 880], 70); },
    happy: function () { playSeq([523.25, 659.25, 783.99], 85); },
    eat: function () { playSeq([440, 523.25, 659.25], 120); },
    win: function () { playSeq([523.25, 659.25, 783.99, 1046.5], 95); },
    lose: function () { playSeq([392, 349.23, 311.13], 130); },
    startDance: function (notes) {
      this.stopDance();
      if (!enabled || !notes || !notes.length) return;
      var step = 0;
      playTone(notes[0], 0.22, 'triangle', 0.07);
      danceTimer = setInterval(function () {
        step = (step + 1) % notes.length;
        playTone(notes[step], 0.22, 'triangle', 0.06);
      }, 360);
    },
    stopDance: function () {
      if (danceTimer) {
        clearInterval(danceTimer);
        danceTimer = null;
      }
    }
  };
})();
