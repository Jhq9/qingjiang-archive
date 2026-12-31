// 2003 复古刑侦音效引擎（纯 Web Audio API 合成，零外部音频依赖）
// 包含：56k 拨号上网握手音、阴雨白噪音、机械键盘/点击音、解锁/报错/翻页音效

window.RetroAudio = (function () {
  let ctx = null;
  let sfxEnabled = true;
  let rainEnabled = false;
  let rainNodes = null;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // 1. 复古鼠标点击音
  function playClick() {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1100, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.025);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  // 2. 老式机械键盘敲击音
  function playKey() {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const bufferSize = Math.floor(c.sampleRate * 0.022);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800 + Math.random() * 900;
    filter.Q.value = 1.6;

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    noise.start(now);
  }

  // 3. 成功解锁 / 新档案恢复提示音（怀旧双音和弦）
  function playSuccess() {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.001, now + idx * 0.07);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.07 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.28);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.3);
    });
  }

  // 4. 错误 / 校验失败低沉蜂鸣
  function playError() {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    [190, 155].forEach((freq, idx) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.06, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.11);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.12);
    });
  }

  // 5. 2003 年 56k 拨号上网经典握手音效（约 2.6 秒浓缩版）
  function playDialup() {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;

    // 阶段 A：拨号双音多频 DTMF（滴-嘟-滴-嘟）
    const dtmfPairs = [
      [697, 1209], [697, 1336], [770, 1477], [852, 1209], [941, 1336]
    ];
    dtmfPairs.forEach((pair, i) => {
      const t = now + i * 0.12;
      pair.forEach(freq => {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.045, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.095);
      });
    });

    // 阶段 B：载波尖啸（2100Hz 握手）
    const t2 = now + 0.72;
    const carrier = c.createOscillator();
    const cGain = c.createGain();
    carrier.type = "sine";
    carrier.frequency.setValueAtTime(2100, t2);
    carrier.frequency.setValueAtTime(1650, t2 + 0.35);
    carrier.frequency.setValueAtTime(2400, t2 + 0.55);
    cGain.gain.setValueAtTime(0.045, t2);
    cGain.gain.exponentialRampToValueAtTime(0.001, t2 + 0.85);
    carrier.connect(cGain);
    cGain.connect(c.destination);
    carrier.start(t2);
    carrier.stop(t2 + 0.88);

    // 阶段 C：经典沙沙滋啦握手白噪（约 1 秒）
    const t3 = now + 1.55;
    const len = Math.floor(c.sampleRate * 0.95);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const mod = Math.sin(i * 0.04) * 0.4 + 0.6;
      ch[i] = (Math.random() * 2 - 1) * mod * 0.35;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1400, t3);
    bp.frequency.linearRampToValueAtTime(2600, t3 + 0.5);
    bp.frequency.linearRampToValueAtTime(1100, t3 + 0.95);
    bp.Q.value = 1.2;

    const nGain = c.createGain();
    nGain.gain.setValueAtTime(0.07, t3);
    nGain.gain.exponentialRampToValueAtTime(0.001, t3 + 0.95);

    src.connect(bp);
    bp.connect(nGain);
    nGain.connect(c.destination);
    src.start(t3);
  }

  // 6. 阴雨夜晚白噪音（循环 + 轻微老式 CRT 低频嗡鸣）
  function startRain() {
    const c = ensureCtx();
    if (!c || rainNodes) return;

    const len = c.sampleRate * 4;
    const buffer = c.createBuffer(1, len, c.sampleRate);
    const output = buffer.getChannelData(0);
    // 粉红噪声近似（比纯白噪更像柔和的窗外夜雨）
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
      b6 = white * 0.115926;
    }

    const noise = c.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1150;

    const masterGain = c.createGain();
    masterGain.gain.value = 0.24;

    noise.connect(lp);
    lp.connect(masterGain);
    masterGain.connect(c.destination);
    noise.start();

    rainNodes = { noise, masterGain };
    rainEnabled = true;
  }

  function stopRain() {
    if (rainNodes) {
      try { rainNodes.noise.stop(); } catch {}
      rainNodes = null;
    }
    rainEnabled = false;
  }

  function toggleRain() {
    if (rainEnabled) {
      stopRain();
    } else {
      startRain();
    }
    return rainEnabled;
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    if (sfxEnabled) playClick();
    return sfxEnabled;
  }

  return {
    playClick,
    playKey,
    playSuccess,
    playError,
    playDialup,
    startRain,
    stopRain,
    toggleRain,
    toggleSfx,
    isRainOn: () => rainEnabled,
    isSfxOn: () => sfxEnabled
  };
})();
