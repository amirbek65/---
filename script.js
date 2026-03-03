// ===================== NAV =====================
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const pg = document.getElementById(id);
    if (pg) { pg.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' }); }
    const nl = document.querySelector(`.nav-link[onclick*="${id}"]`);
    if (nl) nl.classList.add('active');
    if (id === 'game') initGame();
    if (id === 'monuments') initFilter();
    if (id === 'history') initEra();
    setTimeout(checkReveal, 100);
}

function toggleMenu() {
    document.getElementById('mobMenu').classList.toggle('open');
    document.getElementById('mobOverlay').classList.toggle('on');
    document.getElementById('burger').classList.toggle('open');
}

function closeMenu() {
    document.getElementById('mobMenu').classList.remove('open');
    document.getElementById('mobOverlay').classList.remove('on');
    document.getElementById('burger').classList.remove('open');
}

window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('up', window.scrollY > 50);
    checkReveal();
});

// ===================== REVEAL =====================
function checkReveal() {
    document.querySelectorAll('.reveal:not(.vis)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight - 60) el.classList.add('vis');
    });
    document.querySelectorAll('.tli:not(.vis)').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight - 60) el.classList.add('vis');
    });
}

// ===================== STARS CANVAS =====================
function makeStars(canvasId, n) {
    const c = document.getElementById(canvasId);
    if (!c) return;
    const ctx = c.getContext('2d');

    function resize() { c.width = c.offsetWidth;
        c.height = c.offsetHeight;
        draw(); }
    const stars = Array.from({ length: n }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.5 + .3,
        a: Math.random(),
        da: (Math.random() * .4 + .1) * (Math.random() > .5 ? 1 : -1)
    }));

    function draw() {
        ctx.clearRect(0, 0, c.width, c.height);
        stars.forEach(s => {
            s.a = Math.max(.1, Math.min(1, s.a + s.da * .016));
            if (s.a >= 1 || s.a <= .1) s.da *= -1;
            ctx.beginPath();
            ctx.arc(s.x * c.width, s.y * c.height, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${s.a})`;
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize);
}

// ===================== COUNTERS =====================
function animateCounters() {
    document.querySelectorAll('.cnt').forEach(el => {
        if (el.dataset.done) return;
        const target = parseInt(el.dataset.t);
        el.dataset.done = '1';
        let cur = 0;
        const step = target / 60;
        const t = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = Math.floor(cur);
            if (cur >= target) clearInterval(t);
        }, 20);
    });
}

// ===================== ERA FILTER =====================
function initEra() {
    document.querySelectorAll('.era').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.era').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const era = btn.dataset.era;
            document.querySelectorAll('.tli').forEach(item => {
                const show = era === 'all' || item.dataset.era === era;
                item.style.display = show ? 'flex' : 'none';
                if (show) setTimeout(() => item.classList.add('vis'), 80);
            });
        };
    });
}

// ===================== MONUMENT FILTER =====================
function initFilter() {
    document.querySelectorAll('.fb').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.fb').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.f;
            document.querySelectorAll('.mon').forEach(m => {
                m.style.display = (f === 'all' || m.dataset.cat === f) ? 'grid' : 'none';
            });
        };
    });
}

// ===================== QUIZ =====================
const QS = [
    { q: 'В каком году Ичан-Кала внесена в список Всемирного наследия ЮНЕСКО?', opts: ['1985', '1990', '1997', '2001'], a: 1, ex: 'Ичан-Кала включена в список ЮНЕСКО в 1990 году — первый объект в Узбекистане и Центральной Азии.', img: null },
    { q: 'Какова высота крепостных стен Ичан-Калы?', opts: ['3–5 м', '8–10 м', '15 м', '20 м'], a: 1, ex: 'Стены Ичан-Калы достигают 8–10 метров в высоту при толщине 5–6 метров и периметре 6250 м.', img: null },
    { q: 'Кто приказал построить Кальта Минор?', opts: ['Аллакули-хан', 'Мухаммад Амин-хан', 'Пахлаван Махмуд', 'Ислам-Ходжа'], a: 1, ex: 'Кальта Минор начал строить Мухаммад Амин-хан в 1851 году. После его гибели в 1855 году строительство прекратили.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Kalta_Minor_minaret%2C_Khiva.jpg/400px-Kalta_Minor_minaret%2C_Khiva.jpg' },
    { q: 'Сколько деревянных колонн в Джума-мечети?', opts: ['112', '150', '212', '300'], a: 2, ex: 'В Джума-мечети 212 деревянных колонн с уникальной резьбой — ни одна не повторяет другую.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Juma_mosque_Khiva.jpg/400px-Juma_mosque_Khiva.jpg' },
    { q: 'Какую площадь занимает Ичан-Кала?', opts: ['10 га', '16 га', '26 га', '50 га'], a: 2, ex: 'Ичан-Кала занимает около 26 гектаров — прямоугольник примерно 650 × 400 метров.', img: null },
    { q: 'Чей мавзолей является главной святыней Хивы?', opts: ['Аль-Хорезми', 'Ибн Баттуты', 'Пахлавана Махмуда', 'Аллакули-хана'], a: 2, ex: 'Пахлаван Махмуд (1247–1326) — небесный покровитель Хивы: поэт, философ и непобеждённый борец.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Pahlavon_Mahmud_Mausoleum%2C_Khiva.jpg/400px-Pahlavon_Mahmud_Mausoleum%2C_Khiva.jpg' },
    { q: 'Какова высота минарета Ислам-Ходжи?', opts: ['29 м', '44 м', '57 м', '70 м'], a: 2, ex: 'Минарет Ислам-Ходжи — 57 метров, самый высокий в Хиве. Построен в 1908–1910 годах.', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Islam-Khodzha-Minaret.jpg/400px-Islam-Khodzha-Minaret.jpg' },
    { q: 'На какой реке стоит Хива?', opts: ['Сырдарья', 'Зарафшан', 'Амударья', 'Чирчик'], a: 2, ex: 'Хива расположена в Хорезмской долине на берегу Амударьи (древний Оксус).', img: null },
    { q: 'Сколько комнат в дворце Таш-Хаули?', opts: ['50', '100', '163', '250'], a: 2, ex: 'Таш-Хаули — 163 комнаты, 3 главных двора. Строился 8 лет при Аллакули-хане (1830–1838).', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Tash_Hauli_palace_Khiva.jpg/400px-Tash_Hauli_palace_Khiva.jpg' },
    { q: 'Что означает слово «Ичан» в названии Ичан-Кала?', opts: ['Старый', 'Внутренний', 'Золотой', 'Главный'], a: 1, ex: '«Ичан-Кала» переводится с узбекского как «внутренняя крепость» — это историческое ядро Хивы.', img: null }
];

let qCur = 0,
    qScore = 0,
    qAns = false;

function initQuiz() {
    qCur = 0;
    qScore = 0;
    qAns = false;
    document.getElementById('qRes').style.display = 'none';
    document.getElementById('qCard').style.display = 'block';
    document.getElementById('qScore').textContent = '0';
    showQ();
}

function showQ() {
    const q = QS[qCur];
    if (!q) { showResult(); return; }
    document.getElementById('qCur').textContent = qCur + 1;
    document.getElementById('qFill').style.width = `${(qCur / QS.length) * 100}%`;
    document.getElementById('qTxt').textContent = q.q;
    document.getElementById('qFb').textContent = '';
    document.getElementById('qFb').style.color = '';
    const iw = document.getElementById('qImg');
    iw.innerHTML = q.img ? `<img src="${q.img}" alt="" onerror="this.parentElement.style.display='none'" style="width:100%;height:180px;object-fit:cover">` : '';
    const op = document.getElementById('qOpts');
    op.innerHTML = '';
    q.opts.forEach((o, i) => {
        const b = document.createElement('button');
        b.className = 'qopt';
        b.textContent = o;
        b.onclick = () => handleQ(i, b);
        op.appendChild(b);
    });
    qAns = false;
}

function handleQ(idx, btn) {
    if (qAns) return;
    qAns = true;
    const q = QS[qCur];
    document.querySelectorAll('.qopt').forEach((b, i) => {
        b.disabled = true;
        if (i === q.a) b.classList.add('ok');
        else if (i === idx && idx !== q.a) b.classList.add('no');
    });
    if (idx === q.a) {
        qScore++;
        document.getElementById('qFb').textContent = '✓ Верно! ' + q.ex;
        document.getElementById('qFb').style.color = '#6ddf9e';
    } else {
        document.getElementById('qFb').textContent = '✗ Неверно. ' + q.ex;
        document.getElementById('qFb').style.color = '#ff8077';
    }
    document.getElementById('qScore').textContent = qScore;
    setTimeout(() => { qCur++;
        qCur >= QS.length ? showResult() : showQ(); }, 2200);
}

function showResult() {
    document.getElementById('qCard').style.display = 'none';
    document.getElementById('qRes').style.display = 'block';
    document.getElementById('qFill').style.width = '100%';
    const p = (qScore / QS.length) * 100;
    const data = p >= 90 ? ['⭐⭐⭐⭐⭐', 'Эксперт по Ичан-Кале!', 'Блестящий результат — Хива вами гордится!'] :
        p >= 70 ? ['⭐⭐⭐⭐', 'Отлично!', 'Вы хорошо знаете историю крепости!'] :
        p >= 50 ? ['⭐⭐⭐', 'Неплохо!', 'Изучите материалы ещё раз и попробуйте снова.'] :
        ['⭐⭐', 'Продолжайте!', 'Прочитайте страницы «История» и «Памятники» и повторите!'];
    document.getElementById('rStars').textContent = data[0];
    document.getElementById('rTitle').textContent = data[1];
    document.getElementById('rText').textContent = data[2];
    document.getElementById('rScore').textContent = `${qScore}/${QS.length}`;
}

function restartQuiz() { initQuiz(); }

// ===================== MATCH =====================
const MD = [
    { m: 'Джума-мечеть основана', y: 'X век', id: 1 },
    { m: 'Куня-Арк построен', y: '1686', id: 2 },
    { m: 'Таш-Хаули возведён', y: '1830–38', id: 3 },
    { m: 'Кальта Минор начат', y: '1851', id: 4 },
    { m: 'Минарет Ислам-Ходжи', y: '1908–10', id: 5 },
    { m: 'ЮНЕСКО — мировое наследие', y: '1990', id: 6 }
];
let selM = null,
    matchSc = 0;

function initMatch() {
    selM = null;
    matchSc = 0;
    document.getElementById('mScore').textContent = '0';
    document.getElementById('mRes').textContent = '';
    renderMatch();
}

function renderMatch() {
    const sh1 = [...MD].sort(() => Math.random() - .5);
    const sh2 = [...MD].sort(() => Math.random() - .5);
    document.getElementById('mBd').innerHTML = `
    <div class="mcol">${sh1.map(m => `<div class="mi mn" data-id="${m.id}" data-t="m" onclick="clickM(this)">${m.m}</div>`).join('')}</div>
    <div class="mcol">${sh2.map(m => `<div class="mi yr" data-id="${m.id}" data-t="y" onclick="clickM(this)">${m.y}</div>`).join('')}</div>`;
}

function clickM(el) {
  if (el.classList.contains('ok')) return;
  const t = el.dataset.t, id = +el.dataset.id;
  if (t === 'm') {
    document.querySelectorAll('.mi.mn.sel').forEach(e => e.classList.remove('sel'));
    el.classList.add('sel'); selM = id;
  } else if (t === 'y' && selM !== null) {
    if (selM === id) {
      matchSc++;
      document.querySelectorAll(`.mi[data-id="${id}"]`).forEach(e => { e.classList.remove('sel'); e.classList.add('ok'); });
      document.getElementById('mScore').textContent = matchSc;
      selM = null;
      if (matchSc === MD.length) document.getElementById('mRes').textContent = '🎉 Все верно! Отличный результат!';
    } else {
      document.querySelectorAll('.mi.mn.sel').forEach(e => { e.classList.add('no'); setTimeout(() => e.classList.remove('no', 'sel'), 700); });
      el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 700);
      selM = null;
    }
  }
}
function restartMatch() { initMatch(); }

// ===================== TIMELINE GAME =====================
const TL = [
  { e: 'Первые поселения в Хорезмской долине', y: 'VI в. до н.э.', o: 1 },
  { e: 'Ибн Баттута посещает Хиву', y: 'XIV в.', o: 2 },
  { e: 'Хива становится столицей Ханства', y: '1598', o: 3 },
  { e: 'Построен Куня-Арк', y: '1686', o: 4 },
  { e: 'Возведён дворец Таш-Хаули', y: '1830', o: 5 },
  { e: 'Россия захватывает Хиву', y: '1873', o: 6 },
  { e: 'Заповедник основан', y: '1968', o: 7 },
  { e: 'Ичан-Кала — объект ЮНЕСКО', y: '1990', o: 8 }
];
let tlAtt = 0, tlCor = 0, dragEl = null;

function initTl() {
  tlAtt = 0; tlCor = 0;
  document.getElementById('tlAtt').textContent = '0';
  document.getElementById('tlCor').textContent = '0';
  document.getElementById('tlFb').textContent = '';
  renderTl();
}

function renderTl() {
  const sh = [...TL].sort(() => Math.random() - .5);
  document.getElementById('tlList').innerHTML = sh.map(e =>
    `<div class="tli-item" draggable="true" data-o="${e.o}">
      <span class="drag-h">⠿</span>
      <span class="tli-yr">${e.y}</span>
      <span>${e.e}</span>
    </div>`).join('');
  addDrag();
}

function addDrag() {
  const items = document.querySelectorAll('.tli-item');
  items.forEach(item => {
    item.addEventListener('dragstart', e => { dragEl = item; item.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
    item.addEventListener('dragend', () => { item.classList.remove('dragging'); dragEl = null; });
    item.addEventListener('dragover', e => {
      e.preventDefault();
      const list = document.getElementById('tlList');
      const after = getAfter(list, e.clientY);
      after ? list.insertBefore(dragEl, after) : list.appendChild(dragEl);
    });
  });
}

function getAfter(container, y) {
  const els = [...container.querySelectorAll('.tli-item:not(.dragging)')];
  return els.reduce((cl, el) => {
    const box = el.getBoundingClientRect();
    const off = y - box.top - box.height / 2;
    return off < 0 && off > cl.offset ? { offset: off, element: el } : cl;
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function checkTl() {
  const items = document.querySelectorAll('.tli-item');
  tlAtt++;
  document.getElementById('tlAtt').textContent = tlAtt;
  let cor = 0;
  items.forEach((item, idx) => {
    item.classList.remove('cp', 'wp');
    if (+item.dataset.o === idx + 1) { item.classList.add('cp'); cor++; }
    else item.classList.add('wp');
  });
  tlCor = cor;
  document.getElementById('tlCor').textContent = cor;
  const fb = document.getElementById('tlFb');
  if (cor === TL.length) { fb.textContent = '🎉 Отлично! Всё в правильном порядке!'; fb.style.color = '#6ddf9e'; }
  else { fb.textContent = `${cor}/${TL.length} верно. Попробуйте ещё раз!`; fb.style.color = '#c9a84c'; }
}
function restartTl() { initTl(); }

// ===================== GAME INIT =====================
function initGame() {
  document.querySelectorAll('.gt').forEach(t => {
    t.onclick = () => {
      document.querySelectorAll('.gt').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.gp').forEach(p => p.classList.remove('active'));
      t.classList.add('active');
      document.getElementById(t.dataset.g + 'Game').classList.add('active');
    };
  });
  initQuiz(); initMatch(); initTl();
  makeStars('gameC', 60);
}

// ===================== BOOT =====================
document.addEventListener('DOMContentLoaded', () => {
  makeStars('starsC', 130);
  showPage('home');

  // Counters on stats visible
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) {
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(statsBar);
  }

  // Timeline items
  setTimeout(() => {
    document.querySelectorAll('.tli').forEach((el, i) => {
      setTimeout(() => el.classList.add('vis'), i * 80);
    });
    checkReveal();
  }, 300);

  // Card hover glow
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.background = `radial-gradient(circle at ${e.clientX-r.left}px ${e.clientY-r.top}px, rgba(201,168,76,.06) 0%, #1f1305 60%)`;
    });
    card.addEventListener('mouseleave', () => { card.style.background = ''; });
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    const pages = ['home', 'history', 'monuments', 'game'];
    const cur = document.querySelector('.page.active')?.id;
    const i = pages.indexOf(cur);
    if (e.key === 'ArrowRight' && i < pages.length - 1) showPage(pages[i + 1]);
    if (e.key === 'ArrowLeft' && i > 0) showPage(pages[i - 1]);
  });
});