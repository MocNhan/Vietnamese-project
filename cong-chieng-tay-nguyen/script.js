/* ==========================================================================
   Interactive Editorial Enhancements for Cồng Chiêng Tây Nguyên
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initReadingProgress();
  initActiveChapterNav();
  initFontScaler();
  initPrintButton();
  initProvinceAtlas();
  initLifecycleTabs();
  initGongSimulator();
});

/* 1. Reading Progress Bar */
function initReadingProgress() {
  const bar = document.getElementById('readingProgress');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${progress}%`;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* 2. Sticky Chapter Navigation Active State */
function initActiveChapterNav() {
  const links = Array.from(document.querySelectorAll('.chapter-link'));
  const sections = links
    .map((link) => {
      const targetId = link.getAttribute('href');
      return targetId ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          links.forEach((l) => {
            l.classList.toggle('active', l.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* 3. Reader Font Size Controls */
function initFontScaler() {
  const downBtn = document.getElementById('fontDownBtn');
  const upBtn = document.getElementById('fontUpBtn');
  let scale = 1;

  const applyScale = () => {
    document.documentElement.style.setProperty('--article-font-scale', scale.toFixed(2));
  };

  if (downBtn) {
    downBtn.addEventListener('click', () => {
      scale = Math.max(0.85, scale - 0.08);
      applyScale();
    });
  }

  if (upBtn) {
    upBtn.addEventListener('click', () => {
      scale = Math.min(1.28, scale + 0.08);
      applyScale();
    });
  }
}

/* 4. Print Action */
function initPrintButton() {
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}

/* 5. Spatial Atlas (5 Provinces) */
function initProvinceAtlas() {
  const provinceData = {
    kontum: {
      kicker: 'Không gian Bắc Tây Nguyên',
      title: 'Tỉnh Kon Tum',
      desc: 'Một trong năm địa bàn cốt lõi thuộc Không gian văn hóa Cồng chiêng Tây Nguyên (theo phân chia hành chính thời điểm lập hồ sơ di sản), gắn liền với nhà rông và sinh hoạt lễ hội truyền thống của các dân tộc bản địa như Ba Na, Xơ Đăng, Gia Rai.'
    },
    gialai: {
      kicker: 'Không gian Bắc Tây Nguyên',
      title: 'Tỉnh Gia Lai',
      desc: 'Vùng đất lưu giữ nhiều dàn cồng chiêng truyền thống của đồng bào Gia Rai và Ba Na, nơi nghệ thuật hòa tấu đa thanh và các nghi lễ vòng đời như lễ bỏ mả (Pơ thi), lễ mừng lúa mới được duy trì qua nhiều thế hệ.'
    },
    daklak: {
      kicker: 'Không gian Trung tâm Tây Nguyên',
      title: 'Tỉnh Đắk Lắk',
      desc: 'Địa bàn sinh sống lâu đời của cộng đồng người Ê Đê, Mơ Nông bên những ngôi nhà dài truyền thống; tiếng cồng chiêng hiện diện trong nghi lễ cúng bến nước, lễ trưởng thành và sinh hoạt buôn làng.'
    },
    daknong: {
      kicker: 'Không gian Nam Tây Nguyên',
      title: 'Tỉnh Đắk Nông',
      desc: 'Nằm trong vùng phân bố của di sản được UNESCO ghi danh, nơi đồng bào Mơ Nông và các cộng đồng bản địa gìn giữ những bộ chiêng cổ cùng tri thức chỉnh chiêng bằng búa gỗ truyền đời.'
    },
    lamdong: {
      kicker: 'Không gian Nam Tây Nguyên',
      title: 'Tỉnh Lâm Đồng',
      desc: 'Vùng cực Nam của không gian văn hóa cồng chiêng, gắn bó mật thiết với đời sống tinh thần và các nghi lễ chu kỳ mùa màng của đồng bào Cơ Ho, Mạ.'
    }
  };

  const buttons = document.querySelectorAll('#provinceButtons .chip-btn');
  const kickerEl = document.getElementById('provinceKicker');
  const titleEl = document.getElementById('provinceTitle');
  const descEl = document.getElementById('provinceDesc');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.province;
      const item = provinceData[key];
      if (!item) return;

      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      kickerEl.textContent = item.kicker;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
    });
  });
}

/* 6. Lifecycle Rituals Interactive Selector */
function initLifecycleTabs() {
  const rituals = [
    {
      stage: 'Khởi đầu vòng đời • Trẻ sơ sinh',
      title: 'Lễ thổi tai cho trẻ sơ sinh',
      desc: 'Ngay từ những ngày đầu đời, tiếng cồng chiêng đã cất lên trong nghi lễ thổi tai chào đón thành viên mới của gia đình và buôn làng, gửi gắm lời chúc phúc và sự che chở của thần linh đến đứa trẻ.'
    },
    {
      stage: 'Bước ngoặt cá nhân • Tuổi trẻ',
      title: 'Lễ trưởng thành',
      desc: 'Khi người trẻ bước sang độ tuổi trưởng thành, âm thanh cồng chiêng vang lên như lời chứng giám của thần linh và cộng đồng về trách nhiệm, bản lĩnh của một thành viên chính thức trong buôn làng.'
    },
    {
      stage: 'Gắn kết gia đình • Hôn nhân',
      title: 'Lễ cưới truyền thống',
      desc: 'Trong ngày vui kết duyên đôi lứa, dàn cồng chiêng hòa tấu rộn ràng chúc phúc cho cuộc sống mới, đồng thời thắt chặt tình cảm gắn bó giữa hai dòng họ và cộng đồng.'
    },
    {
      stage: 'Chu kỳ mùa màng • Nông nghiệp',
      title: 'Lễ mừng lúa mới',
      desc: 'Sau mùa thu hoạch, cả buôn làng quây quần bên cây nêu và bếp lửa trong âm vang cồng chiêng để tạ ơn thần linh đã ban cho mưa thuận gió hòa, mùa màng bội thu.'
    },
    {
      stage: 'Tri ân thiên nhiên • Sinh hoạt cộng đồng',
      title: 'Lễ cúng bến nước',
      desc: 'Bến nước là mạch sống của buôn làng Tây Nguyên. Tiếng chiêng trong lễ cúng bến nước thể hiện lòng biết ơn đối với nguồn nước và ý thức giữ gìn không gian sinh hoạt chung.'
    },
    {
      stage: 'Khép lại vòng đời • Tâm linh',
      title: 'Lễ bỏ mả (Pơ thi)',
      desc: 'Trong nghi thức Pơ thi tiễn đưa linh hồn người quá cố về thế giới tổ tiên, tiếng cồng chiêng vừa trang nghiêm vừa sâu lắng, hoàn tất hành trình gắn bó trọn vẹn suốt một đời người.'
    }
  ];

  const tabs = document.querySelectorAll('#lifecycleTabs .lifecycle-tab');
  const stageEl = document.getElementById('ritualStage');
  const titleEl = document.getElementById('ritualTitle');
  const descEl = document.getElementById('ritualDesc');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.ritual);
      const item = rituals[idx];
      if (!item) return;

      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      stageEl.textContent = item.stage;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
    });
  });
}

/* 7. Acoustic Gong & Chiêng Simulator (Web Audio API) */
function initGongSimulator() {
  const pads = Array.from(document.querySelectorAll('#gongPads .gong-pad'));
  const toggleBtn = document.getElementById('ensembleToggleBtn');
  const btnIcon = document.getElementById('ensembleBtnIcon');
  const btnLabel = document.getElementById('ensembleBtnLabel');

  if (!pads.length || !toggleBtn) return;

  let audioCtx = null;
  let loopTimer = null;
  let isPlaying = false;
  let stepIndex = 0;

  // Interlocking ensemble pattern demonstrating "mỗi nhạc công chỉ đánh một chiếc"
  const pattern = [0, 2, 4, 1, 3, 5, 2, 4, 0, 3, 5, 1];

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playBronzeTone(baseFreq, hasBoss) {
    ensureAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.28, now + 0.025);
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + (hasBoss ? 2.4 : 1.9));
    masterGain.connect(audioCtx.destination);

    // Metallic overtone ratios characteristic of hammered bronze gongs
    const partials = hasBoss
      ? [
          { ratio: 1, gain: 0.7 },
          { ratio: 1.5, gain: 0.25 },
          { ratio: 2.02, gain: 0.2 },
          { ratio: 2.98, gain: 0.09 }
        ]
      : [
          { ratio: 1, gain: 0.6 },
          { ratio: 1.41, gain: 0.28 },
          { ratio: 2.12, gain: 0.22 },
          { ratio: 3.15, gain: 0.12 }
        ];

    partials.forEach((p) => {
      const osc = audioCtx.createOscillator();
      const partialGain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * p.ratio, now);
      partialGain.gain.setValueAtTime(p.gain, now);

      osc.connect(partialGain);
      partialGain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  }

  function triggerPad(pad) {
    const freq = parseFloat(pad.dataset.freq || '196');
    const hasBoss = pad.dataset.boss === 'true';

    playBronzeTone(freq, hasBoss);

    pad.classList.remove('ringing');
    void pad.offsetWidth; // trigger reflow for repeated strikes
    pad.classList.add('ringing');

    setTimeout(() => {
      pad.classList.remove('ringing');
    }, 340);
  }

  pads.forEach((pad) => {
    pad.addEventListener('click', () => triggerPad(pad));
  });

  function stopEnsemble() {
    isPlaying = false;
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    toggleBtn.classList.remove('is-playing');
    btnIcon.textContent = '▶';
    btnLabel.textContent = 'Nghe hòa tấu cộng đồng';
  }

  function startEnsemble() {
    ensureAudioContext();
    isPlaying = true;
    stepIndex = 0;
    toggleBtn.classList.add('is-playing');
    btnIcon.textContent = '■';
    btnLabel.textContent = 'Dừng hòa tấu';

    const playStep = () => {
      const padIdx = pattern[stepIndex % pattern.length];
      if (pads[padIdx]) {
        triggerPad(pads[padIdx]);
      }
      stepIndex += 1;
    };

    playStep();
    loopTimer = setInterval(playStep, 340);
  }

  toggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopEnsemble();
    } else {
      startEnsemble();
    }
  });
}
