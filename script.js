/**
 * Islamic Birthday Wish — Personalization & Interactions
 * Edit the CONFIG object below to personalize names and date in seconds.
 */
const CONFIG = {
  wifeName: 'আমার প্রিয় স্ত্রী। আমার জান্নাতের পথচলার সঙ্গী।', // Example: 'আমার প্রিয়তমা ফাতিমা'
  husbandSignature: '— ভালোবাসা ও দোয়ায়, তোমার জীবনসঙ্গী', // Example: '— তোমার জীবনসঙ্গী, রাফি'
  birthdayDate: '২৮ ডিসেম্বর',
  // Exact unlock date/time (Bangladesh Standard Time +06:00).
  // Tip: Add ?preview=open to the URL to bypass the waiting screen while testing.
  unlockDate: '2026-12-28T00:00:00+06:00',
  // Optional: Drop any halal nasheed MP3 in this folder and set audioSrc: 'nasheed.mp3'.
  // Leave empty ('') to play the built-in romantic Happy Birthday music-box immediately with zero delay.
  audioSrc: '',
  audioVolume: 0.75,
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Apply personalization
function applyConfig() {
  const coverDate = document.getElementById('coverDate');
  const heroDate = document.getElementById('heroDate');
  const introDate = document.getElementById('introDate');
  const wifeGreeting = document.getElementById('wifeGreeting');
  const husbandSignature = document.getElementById('husbandSignature');

  if (coverDate) coverDate.textContent = CONFIG.birthdayDate;
  if (heroDate) heroDate.textContent = CONFIG.birthdayDate;
  if (introDate) introDate.textContent = CONFIG.birthdayDate;
  if (wifeGreeting) wifeGreeting.textContent = CONFIG.wifeName;
  if (husbandSignature) husbandSignature.textContent = CONFIG.husbandSignature;
}

// Romantic rose & golden sparkle shower (respects reduced-motion)
function spawnSparkles(count = 16) {
  if (prefersReducedMotion.matches) return;

  const layer = document.getElementById('sparkleLayer');
  if (!layer) return;

  const symbols = ['🌹', '🌹', '🌹', '🌹', '✨', '🌹', '💛', '🌹', '✦'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle-particle';
    el.textContent = symbols[i % symbols.length];
    el.style.left = `${8 + Math.random() * 84}%`;
    el.style.top = `${48 + Math.random() * 42}%`;
    el.style.animationDelay = `${Math.random() * 0.55}s`;
    el.style.fontSize = `${1.05 + Math.random() * 0.75}rem`;
    layer.appendChild(el);

    el.addEventListener('animationend', () => el.remove(), { once: true });
    // Safety cleanup if animation doesn't fire
    setTimeout(() => el.remove(), 2700);
  }
}

// Cover open interaction
function initCover(audioController) {
  const coverScreen = document.getElementById('coverScreen');
  const openBtn = document.getElementById('openLetterBtn');
  const mainContent = document.getElementById('mainContent');

  if (!coverScreen || !openBtn) return;

  openBtn.addEventListener('click', () => {
    coverScreen.classList.add('is-opened');
    coverScreen.setAttribute('aria-hidden', 'true');
    window.scrollTo({ top: 0, behavior: 'instant' });
    spawnSparkles(16);

    if (audioController) {
      audioController.play();
    }

    if (mainContent) {
      mainContent.focus({ preventScroll: true });
    }
  });
}

// Interactive Ameen button
function initAmeenButton() {
  const ameenBtn = document.getElementById('ameenBtn');
  const ameenResponse = document.getElementById('ameenResponse');
  if (!ameenBtn || !ameenResponse) return;

  let ameenCount = 0;
  const messages = [
    'আমিন ইয়া রব্বাল আলামিন 🤲 আল্লাহ আমাদের প্রতিটি দোয়া কবুল করুন।',
    'মাশাআল্লাহ! আল্লাহ তোমাকে দুনিয়া ও আখিরাতে চিরসুখী রাখুন। 💛',
    'বারাকাল্লাহু ফিক — জান্নাতুল ফেরদাউসেও আমাদের একসঙ্গে রাখুন। 🌹',
  ];

  ameenBtn.addEventListener('click', () => {
    const msg = messages[ameenCount % messages.length];
    ameenCount += 1;
    ameenResponse.textContent = msg;
    spawnSparkles(12);
  });
}

// Interactive 3 Glowing Lantern Wishes
function initLanternWishes() {
  const buttons = Array.from(document.querySelectorAll('.lantern-wish-btn'));
  const box = document.getElementById('lanternRevealBox');
  const heading = document.getElementById('lanternRevealHeading');
  const text = document.getElementById('lanternRevealText');
  const allDone = document.getElementById('lanternAllDone');

  if (!buttons.length || !box || !heading || !text) return;

  const wishes = [
    {
      title: '😊 তোমার হাসি — আমার প্রশান্তি',
      body: 'তোমার হাসি আমার সারা দিনের ক্লান্তি দূর করে দেয়। আলহামদুলিল্লাহ—মহান আল্লাহ যেন তোমার এই পবিত্র হাসি সারাজীবন অটুট রাখেন।',
    },
    {
      title: '🤍 তোমার ধৈর্য — আমার শক্তি',
      body: 'জীবনের প্রতিটি কঠিন মুহূর্তে তোমার ধৈর্য আর ভালোবাসা আমাকে নতুন শক্তি দেয়। আল্লাহ তোমাকে দুনিয়া ও আখিরাতে উত্তম প্রতিদান দান করুন।',
    },
    {
      title: '🌙 তোমার দ্বীনদারি — আমার সবচেয়ে বড় নেয়ামত',
      body: 'তোমার ঈমান, পর্দা ও আল্লাহর প্রতি ভালোবাসা আমার জীবনের সবচেয়ে বড় আশীর্বাদ। আল্লাহ আমাদের একসঙ্গে জান্নাতুল ফেরদাউস দান করুন।',
    },
    {
      title: '🤲 দ্বীনের পথে তোমার চেষ্টা ও যত্ন',
      body: 'তুমি আমাকে ইসলামের পথে আরও ভালো মানুষ করে গড়ে তোলার জন্য কত চেষ্টা করো, আর আমার ব্যক্তিগত ছোট-বড় প্রতিটি বিষয়ে এত ভালোবাসা নিয়ে খেয়াল রাখো! আলহামদুলিল্লাহ—আল্লাহ যেন তোমার এই প্রতিটি ভালোবাসা ও চেষ্টাকে সদকায়ে জারিয়া হিসেবে কবুল করে নেন।',
    },
    {
      title: '❤️ তোমার অসীম ভালোবাসা ও অনুগত্য',
      body: 'তুমি আমাকে কতটা ভালোবাসো আর আমার প্রতি কতটা অনুগত, তা আমি প্রতিটি মুহূর্তে অনুভব করি। ব্যস্ততার কারণে তোমাকে পর্যাপ্ত সময় দিতে পারি না বলে তোমার মন খারাপ হয়—এর জন্য আমি সত্যিই দুঃখিত, প্রিয়তমা। তুমি আমাকে ছাড়া একটি দিনও ভাবতে পারো না, ঠিক তেমনি আমার পুরো পৃথিবীটাও তোমাকে ঘিরেই। আল্লাহ যেন আমাদের আজীবন একসঙ্গে রাখেন।',
    },
    {
      title: '🤍 তোমার উদার ও ক্ষমাশীল মন',
      body: 'আমার যখন রাগ ওঠে, তখন না বুঝেই তোমাকে অনেক কষ্টদায়ক কথা বলে ফেলি—তারপরও তুমি সবসময় উদার মনে আমাকে ক্ষমা করে দাও। আমার প্রতিটি ভুল ও কটু কথার জন্য মন থেকে ক্ষমা চাইছি, প্রিয়তমা। আল্লাহ যেন তোমাকে তোমার এই বিশাল ক্ষমাশীল হৃদয়ের জন্য জান্নাতুল ফেরদাউসের সর্বোচ্চ মর্যাদা দান করেন।',
    },
  ];

  const opened = new Set();

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.lantern);
      const wish = wishes[idx];
      if (!wish) return;

      opened.add(idx);
      btn.classList.add('is-lit');
      btn.setAttribute('aria-pressed', 'true');

      buttons.forEach((b) => b.classList.toggle('is-selected', b === btn));

      heading.textContent = wish.title;
      text.textContent = wish.body;

      box.classList.remove('is-pop');
      void box.offsetWidth;
      box.classList.add('is-pop');

      spawnSparkles(14);

      if (opened.size === wishes.length && allDone) {
        allDone.textContent = '✨ আলহামদুলিল্লাহ! ছয়টি লণ্ঠনই জ্বালিয়েছো — তুমি আমার জীবনের সেরা নেয়ামত ❤️';
      }
    });
  });
}

// Native dialog for handcrafted 5 Promises & Keepsake Card
function initCardDialog() {
  const dialog = document.getElementById('cardDialog');
  const openBtn = document.getElementById('viewCardBtn');
  const closeBtn = document.getElementById('closeDialogBtn');
  const saveHeartBtn = document.getElementById('saveHeartBtn');
  const saveHeartMsg = document.getElementById('saveHeartMsg');

  if (!dialog || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', () => {
    dialog.showModal();
    spawnSparkles(10);
  });

  closeBtn.addEventListener('click', () => dialog.close());

  // Light dismiss on backdrop click
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  if (saveHeartBtn && saveHeartMsg) {
    saveHeartBtn.addEventListener('click', () => {
      saveHeartMsg.textContent = '✨ ভালোবাসা ও দোয়ায় চিরদিনের জন্য সংরক্ষিত হলো 🌹';
      spawnSparkles(22);
    });
  }
}

// Part-by-Part Animated Story Controller (Click + Swipe + Dots)
function initStoryStepper() {
  const slides = Array.from(document.querySelectorAll('.story-slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const nextBtnLabel = document.getElementById('nextBtnLabel');
  const nextBtnIcon = document.getElementById('nextBtnIcon');
  const stepCounter = document.getElementById('stepCounter');
  const stepDotsWrap = document.getElementById('stepDots');
  const stage = document.getElementById('slidesStage');

  if (!slides.length || !prevBtn || !nextBtn || !stepDotsWrap) return;

  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const toBn = (num) => String(num).replace(/\d/g, (d) => bnDigits[Number(d)]);

  let current = 0;
  let isAnimating = false;

  // Build progress dots
  const dots = slides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'step-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `অংশ ${toBn(idx + 1)}`);
    dot.addEventListener('click', () => goTo(idx));
    stepDotsWrap.appendChild(dot);
    return dot;
  });

  function updateControls() {
    if (stepCounter) {
      stepCounter.textContent = `${toBn(current + 1)} / ${toBn(slides.length)}`;
    }

    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === current);
      dot.classList.toggle('is-visited', idx < current);
      dot.setAttribute('aria-selected', idx === current ? 'true' : 'false');
    });

    prevBtn.classList.toggle('is-hidden', current === 0);

    if (current === slides.length - 1) {
      if (nextBtnLabel) nextBtnLabel.textContent = 'আবার দেখুন';
      if (nextBtnIcon) nextBtnIcon.textContent = '↺';
    } else if (current === slides.length - 2) {
      if (nextBtnLabel) nextBtnLabel.textContent = 'শেষ বার্তা';
      if (nextBtnIcon) nextBtnIcon.textContent = '❤️';
    } else {
      if (nextBtnLabel) nextBtnLabel.textContent = 'পরবর্তী';
      if (nextBtnIcon) nextBtnIcon.textContent = '→';
    }
  }

  function goTo(targetIndex) {
    if (isAnimating || targetIndex === current || targetIndex < 0 || targetIndex >= slides.length) {
      return;
    }

    const direction = targetIndex > current ? 'next' : 'prev';
    const outgoing = slides[current];
    const incoming = slides[targetIndex];

    current = targetIndex;
    updateControls();

    // Instant switch if reduced motion is enabled
    if (prefersReducedMotion.matches) {
      outgoing.classList.remove('is-active');
      outgoing.hidden = true;
      incoming.hidden = false;
      incoming.classList.add('is-active');
      return;
    }

    isAnimating = true;
    const leaveClass = direction === 'next' ? 'leave-next' : 'leave-prev';
    const enterClass = direction === 'next' ? 'enter-next' : 'enter-prev';

    outgoing.classList.remove('is-active', 'enter-next', 'enter-prev');
    outgoing.classList.add(leaveClass);

    incoming.hidden = false;
    incoming.classList.remove('leave-next', 'leave-prev');
    incoming.classList.add('is-active', enterClass);

    // Romantic rose shower on every Next / Previous card switch (extra big burst on Finale)
    if (current === slides.length - 1) {
      spawnSparkles(26);
    } else {
      spawnSparkles(15);
    }

    setTimeout(() => {
      outgoing.hidden = true;
      outgoing.classList.remove(leaveClass);
      incoming.classList.remove(enterClass);
      isAnimating = false;
    }, 660);
  }

  prevBtn.addEventListener('click', () => {
    if (current > 0) goTo(current - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (current < slides.length - 1) {
      goTo(current + 1);
    } else {
      goTo(0);
    }
  });

  // Natural phone touch swipe left / right
  if (stage) {
    let touchStartX = 0;
    let touchStartY = 0;

    stage.addEventListener('touchstart', (e) => {
      const t = e.changedTouches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;

      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0 && current < slides.length - 1) {
          goTo(current + 1);
        } else if (dx > 0 && current > 0) {
          goTo(current - 1);
        }
      }
    }, { passive: true });
  }

  updateControls();
}

// Background Islamic Birthday Audio Controller
// Plays custom MP3 if CONFIG.audioSrc exists; otherwise plays a rich, romantic
// music-box & harp "Happy Birthday" arrangement with warm reverb and gentle duff pulse.
function createAudioController() {
  const audioEl = document.getElementById('bgAudio');

  let isPlaying = false;
  let phraseStarted = false;
  let wasPlayingBeforeHide = false;
  let mode = 'auto'; // 'file' | 'synth' | 'auto'
  let audioCtx = null;
  let masterGain = null;
  let dryGain = null;
  let wetGain = null;
  let loopTimer = null;
  let scheduledTimers = [];

  const NOTE = {
    F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, Bb5: 932.33,
    C6: 1046.5,
  };

  // 1 beat = 0.62s (~97 BPM, gentle romantic waltz)
  const BEAT = 0.62;

  // "Happy Birthday" in F Major + dreamy 4-bar romantic interlude (total: 38 beats)
  const MELODY = [
    // "Happy birthday to you"
    [0.0, NOTE.C5, 0.72], [0.75, NOTE.C5, 0.25],
    [1.0, NOTE.D5, 1.0], [2.0, NOTE.C5, 1.0], [3.0, NOTE.F5, 1.0],
    [4.0, NOTE.E5, 2.0],
    // "Happy birthday to you"
    [6.0, NOTE.C5, 0.72], [6.75, NOTE.C5, 0.25],
    [7.0, NOTE.D5, 1.0], [8.0, NOTE.C5, 1.0], [9.0, NOTE.G5, 1.0],
    [10.0, NOTE.F5, 2.0],
    // "Happy birthday dear..."
    [12.0, NOTE.C5, 0.72], [12.75, NOTE.C5, 0.25],
    [13.0, NOTE.C6, 1.0], [14.0, NOTE.A5, 1.0], [15.0, NOTE.F5, 1.0],
    [16.0, NOTE.E5, 1.0], [17.0, NOTE.D5, 1.0],
    // "Happy birthday to you"
    [18.0, NOTE.Bb5, 0.72], [18.75, NOTE.Bb5, 0.25],
    [19.0, NOTE.A5, 1.0], [20.0, NOTE.F5, 1.0], [21.0, NOTE.G5, 1.0],
    [22.0, NOTE.F5, 3.0],
    // Gentle romantic interlude before looping
    [26.0, NOTE.A5, 1.5], [27.5, NOTE.G5, 0.5], [28.0, NOTE.F5, 1.0],
    [29.0, NOTE.D5, 1.5], [30.5, NOTE.F5, 0.5], [31.0, NOTE.A5, 1.0],
    [32.0, NOTE.G5, 1.5], [33.5, NOTE.F5, 0.5], [34.0, NOTE.E5, 1.0],
    [35.0, NOTE.F5, 2.8],
  ];

  // Warm harp / pad chord progression aligned with each bar (startBeat, notes[], durationBeats)
  const CHORDS = [
    [1.0, [NOTE.F3, NOTE.C4, NOTE.F4, NOTE.A4], 3.0],
    [4.0, [NOTE.G3, NOTE.C4, NOTE.E4, NOTE.G4], 3.0],
    [7.0, [NOTE.G3, NOTE.C4, NOTE.E4, NOTE.Bb4], 3.0],
    [10.0, [NOTE.F3, NOTE.C4, NOTE.F4, NOTE.A4], 3.0],
    [13.0, [NOTE.F3, NOTE.C4, NOTE.F4, NOTE.A4], 3.0],
    [16.0, [NOTE.Bb3, NOTE.D4, NOTE.F4, NOTE.Bb4], 3.0],
    [19.0, [NOTE.F3, NOTE.C4, NOTE.A4], 2.0],
    [21.0, [NOTE.G3, NOTE.C4, NOTE.E4, NOTE.G4], 1.0],
    [22.0, [NOTE.F3, NOTE.C4, NOTE.F4, NOTE.A4], 4.0],
    // Interlude chords (Dm7 -> Bbmaj7 -> C7 -> Fmaj7)
    [26.0, [NOTE.A3, NOTE.D4, NOTE.F4, NOTE.C5], 3.0],
    [29.0, [NOTE.Bb3, NOTE.D4, NOTE.F4, NOTE.A4], 3.0],
    [32.0, [NOTE.G3, NOTE.C4, NOTE.E4, NOTE.Bb4], 3.0],
    [35.0, [NOTE.F3, NOTE.C4, NOTE.E4, NOTE.A4], 3.0],
  ];

  const TOTAL_BEATS = 38.5;

  // Generate a soft warm stereo hall impulse response for lush reverb
  function createReverbImpulse(ctx, seconds = 2.2, decay = 2.6) {
    const length = Math.floor(ctx.sampleRate * seconds);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  // Celesta / Music-box bell note (bright, sweet, crystal-clear on phone speakers)
  function playMusicBoxNote(freq, startTime, durationSec) {
    if (!audioCtx || !dryGain || !wetGain) return;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const osc3 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, startTime);

    const g2 = audioCtx.createGain();
    g2.gain.value = 0.18;
    const g3 = audioCtx.createGain();
    g3.gain.value = 0.06;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3400, startTime);
    filter.frequency.exponentialRampToValueAtTime(1200, startTime + durationSec + 0.6);

    const release = Math.max(1.1, durationSec + 0.55);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.24, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.06, startTime + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + release);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);

    filter.connect(gain);
    gain.connect(dryGain);
    gain.connect(wetGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(startTime + release + 0.05);
    osc2.stop(startTime + release + 0.05);
    osc3.stop(startTime + release + 0.05);
  }

  // Gentle arpeggiated harp chord + soft warm pad
  function playHarpChord(notes, startTime, durationSec) {
    if (!audioCtx || !dryGain || !wetGain) return;

    notes.forEach((freq, idx) => {
      const t = startTime + idx * 0.09;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, t);

      const rel = Math.max(1.2, durationSec);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + rel);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(dryGain);
      gain.connect(wetGain);

      osc.start(t);
      osc.stop(t + rel + 0.05);
    });
  }

  // Subtle soft duff waltz accent on bar downbeats
  function playSoftDuff(startTime) {
    if (!audioCtx || !dryGain) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, startTime);
    osc.frequency.exponentialRampToValueAtTime(62, startTime + 0.18);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.09, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.28);

    osc.connect(gain);
    gain.connect(dryGain);
    osc.start(startTime);
    osc.stop(startTime + 0.3);
  }

  function clearSynthSchedule() {
    clearTimeout(loopTimer);
    loopTimer = null;
    scheduledTimers.forEach((id) => clearTimeout(id));
    scheduledTimers = [];
  }

  function schedulePhrase() {
    if (!audioCtx || !isPlaying) return;

    const baseTime = audioCtx.currentTime + 0.08;

    MELODY.forEach(([beat, freq, durBeats]) => {
      playMusicBoxNote(freq, baseTime + beat * BEAT, durBeats * BEAT);
    });

    CHORDS.forEach(([beat, notes, durBeats]) => {
      playHarpChord(notes, baseTime + beat * BEAT, durBeats * BEAT);
      playSoftDuff(baseTime + beat * BEAT);
    });

    loopTimer = setTimeout(() => {
      if (isPlaying) schedulePhrase();
    }, TOTAL_BEATS * BEAT * 1000);
  }

  function ensurePhraseRunning() {
    if (!audioCtx || audioCtx.state !== 'running' || !isPlaying || phraseStarted) return;
    phraseStarted = true;
    clearSynthSchedule();
    schedulePhrase();
  }

  function startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = CONFIG.audioVolume;
      masterGain.connect(audioCtx.destination);

      dryGain = audioCtx.createGain();
      dryGain.gain.value = 0.85;
      dryGain.connect(masterGain);

      const convolver = audioCtx.createConvolver();
      convolver.buffer = createReverbImpulse(audioCtx, 1.8, 2.6);
      wetGain = audioCtx.createGain();
      wetGain.gain.value = 0.35;
      wetGain.connect(convolver);
      convolver.connect(masterGain);

      // Start scheduling the exact moment the browser unlocks the AudioContext
      audioCtx.onstatechange = () => {
        if (audioCtx && audioCtx.state === 'running') {
          ensurePhraseRunning();
        }
      };
    }

    mode = 'synth';
    isPlaying = true;

    if (audioCtx.state === 'running') {
      ensurePhraseRunning();
      return true;
    }

    const resumePromise = audioCtx.resume();
    if (resumePromise && typeof resumePromise.then === 'function') {
      resumePromise
        .then(() => {
          ensurePhraseRunning();
        })
        .catch(() => {});
    }
    return false;
  }

  function stopSynth() {
    clearSynthSchedule();
    phraseStarted = false;
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend();
    }
  }

  function play() {
    // If a custom MP3 is configured, start it synchronously inside the user gesture
    if (mode !== 'synth' && audioEl && CONFIG.audioSrc) {
      if (!audioEl.getAttribute('src')) {
        audioEl.setAttribute('src', CONFIG.audioSrc);
      }
      audioEl.volume = CONFIG.audioVolume;
      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          mode = 'file';
          isPlaying = true;
        }).catch(() => {
          startSynth();
        });
      }
      return;
    }

    // Start built-in Happy Birthday music-box synchronously inside the user gesture
    startSynth();
  }

  function pause() {
    if (!isPlaying) return;
    isPlaying = false;
    if (mode === 'file' && audioEl) {
      audioEl.pause();
    } else {
      stopSynth();
    }
  }

  // Unlock audio synchronously on ANY user interaction (iOS Safari needs touchend/click)
  const unlock = () => {
    play();
    if ((mode === 'synth' && audioCtx && audioCtx.state === 'running' && phraseStarted) || mode === 'file') {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('touchend', unlock);
      window.removeEventListener('click', unlock);
      window.removeEventListener('keydown', unlock);
    }
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });
  window.addEventListener('touchend', unlock, { passive: true });
  window.addEventListener('click', unlock);
  window.addEventListener('keydown', unlock);

  // Pause when phone screen locks / tab is backgrounded, resume when returning
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      wasPlayingBeforeHide = isPlaying;
      if (isPlaying) pause();
    } else if (wasPlayingBeforeHide) {
      play();
    }
  });

  return { play, pause };
}

// Gentle Winter Snowfall Animation (60fps, mobile-optimized, DPR-aware)
function initSnowfall() {
  if (prefersReducedMotion.matches) return;

  const canvas = document.getElementById('snowCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  function createFlake(randomY = false) {
    const depth = Math.random(); // 0 = far/small, 1 = near/larger
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10 - Math.random() * 40,
      radius: 1.1 + depth * 2.4,
      speedY: 0.35 + depth * 0.95,
      driftAmp: 0.25 + depth * 0.65,
      driftFreq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + depth * 0.55,
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep flake count gentle and battery-friendly on phones
    const targetCount = Math.min(65, Math.max(32, Math.floor((width * height) / 14000)));
    if (flakes.length === 0) {
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    } else if (flakes.length < targetCount) {
      while (flakes.length < targetCount) flakes.push(createFlake(true));
    } else if (flakes.length > targetCount) {
      flakes.length = targetCount;
    }
  }

  function tick() {
    if (document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += f.driftFreq;
      f.y += f.speedY;
      f.x += Math.sin(f.phase) * f.driftAmp;

      if (f.y > height + 10) {
        flakes[i] = createFlake(false);
        continue;
      }
      if (f.x < -10) f.x = width + 10;
      if (f.x > width + 10) f.x = -10;

      // Soft glowing snowflake visible on both dark emerald and light parchment
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 252, 245, ${f.alpha})`;
      ctx.shadowColor = 'rgba(190, 155, 95, 0.35)';
      ctx.shadowBlur = f.radius * 2.2;
      ctx.fill();
    }

    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  resize();
  start();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });
}

// Suspenseful Countdown Waiting Screen (locks gift until CONFIG.unlockDate)
function initWaitingScreen() {
  const waitingScreen = document.getElementById('waitingScreen');
  if (!waitingScreen) return;

  const params = new URLSearchParams(window.location.search);
  const bypassPreview = params.get('preview') === 'open';
  const targetMs = Date.parse(CONFIG.unlockDate);

  if (bypassPreview || Number.isNaN(targetMs) || Date.now() >= targetMs) {
    waitingScreen.hidden = true;
    return;
  }

  waitingScreen.hidden = false;

  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');
  const secBox = cdSeconds ? cdSeconds.closest('.time-box-sec') : null;
  const whisperEl = document.getElementById('waitingWhisper');

  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const toBnPad = (n) =>
    String(Math.max(0, n))
      .padStart(2, '0')
      .replace(/\d/g, (d) => bnDigits[Number(d)]);

  const whispers = [
    'তোমার হাসির জন্যই এই ছোট্ট আয়োজন... 🌹',
    'মহান আল্লাহর কাছে তোমার জন্য অশেষ দোয়া... 🤲',
    'সময় গড়িয়ে আসছে... চমকটা খুলবে ঠিক রাত ১২টায় ✨',
    'আমার জান্নাতের পথচলার সঙ্গীর জন্য বিশেষ একটি চিঠি ❤️',
  ];
  let whisperIdx = 0;

  const whisperTimer = setInterval(() => {
    if (!whisperEl) return;
    whisperEl.classList.add('is-fading');
    setTimeout(() => {
      whisperIdx = (whisperIdx + 1) % whispers.length;
      whisperEl.textContent = whispers[whisperIdx];
      whisperEl.classList.remove('is-fading');
    }, 450);
  }, 4800);

  let timerId = null;

  function unlockGift() {
    clearInterval(timerId);
    clearInterval(whisperTimer);
    spawnSparkles(24);
    waitingScreen.classList.add('is-unlocked');
    waitingScreen.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      waitingScreen.hidden = true;
    }, 900);
  }

  function updateCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (cdDays) cdDays.textContent = '০০';
      if (cdHours) cdHours.textContent = '০০';
      if (cdMinutes) cdMinutes.textContent = '০০';
      if (cdSeconds) cdSeconds.textContent = '০০';
      unlockGift();
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    if (cdDays) cdDays.textContent = toBnPad(days);
    if (cdHours) cdHours.textContent = toBnPad(hours);
    if (cdMinutes) cdMinutes.textContent = toBnPad(minutes);
    if (cdSeconds) cdSeconds.textContent = toBnPad(seconds);

    if (secBox && !prefersReducedMotion.matches) {
      secBox.classList.remove('is-ticking');
      // Force reflow so the subtle pulse replays each second
      void secBox.offsetWidth;
      secBox.classList.add('is-ticking');
    }
  }

  updateCountdown();
  timerId = setInterval(updateCountdown, 1000);
}

// Register Service Worker for full offline caching (HTML, CSS, JS, fonts, card image, audio)
function initOfflineCache() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Service workers require HTTPS or localhost; fail silently on file://
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initOfflineCache();
  initWaitingScreen();
  const audioController = createAudioController();
  initSnowfall();
  initCover(audioController);
  initStoryStepper();
  initLanternWishes();
  initAmeenButton();
  initCardDialog();
});
