/* SparkCrate Landing Page — Cursor-Style Automated Desktop UI Showcases */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const all = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const isZh = document.documentElement.lang.toLowerCase().startsWith('zh');
  const T = (zh, en) => (isZh ? zh : en);

  /* =========================================================================
     1. Header, Theme, Mobile Nav, Language Hash Sync & Scroll-Spy
  ========================================================================= */
  const header = $('.sc-header');
  const menuBtn = $('.sc-menu-btn');
  const themeBtn = $('.sc-theme-btn');

  function setMenuOpen(open) {
    if (!header || !menuBtn) return;
    header.classList.toggle('mobile-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenuOpen(!header.classList.contains('mobile-open')));
    document.addEventListener('click', (e) => {
      if (header.classList.contains('mobile-open') && (!header.contains(e.target) || e.target.closest('.sc-nav a'))) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('mobile-open')) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  const themeListeners = [];
  function onThemeChange(fn) { themeListeners.push(fn); }

  function applyTheme(light) {
    document.body.classList.toggle('reading-light', light);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#fafaf8' : '#17181a');
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(light));
      themeBtn.title = light ? T('切换到深色模式', 'Switch to dark mode') : T('切换到浅色模式', 'Switch to light mode');
    }
    themeListeners.forEach((fn) => { try { fn(light); } catch {} });
  }
  if (themeBtn) {
    let saved;
    try { saved = localStorage.getItem('gs-guide-theme'); } catch {}
    applyTheme(saved ? saved === 'light' : true);
    themeBtn.addEventListener('click', () => {
      const next = !document.body.classList.contains('reading-light');
      applyTheme(next);
      try { localStorage.setItem('gs-guide-theme', next ? 'light' : 'dark'); } catch {}
    });
  }

  all('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => {
      if (location.hash) {
        const base = a.getAttribute('href').split('#')[0];
        a.setAttribute('href', base + location.hash);
      }
    });
  });

  const navLinks = all('.sc-nav a[href*="#"]');
  const spyTargets = navLinks
    .map((link) => {
      const hash = link.getAttribute('href').split('#')[1];
      const el = hash ? document.getElementById(hash) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  let spyScheduled = false;
  function updateScrollSpy() {
    spyScheduled = false;
    if (header) header.classList.toggle('scrolled', window.scrollY > 6);
    const offset = (header ? header.offsetHeight : 64) + 120;
    let activeIdx = -1;
    spyTargets.forEach((item, idx) => {
      if (item.el.getBoundingClientRect().top <= offset) activeIdx = idx;
    });
    if (window.scrollY < 160) activeIdx = -1;
    spyTargets.forEach((item, idx) => item.link.classList.toggle('active', idx === activeIdx));
  }
  window.addEventListener('scroll', () => {
    if (!spyScheduled) {
      spyScheduled = true;
      requestAnimationFrame(updateScrollSpy);
    }
  }, { passive: true });
  updateScrollSpy();

  /* =========================================================================
     2. Proportional Desktop Window Scaler + Reusable Auto-Play Engine
  ========================================================================= */
  const winScalers = all('.sc-win-scaler');
  function updateScaler(scaler) {
    const win = scaler.firstElementChild;
    if (!win) return;
    const designW = Number(scaler.dataset.winW) || 960;
    const designH = Number(scaler.dataset.winH) || 480;
    const availW = scaler.clientWidth;
    if (!availW) return;
    const narrow = matchMedia('(max-width: 680px)').matches;
    // Reflow each phone demo at its actual width. Keep the height stable across presets.
    const demo = scaler.closest('[data-demo]')?.dataset.demo;
    const compactHero = !narrow && demo==='hero' && matchMedia('(max-width:960px)').matches;
    const w = narrow ? Math.max(340, Math.min(availW, 520)) : compactHero ? 850 : designW;
    const phoneHeights = {
      hero: 580 + (isZh ? 0 : 20),
      library: 596,
      psd: Math.round(w * .5625) + 366,
      cut: Math.round(w * .5625) + 356,
      board: 380,
      '3d': Math.round(w * .78) + 106,
      play: Math.round(w * .56) + 236,
    };
    const h = narrow ? phoneHeights[demo] || designH : compactHero ? 490 : designH;
    const scale = availW / w;
    win.style.width = w + 'px';
    win.style.height = h + 'px';
    win.style.setProperty('--win-h', h + 'px');
    win.style.transform = scale !== 1 ? `scale(${scale})` : '';
    scaler.style.height = Math.round(h * scale) + 'px';
  }
  if (winScalers.length) {
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver((entries) => {
        requestAnimationFrame(() => {
          entries.forEach((e) => {
            const scaler = e.target.classList.contains('sc-win-scaler') ? e.target : e.target.closest('.sc-win-scaler');
            if (scaler) updateScaler(scaler);
          });
        });
      });
      winScalers.forEach((s) => {
        ro.observe(s);
        updateScaler(s);
      });
    } else {
      winScalers.forEach(updateScaler);
      window.addEventListener('resize', () => winScalers.forEach(updateScaler));
    }
  }

  function typeText(el, text, schedule, { startMs = 160, charMs = 38, caret = false } = {}) {
    if (!el) return;
    const chars = Array.from(text);
    const caretHtml = caret ? '<span class="sc-wc-caret" aria-hidden="true"></span>' : '';
    el.innerHTML = caretHtml;
    chars.forEach((_, idx) => {
      schedule(() => {
        const slice = chars.slice(0, idx + 1).join('');
        el.innerHTML = slice.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + caretHtml;
      }, startMs + idx * charMs);
    });
  }

  function pulseClick(el, schedule, atMs = 120, durMs = 360) {
    if (!el) return;
    schedule(() => el.classList.add('is-clicking'), atMs);
    schedule(() => el.classList.remove('is-clicking'), atMs + durMs);
  }
  // Each scene owns its playback clock. Only the controls outside the workspace take input.
  function createAutoShowcase(wrap, { presets, durationMs, onApply, onFrame, frameLimit }) {
    const buttons = all('[data-preset]', wrap);
    const toggle = $('[data-autoplay-toggle]', wrap);
    const label = $('[data-ap-label]', toggle);
    const stage = $('.sc-stage-canvas', wrap);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false, started = false, playing = false, manual = false;
    let index = 0, time = 0, stamp = 0, frame, events = [];
    let progress, duration;
    function schedule(run, delay) {
      events.push({ at: time + delay, run });
      events.sort((a,b) => a.at - b.at);
    }
    function advance(to) {
      while (events.length && events[0].at <= to) {
        const next = events.shift();
        time = next.at;
        next.run();
      }
      time = Math.min(to, duration);
      if (onFrame) onFrame(presets[index], time);
      progress.style.transform = 'scaleX(' + time / duration + ')';
    }
    function sync() {
      cancelAnimationFrame(frame);
      const running = playing && visible && !document.hidden && !document.querySelector('dialog[open]');
      wrap.classList.toggle('is-paused', !running);
      const end = time >= duration;
      toggle.dataset.state = playing ? 'pause' : end ? 'replay' : 'play';
      toggle.removeAttribute('aria-pressed');

      label.textContent = playing ? T('暂停演示','Pause') : end ? T('重新播放','Replay') : T('继续播放','Resume');
      toggle.setAttribute('aria-label', label.textContent + ' · ' + buttons[index].textContent.trim());
      if (running) {
        stamp = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function tick(now) {
      const delta = Math.max(0, now - stamp);
      advance(time + (frameLimit ? Math.min(delta,frameLimit(time)) : delta));
      stamp = now;
      if (time < duration) frame = requestAnimationFrame(tick);
      else if (!manual && index + 1 < presets.length) select(index + 1);
      else { playing = false; sync(); }
    }
    function select(i, picked = false, still = motion.matches) {
      index = i;
      duration = Array.isArray(durationMs) ? durationMs[i] : durationMs;
      manual = picked;
      started = true;
      playing = !still;
      events = [];
      time = 0;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.preset === presets[i])));
      progress = $('.sc-preset-prog', buttons[i]);
      all('.is-clicking', stage).forEach(el => el.classList.remove('is-clicking'));
      onApply(presets[i], { schedule, picked, still });
      advance(still ? duration : 0);
      sync();
    }
    buttons.forEach((b,i) => b.addEventListener('click', () => select(i, true)));
    toggle.addEventListener('click', () => {
      if (!started || time >= duration) select(0, false, false);
      else { playing = !playing; sync(); }
    });
    function update() {
      if (visible && !started) select(0);
      else sync();
    }
    document.addEventListener('visibilitychange', sync);
    all('dialog').forEach(d => new MutationObserver(sync).observe(d, {attributes:true, attributeFilter:['open']}));
    motion.addEventListener('change', () => { if (motion.matches && started) select(index,true,true); });
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.22;
      update();
    }, { threshold:[0,0.22] }).observe(stage);
    sync();
    return {pause(){if(playing){playing=false;sync()}}};
  }


  // Mirror the desktop SearchEdgePulse trails and keep them inside the read-only stage.
  function searchPulse(className) {
    const pulse = document.createElement('span');
    pulse.className = className;
    pulse.setAttribute('aria-hidden', 'true');
    const track = document.createElement('span');
    track.className = 'search-edge-track';
    const trail = document.createElement('span');
    trail.className = 'search-edge-trail';
    [1, .87, .72, .55, .38, .23, .11].forEach((opacity, index) => {
      const light = document.createElement('span');
      light.className = 'search-edge-light';
      light.style.opacity = opacity;
      light.style.setProperty('--search-light-index',index);
      light.style.setProperty('--search-light-color', 'var(--trail-' + index + ')');
      trail.append(light);
    });
    track.append(trail,trail.cloneNode(true));
    pulse.append(track);
    return pulse;
  }

  function searchScene(pane) {
    const pill = $('.sc-wlib-ai-pill', pane);
    const bar = $('.sc-wlib-searchbar', pane);
    const field = $('.sc-wlib-query', pane);
    const grid = $('.sc-hero-lib-grid, .sc-wlib-grid', pane);
    const edge = searchPulse('search-edge-pulse search-edge-activation');
    const libraryEdge = searchPulse('library-search-pulse');
    const cursor = document.createElement('span');
    cursor.className = 'search-cursor';
    cursor.innerHTML = '<svg viewBox="0 0 24 24" width="23" height="23"><path fill="#1b1d22" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" d="M3 2l4 18 4-5 4 7 4-2-4-7 6-1z"/></svg>';
    const caption = pill.textContent.replace('✦', '').trim();
    pill.classList.add('semantic-toggle');
    pill.innerHTML = '<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20l-4-4 M16.5 12.5a6.5 6.5 0 1 1-6-9.5 M17 2v7 M13.5 5.5h7 M8 9h.01 M11 13h.01"/></svg>' + caption + '<span class="semantic-toggle-glow"></span>';
    const glow = $('.semantic-toggle-glow',pill);
    bar.append(edge,cursor);
    const rim=document.createElement('span');
    rim.className='search-grid-edge';
    rim.append(libraryEdge);
    grid.append(rim);
    function reset() {
      bar.classList.remove('semantic-on');
      glow.removeAttribute('data-near');
      cursor.classList.remove('approach','pressed');
      libraryEdge.removeAttribute('data-searching');
      grid.classList.remove('retrieving');
      all('.result-in',grid).forEach(c => c.classList.remove('result-in'));
    }
    function play(schedule, phrase, count, start, reveal, finish) {
      reset();
      pill.setAttribute('aria-pressed','false');
      field.textContent = T('搜索资产、标签…','Search assets, tags…');
      schedule(() => { cursor.classList.add('approach'); glow.setAttribute('data-near',''); }, 350);
      schedule(() => { cursor.classList.add('pressed'); }, 910);
      pulseClick(pill,schedule,910,260);
      schedule(() => {
        pill.setAttribute('aria-pressed','true');
        bar.classList.add('semantic-on');
        field.textContent = T('描述或粘贴图片…','Describe or paste an image…');
      }, 1010);
      schedule(() => cursor.classList.remove('approach','pressed'), 1330);
      schedule(() => glow.removeAttribute('data-near'), 1420);
      schedule(() => typeText(field,phrase,schedule,{ startMs:0, charMs:1180/phrase.length, caret:true }), 1470);
      schedule(() => {
        field.textContent = phrase;
        grid.classList.add('retrieving');
        libraryEdge.setAttribute('data-searching','');
        start();
      }, 2790);
      for (let i=0;i<count;i++) {
        schedule(() => reveal(i), 3120 + 275*i);
      }
      schedule(() => {
        libraryEdge.removeAttribute('data-searching');
        grid.classList.remove('retrieving');
        finish();
      }, 3380 + 275*(count-1));
    }
    return {reset,play};
  }


  function animateAgentLog(scope, { prompt, steps, reply, chip }, schedule) {
    const chipEl = $('[data-agent-chip]', scope);
    const promptEl = $('[data-agent-prompt]', scope);
    const msgEl = $('[data-agent-msg]', scope);
    const stepsWrap = $('[data-agent-steps]', scope);
    const replyEl = $('[data-agent-reply]', scope);

    if (chipEl && chip) chipEl.textContent = chip;
    if (promptEl) promptEl.textContent = T('继续对话…', 'Message Agent…');
    if (msgEl) msgEl.textContent = prompt;
    if (replyEl) {
      replyEl.textContent = reply;
      replyEl.classList.remove('is-on');
    }
    if (stepsWrap) {
      stepsWrap.innerHTML = steps.map((s) => `<div class="sc-wa-step"><span class="ok">✓</span><span>${s}</span></div>`).join('');
      const els = all('.sc-wa-step', stepsWrap);
      els.forEach((el, i) => {
        schedule(() => el.classList.add('is-on'), 640 + i * 920);
      });
      if (replyEl) schedule(() => replyEl.classList.add('is-on'), 1380 + els.length * 750);
    }
  }

  /* =========================================================================
     3. Hero Automated SparkCrate Desktop Demo (Real DOM Panes, Zero Double Chrome)
  ========================================================================= */
  // Advice is distinct from an edit. Only show execution steps for a supported, scoped operation.
  const backgroundHelp={
    chip:T('柚光气泡 · 背景层','Yuzu · Background'),
    prompt:T('怎么试试晚霞背景，又不改商品和文案？','How do I try a sunset without changing the product or text?'),
    steps:[],
    reply:T('选中海岸背景层，右键打开「AI 制作」，描述想要的晚霞。先看预览，满意后再添加为新图层。','Select the coast layer, open AI Studio from its context menu and describe the sunset. Preview the result before adding a new layer.')
  };
  const swapShot={
    chip:T('落日假期 · 已选第 3 段','Sundown · Third shot selected'),
    prompt:T('把选中的第 3 段换成 10 号素材，保留配乐和片名。','Replace the selected third shot with source 10. Keep the music and titles.'),
    steps:[T('核对选中片段 · 00:06–00:10','Checked selection · 00:06–00:10'),T('04 转动旋钮 → 10 又听见了','04 Tuning → 10 Window')],
    reply:T('已替换这 4 秒画面。其他镜头、配乐和片名都没动。','Replaced four seconds of video. All other shots, music and titles are unchanged.')
  };
  const heroDemo = $('[data-demo="hero"]');
  if (heroDemo) {
    const heroViews = all('[data-hero-view]', heroDemo);
    const heroTabs = all('[data-hero-tab]', heroDemo);
    const heroBadge = $('[data-hero-badge]', heroDemo);


    const heroChipbar = $('[data-hero-chipbar]', heroDemo);
    const heroCards = all('[data-hero-card]', heroDemo);
    const search = searchScene(heroViews[0]);
    const originalCards = heroCards.map(c => c.innerHTML);
    const results = [
      [4, T('托一下','lift-up'), '0.96'],
      [1, T('第一封信','first-letter'), '0.93'],
      [2, T('借一阵风','catch-wind'), '0.91'],
      [3, T('等一等','hold-on'), '0.89'],
      [5, T('一闪，又一闪','beacon'), '0.86'],
      [6, T('轮到我们了','our-turn'), '0.83']
    ];
    for (const [page] of results.slice(-2)) {
      const img = new Image();
      img.src = '/media/works/story-' + page + '.webp';
    }
    const heroPsdAfter = $('[data-hero-psd-after]', heroDemo);
    const heroPsdRows = all('[data-hero-lrow]', heroDemo);
    const heroCutSlot = $('[data-hero-cut-slot]', heroDemo);

    const heroData = {
      library: {
        chip: T('云端邮差 · 资产检索', 'Sky Post · Search'),
        prompt:T('怎么用 AI 模式找图？','How do I use AI search?'),
        steps:[],
        reply:T('点搜索框里的「AI 模式」，输入画面描述，比如“海鹦送信的绘本插画”。选中一张图就能查看详情。','Click AI mode and describe an image, like “Puffin mail story illustrations”. Select a result to see its details.'),
        badge: T('资产库 · 语义搜图', 'Library · AI Search')
      },
      psd: {...backgroundHelp,badge:T('PSD · 背景预览','PSD · Sky preview')},
      cut: {...swapShot,badge:T('多轨剪辑 · 11 轨时间线','Timeline · 11 Tracks')},
      play: {badge:T('多机型适配 · 元素批注','Devices · Element notes')}
    };

    createAutoShowcase(heroDemo, {
      presets: ['library', 'psd', 'cut', 'play'],
      durationMs: [7100,4400,4400,11600],
      onApply(key, { schedule }) {
        const d = heroData[key];
        if (!d) return;
        heroTabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.heroTab === key)));
        heroViews.forEach((v) => { v.hidden = v.dataset.heroView !== key; });
        if (heroBadge) heroBadge.textContent = d.badge;
        const railIndex = {library:1, psd:2, cut:0, play:4}[key];
        all('.sc-rail-proj', heroDemo).forEach((el,i) => el.classList.toggle('is-active',i === railIndex));
        if (heroPsdAfter) heroPsdAfter.style.opacity = '0';
        heroPsdRows.forEach((r) => r.classList.remove('is-active'));
        const slot = $('.sc-hero-cut-tl .sc-wcut-slot:nth-child(3)', heroDemo);
        function setClip(swapped) {
          const url = swapped ? '/media/finder/10.webp' : '/media/finder/04.webp';
          heroCutSlot.src = url;
          $('img', slot).src = url;
          slot.classList.toggle('is-swapped',swapped);
          slot.classList.toggle('is-swap',!swapped);
        }
        if (key === 'cut') setClip(false);
        $('.farm-ref',heroDemo).hidden=true;
        $('.farm-preview',heroDemo).dataset.phase='idle';
        search.reset();
        if(key==='play'){farmScene(heroDemo,key,schedule);return;}
        if (key === 'library') {
          heroChipbar.hidden = true;
          heroCards.forEach((card,i) => {
            card.classList.remove('is-match','is-dim');
            card.innerHTML = originalCards[i];
          });
          const details=$('.hero-details',heroDemo);
          const pointer=$('.search-cursor',heroDemo).cloneNode(true);
          pointer.className='search-cursor approach';
          function selectPage(page) {
            const first=page===1;
            const card=heroCards[0];
            card.classList.add('is-match');
            details.classList.remove('is-waiting');
            $('.sc-wi-preview img',details).src=$('img',card).src;
            $('strong',details).textContent=first?T('01·第一封信.webp','01-first-letter.webp'):T('04·托一下.webp','04-lift-up.webp');
            const tags=first?T(['海鹦','红邮筒','晚霞'],['Puffin','Postbox','Sunset']):T(['蓝鲸','海鹦','黄昏'],['Whale','Puffin','Dusk']);
            all('.sc-wi-tags span',details).forEach((tag,i)=>tag.textContent=tags[i]);
            const colors=first?['#ffbc84','#e36e36','#b72f1a','#28334a','#6e9fac']:['#ffce84','#eb6843','#176b80','#2b8783','#16324f'];
            all('.sc-wi-palette i',details).forEach((swatch,i)=>swatch.style.background=colors[i]);
          }
          selectPage(1);
          animateAgentLog(heroDemo,d,fn=>schedule(fn,380));
          const status = $('.sc-wlib-chip', heroChipbar);
          search.play(schedule, T('海鹦送信的绘本插画','Puffin mail story illustrations'), results.length, () => {
            heroChipbar.hidden = false;
            heroCards[0].classList.remove('is-match');
            details.classList.add('is-waiting');
            status.textContent = T('正在检索…','Searching…');
          }, i => {
            const card = heroCards[i];
            const [page, title, score] = results[i];
            $('img',card).src = '/media/works/story-' + page + '.webp';
            $('b',card).textContent = 'WebP';
            const name = $('span',card);
            name.textContent = '0' + page + T('·','-') + title + '.webp';
            const rank = document.createElement('em');
            rank.dataset.heroScore = '';
            rank.textContent = score;
            name.append(rank);
            card.classList.add('result-in');
            status.textContent = (i+1) + T(' 个匹配结果', i ? ' matches' : ' match');
          }, () => {
            const card=heroCards[0];
            card.append(pointer);
            schedule(()=>pointer.classList.add('pressed'),320);
            schedule(()=>{selectPage(4);pointer.remove();},550);
          });
        } else {
          animateAgentLog(heroDemo,d,key==='psd'?fn=>schedule(fn,420):schedule);
        }
        if (key === 'psd') {
          const skyRow = heroPsdRows.find((r) => r.dataset.heroLrow === 'scene');
          for (const row of heroPsdRows) {
            const img=$('img',row);
            syncThumbnail(img,row===skyRow?'/media/editions/wide-scene-0.webp':img.src);
          }
          schedule(()=>syncThumbnail($('img',skyRow),'/media/editions/wide-scene-2.webp'),1250);
          if (skyRow) schedule(() => skyRow.classList.add('is-active'), 380);
          if (heroPsdAfter) schedule(() => { heroPsdAfter.style.opacity = '1'; }, 1250);
        }
        if (key === 'cut' && heroCutSlot) schedule(() => setClip(true), 1500);

      }
    });
  }

  /* =========================================================================
     4. Feature 01: Automated Asset Library Demo (Real Chip Filtering + Agent Drawer)
  ========================================================================= */
  const libDemo = $('[data-demo="library"]');
  if (libDemo) {
    const search = searchScene(libDemo);
    const libBody = $('[data-lib-body]', libDemo);
    const libTree = $('[data-lib-tree]', libDemo);
    const libAgent = $('[data-lib-agent]', libDemo);
    const aiPill = $('[data-lib-ai-pill]', libDemo);
    const queryEl = $('[data-lib-query]', libDemo);
    const chipBar = $('[data-lib-chipbar]', libDemo);
    const chipText = $('[data-lib-chip-text]', libDemo);
    const countEl = $('[data-lib-count]', libDemo);
    const folderBtns = all('[data-lib-folder]', libDemo);
    const dotBtns = all('[data-lib-color]', libDemo);
    const cards = all('[data-lib-asset]', libDemo);
    const inspImg = $('[data-lib-insp-img]', libDemo);
    const inspName = $('[data-lib-insp-name]', libDemo);
    const inspMeta = $('[data-lib-insp-meta]', libDemo);
    const inspTags = $('[data-lib-insp-tags]', libDemo);
    const inspSimBtn = $('[data-lib-sim-btn]', libDemo);
    const inspRefBtn = $('[data-lib-ref-btn]', libDemo);
    const inspToast = $('[data-lib-toast]', libDemo);
    const refChipImg = $('[data-lib-ref-img]', libDemo);
    const refChipName = $('[data-lib-ref-name]', libDemo);

    const assets = {
      '01': { name: T('01·第一封信.webp', '01-first-letter.webp'), meta: '1248×1000 · WebP', folder: 'pages', color: 'warm', tags: [T('海鹦', 'Puffin'), T('红邮筒', 'Postbox'), T('晚霞', 'Sunset')], img: '/media/works/story-1.webp' },
      '02': { name: T('02·借一阵风.webp', '02-catch-wind.webp'), meta: '1248×1000 · WebP', folder: 'pages', color: 'blue', tags: [T('海鹦', 'Puffin'), T('海面', 'Sea'), T('晴空', 'Sky')], img: '/media/works/story-2.webp' },
      '03': { name: T('03·等一等.webp', '03-hold-on.webp'), meta: '1248×1000 · WebP', folder: 'pages', color: 'blue', tags: [T('海浪', 'Wave'), T('信件', 'Letter'), T('风暴', 'Storm')], img: '/media/works/story-3.webp' },
      '04': { name: T('04·托一下.webp', '04-lift-up.webp'), meta: '1248×1000 · WebP', folder: 'pages', color: 'warm', tags: [T('蓝鲸', 'Whale'), T('海鹦', 'Puffin'), T('黄昏', 'Dusk')], img: '/media/works/story-4.webp' },
      '05': {name:T('05·一闪，又一闪.webp','05-beacon.webp'),folder:'pages',img:'/media/works/story-5.webp'},
      '06': {name:T('06·轮到我们了.webp','06-our-turn.webp'),folder:'pages',img:'/media/works/story-6.webp'},
      'model': { name: T('风铃岛.glb', 'windbell.glb'), meta: 'GLB · 3D PBR', folder: '3d', color: 'teal', tags: [T('3D 手办', 'Figurine'), T('黏土', 'Clay'), T('灯塔', 'Lighthouse')], img: '/media/character/model.webp' },
      'postcard': {name:T('风铃岛明信片.psd','windbell-postcard.psd'),folder:'psd',img:'/media/works/postcard.webp'}
    };

    let activeFolder = 'all';
    let activeColor = 'all';
    let activeChip = null;
    let onlyIds = null;
    let aiMode = true;
    let selectedId = '04';
    let agentOpen = false;

    function renderLib(showToast = false) {
      if (aiPill) aiPill.setAttribute('aria-pressed', String(aiMode));
      if (libBody) libBody.classList.toggle('has-lib-agent', agentOpen);
      if (libTree) libTree.hidden = agentOpen;
      if (libAgent) libAgent.hidden = !agentOpen;
      folderBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.libFolder === activeFolder)));
      dotBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.libColor === activeColor)));

      let shown = 0;
      cards.forEach((c) => {
        const id = c.dataset.libAsset;
        const a = assets[id];
        const matchList = !onlyIds || onlyIds.includes(id);
        const matchFolder = activeFolder === 'all' || a.folder === activeFolder;
        const matchColor = activeColor === 'all' || a.color === activeColor;
        const ok = matchList && matchFolder && matchColor;
        c.hidden = !ok;
        if (ok) shown += 1;
        c.setAttribute('aria-pressed', String(id === selectedId));
      });
      if (countEl) {
        countEl.textContent=String(shown);
        countEl.nextSibling.nodeValue=!onlyIds?T(' 项资源',' assets'):T(' 个匹配结果',shown===1?' match':' matches');
      }
      libBody.dataset.list=!onlyIds?'all':agentOpen?'ref':selectedId==='03'?'similar':'search';
      libBody.classList.toggle('no-results',!shown);
      const colors={
        '02':['#e1f1e8','#4db2ba','#ea7928','#1a5971','#203238'],
        '03':['#faedda','#f48727','#187e92','#17445c','#312b2b'],
        '04':['#f5e6cf','#eb6b43','#1c6e8c','#2f8f83','#133354']
      }[selectedId];
      all('.sc-wi-palette i',libDemo).forEach((el,i)=>el.style.background=colors[i]);
      if (chipBar) chipBar.hidden = !activeChip;
      if (chipText && activeChip) chipText.textContent = activeChip;

      const sel = assets[selectedId] || assets['04'];
      if (inspImg) { inspImg.src = sel.img; inspImg.alt = sel.name; }
      if (inspName) inspName.textContent = sel.name;
      if (inspMeta) inspMeta.textContent = sel.meta;
      if (inspTags) inspTags.innerHTML = sel.tags.map((t) => `<span>${t}</span>`).join('');
      if (refChipImg) refChipImg.src = sel.img;
      if (refChipName) refChipName.textContent = sel.name;
      if (inspToast) inspToast.hidden = !showToast;
    }

    createAutoShowcase(libDemo, {
      presets: ['semantic', 'similar', 'agent-ref'],
      durationMs: [6500,3600,4900],
      onApply(key, { schedule }) {
        search.reset();
        cards.forEach(c => c.style.order = '');
        if (key === 'semantic') {
          aiMode = false; agentOpen = false; activeFolder = 'all'; activeColor = 'all';
          onlyIds = null; activeChip = null; selectedId = '04';
          renderLib();
          const matches = ['04','01','02','03','05','06'];
          search.play(schedule, T('海鹦送信的绘本插画','Puffin mail story illustrations'), matches.length, () => {
            aiMode = true; onlyIds = [];
            activeChip = T('正在检索…','Searching…');
            renderLib();
          }, i => {
            const id = matches[i];
            onlyIds.push(id);
            const card = cards.find(c => c.dataset.libAsset === id);
            card.style.order = i;
            card.classList.add('result-in');
            renderLib();
          }, () => {
            activeChip = T('绘本插画 · 按相似度排序','Picture book · By similarity');
            renderLib();
          });
        } else if (key === 'similar') {
          aiMode = true; agentOpen = false; activeFolder = 'all'; activeColor = 'all';
          onlyIds = null; activeChip = null; selectedId = '02';
          if (queryEl) queryEl.textContent = T('参考图：待选择', 'Ref: select image');
          renderLib(false);
          pulseClick(inspSimBtn, schedule, 520, 420);
          typeText(queryEl, T('参考图：02·借一阵风.webp', 'Ref: 02-catch-wind.webp'), schedule, { startMs: 720, charMs: 42, caret: false });
          schedule(() => {
            onlyIds = ['03','04'];
            activeChip = T('以图搜相似 · 02·借一阵风', 'Similar · 02-catch-wind');
            selectedId = '03';
            renderLib(false);
          }, 1300);
        } else {
          aiMode = true; agentOpen = false; activeFolder = 'all'; activeColor = 'all';
          onlyIds = ['04']; activeChip = T('搜索 · 黄昏传信', 'Search · Letter at dusk'); selectedId = '04';
          if (queryEl) queryEl.textContent = T('海鹦和鲸鱼在黄昏传信', 'Puffin and whale at dusk');
          renderLib(false);
          pulseClick(inspRefBtn, schedule, 480, 420);
          schedule(() => {
            agentOpen = true;
            onlyIds = ['04'];
            activeChip = T('已引用到 Agent · 04·托一下', 'Cited · 04-lift-up');
            renderLib(true);
            animateAgentLog(libDemo, {
              chip: T('云端邮差 · 已引用 1 项', 'Sky Post · 1 Ref'),
              prompt: T('这页插画用什么颜色表现黄昏？','Which colors suggest dusk on this page?'),
              steps: [],
              reply: T('橘红色的云霞映在深青色的海面上。信封的亮白色让视线落在鲸鱼和海鹦之间。','Orange clouds contrast with the deep teal sea. The white envelope links the whale and puffin.')
            }, schedule);
          }, 980);
        }
      }
    });

  }

  /* =========================================================================
     5. Feature 02: Automated PSD Layered Editor Demo (#feat-layers)
  ========================================================================= */
  // Use the exact, canvas-clipped alpha bounds of each preview, including the white sticker edge.
  const layerBounds = new Map();
  function measureLayer(url) {
    if (layerBounds.has(url)) return layerBounds.get(url);
    const job = (async () => {
      const source = new Image();
      source.src = url;
      await source.decode();
      const w = source.naturalWidth, h = source.naturalHeight;
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const context = canvas.getContext('2d');
      context.drawImage(source,0,0);
      const pixels = context.getImageData(0,0,w,h).data;
      let x = w, y = h, right = 0, bottom = 0;
      for (let row = 0; row < h; row++) {
        const offset = row*w*4 + 3;
        let l = 0, r = w-1;
        while (l < w && pixels[offset + 4*l] === 0) l++;
        if (l === w) continue;
        while (r > l && pixels[offset + 4*r] === 0) r--;
        x = Math.min(l,x); y = Math.min(row,y);
        right = Math.max(r+1,right); bottom = row+1;
      }
      if (x === w) return null;
      return {x,y,width:right-x,height:bottom-y,w,h};
    })().catch(() => null);
    layerBounds.set(url,job);
    return job;
  }

  async function syncThumbnail(img, url) {
    img.src = url;
    const current = img.src;
    const tile = img.parentElement.classList.contains('layer-thumb') ? img.parentElement : document.createElement('span');
    if (!tile.parentNode) {
      tile.className = 'layer-thumb';
      img.replaceWith(tile);
      tile.append(img);
    }
    const rect = await measureLayer(current);
    if (!rect || img.src !== current) return;
    const scale = Math.min(30/rect.width,19/rect.height);
    Object.assign(img.style, {
      left: (16-(rect.x+rect.width/2)*scale)+'px',
      top: (10.5-(rect.y+rect.height/2)*scale)+'px',
      width: rect.w*scale+'px',height: rect.h*scale+'px'
    });
  }

  const psdDemo = $('[data-demo="psd"]');
  if (psdDemo) {
    const viewport = $('.sc-psd-viewport',psdDemo);
    const stack = $('.sc-psd-stack',viewport);
    const frame = $('[data-psd-bbox]',viewport);
    const coords = $('.sc-wpsd-coords',psdDemo);
    const status = $('[data-psd-status]',psdDemo);
    const rows = all('[data-psd-row]',psdDemo);
    const keys = rows.map(row=>row.dataset.psdRow);
    const names = Object.fromEntries(rows.map(r=>[r.dataset.psdRow,$('.t',r).textContent]));
    const images = Object.fromEntries(all('[data-layer]',stack).map(img=>[img.dataset.layer,img]));
    const plate = document.createElement('div');
    plate.className = 'layer-sheet';
    viewport.append(plate);
    for (const key of keys) {
      const cell = document.createElement('div');
      cell.innerHTML = '<img alt=""><span></span>';
      $('span',cell).textContent = names[key];
      plate.append(cell);
    }
    for (const side of ['tm','rm','bm','lm']) {
      const handle = document.createElement('i');
      handle.className = side;
      frame.append(handle);
    }
    let revision = 0;
    async function compose(layout, selected, sky=0, sheet=false) {
      const rev = ++revision;
      const prefix = '/media/editions/' + (layout === 'wide' ? 'wide' : layout+'-wide');
      const label = {wide:T('横幅','Wide'),centre:T('居中','Center'),macro:T('特写','Close-up')}[layout];
      const ai = selected === 'scene';
      const file = T('柚光气泡 · ','Yuzu · ')+label+'.psd';
      frame.hidden = coords.hidden = true;
      plate.hidden = !sheet;
      stack.hidden = sheet;
      viewport.classList.toggle('no-wipe', !sky);
      viewport.classList.toggle('is-sheet',sheet);
      $('[data-psd-filename]',psdDemo).textContent = file;
      const tab = ai ? 'ai' : 'layers';
      all('[data-psd-insp-tab]',psdDemo).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.psdInspTab===tab)));
      all('[data-psd-insp-body]',psdDemo).forEach(el=>el.hidden=el.dataset.psdInspBody!==tab);
      all('[data-psd-comp]',psdDemo).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.psdComp===layout)));
      all('[data-psd-sky]',psdDemo).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.psdSky===String(sky))));
      $('[data-psd-gen-btn]',psdDemo).textContent = sky ? T('晚霞预览','Sunset preview') : T('晴空原稿','Original sky');
      $('[data-wipe-after-label]',psdDemo).textContent = T('预览 · 橘色晚霞','Preview · Sunset');
      status.textContent = sheet ? T('分组预览 · 6 组','Preview · 6 groups') : ai ?
        (sky ? T('左侧原稿 · 右侧晚霞','Original / Sunset') : T('只修改海岸背景','Background only')) :
        names[selected] + T(' · 画布内边界',' · Canvas bounds');
      const order = layout === 'wide' ? ['scene','type','water','person','product','fruit'] :
        layout === 'centre' ? ['scene','water','person','type','product','fruit'] :
        ['scene','water','person','product','fruit','type'];
      rows.forEach((row,i)=>{
        const key = keys[i];
        const suffix = key==='scene' && layout==='wide' ? '-'+sky : '';
        const url = prefix+'-'+key+suffix+'.webp';
        if (images[key].getAttribute('src') !== url) images[key].src = url;
        images[key].style.zIndex = order.indexOf(key)*2;
        row.style.order = 5-order.indexOf(key);
        row.classList.toggle('is-active',selected===key);
        syncThumbnail($('img',row),url);
        if (sheet) $('img',plate.children[i]).src = url;
      });
      if (sheet || ai) return;
      const rect = await measureLayer(images[selected].src);
      if (rev !== revision || !rect) return;
      const {x,y,width,height,w,h} = rect;
      Object.assign(frame.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*width/w+'%',height:100*height/h+'%',opacity:1});
      for (const [id,n] of Object.entries({x,y,w:width,h:height})) $('[data-c'+id+']',coords).textContent = n;
      frame.hidden = coords.hidden = false;
    }
    createAutoShowcase(psdDemo,{
      presets:['ai-sky','recompose-centre','recompose-macro','explode-layers'],
      durationMs:[5000,4300,4300,4000],
      onFrame(key,ms){
        if (key!=='ai-sky') return;
        const t = Math.min(1,Math.max(0,(ms-1300)/3000));
        viewport.style.setProperty('--wipe', (48+28*Math.sin(t*2*Math.PI))+'%');
      },
      onApply(key,{schedule}){
        const scene={
          'ai-sky':backgroundHelp,
          'recompose-centre':{
            chip:T('主罐居中','Center the can'),
            prompt:T('怎么把主罐放大，再移到中间？','How do I enlarge and center the can?'),
            reply:T('选中主罐图层，拖动角点等比放大，再到「位置与尺寸」里水平居中。检查标题和人物有没有被挡住。','Select the can layer. Drag a corner to scale it, then center it horizontally under Position & Size. Check the headline and the model.')
          },
          'recompose-macro':{
            chip:T('罐身特写','Can detail'),
            prompt:T('罐身做特写，怎么给人物留出空间？','How can I frame a close-up and leave room for the model?'),
            reply:T('把主罐放大后移到左边，让罐身稍微出画。再选人物层往右移，留出手和嘴边的小罐。','Scale up the can and move it partly beyond the left edge. Move the model to the right so her hand and the smaller can remain visible.')
          },
          'explode-layers':{
            chip:T('图层分组','Layer groups'),
            prompt:T('怎么检查这份 PSD 里已有的图层？','How do I check the existing layers in this PSD?'),
            reply:T('在图层列表里用「单独查看」逐项检查。右边把这份稿子的六组内容放在一起，方便对照。','Use Solo in the layer list to inspect each group. This example shows the six existing groups together for comparison.')
          }
        }[key];
        animateAgentLog(psdDemo,{steps:[],...scene},fn=>schedule(fn,420));
        if (key==='ai-sky') {
          compose('wide','scene');
          schedule(()=>compose('wide','scene',2),1300);
        } else {
          compose('wide','product');
          schedule(()=>{
            if (key==='explode-layers') compose('wide',null,0,true);
            else compose(key==='recompose-centre'?'centre':'macro','product');
          },1450);
        }
      }
    });
  }

  const cutDemo = $('[data-demo="cut"]');
  if (cutDemo) {
    const mon=$('[data-cut-monitor]',cutDemo);
    const picture=$('[data-cut-mon-img]',mon);
    const badge=$('[data-cut-badge]',mon);
    const time=$('.sc-wcut-tc span',cutDemo);
    const info=$('[data-cut-res]',cutDemo);
    const slot=$('[data-cut-swap-slot]',cutDemo);
    const playhead=$('[data-cut-playhead]',cutDemo);
    const piano=$('[data-cut-duck]',cutDemo);
    const tab=$('.sc-wtab.is-active',cutDemo);
    const presets={
      'swap-clip':swapShot,
      'vertical-cut':{
        chip:T('落日假期 · 竖版构图','Sundown · Portrait framing'),
        prompt:T('港湾这段改成竖版，怎么保留灯光和倒影？','How do I keep the lights and reflections in a portrait cut?'),
        steps:[],
        reply:T('先另存一份工程，把画布改为 720 × 1280。选中港湾镜头，调整缩放和位置，让岸线落在画面中间。','Save a copy and set its canvas to 720 × 1280. Select the harbor shot, then adjust scale and position to center the shoreline.')
      },
      'audio-duck':{
        chip:T('落日假期 · 已选绒面电钢','Sundown · Piano selected'),
        prompt:T('把选中的电钢琴片段音量调到 50%，海浪和鼓组别动。','Set the selected piano clip to 50% volume. Leave the waves and drums alone.'),
        steps:[T('核对选区 · 绒面电钢','Checked the selected piano clip'),T('片段音量 100% → 50%','Clip volume 100% → 50%')],
        reply:T('电钢琴片段的音量已调到 50%。海浪和鼓组保持原来的音量。','Piano clip volume is now 50%. Waves and drums are unchanged.')
      }
    };
    createAutoShowcase(cutDemo,{
      presets:['swap-clip','audio-duck','vertical-cut'],durationMs:4400,
      onApply(key,{schedule}){
        animateAgentLog(cutDemo,presets[key],key==='vertical-cut'?fn=>schedule(fn,420):schedule);
        const swap=key==='swap-clip', portrait=key==='vertical-cut';
        const index=swap?2:portrait?6:4;
        const pos=[8,19.5,13.5][swap?0:portrait?1:2];
        tab.textContent=swap?T('落日假期.scut','Sundown.scut'):T('落日假期 · 窗边.scut','Sundown · Window.scut');
        time.textContent='00:'+String(Math.floor(pos)).padStart(2,'0')+ (pos%1?':12':':00')+' / 00:24:00';
        playhead.style.left='calc(98px + (100% - 110px) * '+pos/24+')';
        function shot(id,text){
          picture.src='/media/finder/'+id+'.webp';
          badge.textContent=text;
          all('[data-cut-shot]',cutDemo).forEach(el=>el.setAttribute('aria-pressed',String((swap||portrait)&&el.dataset.cutShot===id)));
        }
        const clips=all('.sc-wcut-slot',cutDemo);
        clips.forEach((el,i)=>{
          el.classList.toggle('is-swap',swap&&i===index);
          el.classList.toggle('is-monitor',portrait&&i===index);
        });
        slot.classList.remove('is-swapped');
        $('img',slot).src=swap?'/media/finder/04.webp':'/media/finder/10.webp';
        info.textContent='1280 × 720';
        mon.classList.remove('is-vertical');
        piano.classList.remove('is-ducked');
        piano.textContent=T('片段音量 100%','Clip volume 100%');
        piano.closest('.sc-wcut-track').classList.toggle('is-adjust',!swap&&!portrait);
        if(swap){
          shot('04',T('原镜头 · 04 转动旋钮','Before · 04 Tuning'));
          schedule(()=>{
            shot('10',T('已替换 · 10 又听见了','After · 10 By the window'));
            tab.textContent=T('落日假期.scut · 未保存','Sundown.scut · Unsaved');
            $('img',slot).src=picture.src;
            slot.classList.replace('is-swap','is-swapped');
          },1560);
        } else if(portrait){
          shot('11',T('11 港湾初灯','11 Harbor lights'));
          schedule(()=>{
            mon.classList.add('is-vertical');
            badge.textContent=T('构图示例 · 9∶16','Framing · 9∶16');
            info.textContent='720 × 1280';
          },1560);
        } else {
          shot('07',T('07 海岬灯塔','07 Lighthouse'));
          schedule(()=>{piano.classList.add('is-ducked');piano.textContent=T('片段音量 50%','Clip volume 50%');},1560);
        }
      }
    });
  }


  const boardDemo = $('[data-demo="board"]');
  if(boardDemo){
    const inner=$('[data-wb-inner]',boardDemo);
    const marquee=$('[data-wb-marquee]',inner);
    const nodes=Object.fromEntries(all('[data-wb-node]',inner).map(el=>[el.dataset.wbNode,el]));
    const edges=[['sketch','clay'],['turn','clay'],['clay','island']];
    const paths=all('[data-wb-wire]',inner);
    const svg=paths[0].ownerSVGElement;
    let selected=[];
    function align(){
      const w=inner.clientWidth,h=inner.clientHeight;
      if (!w || !h)return;
      svg.setAttribute('viewBox','0 0 '+w+' '+h);
      for (const n of [nodes.clay,nodes.island]) n.style.top=(h*.54-n.offsetHeight/2)+'px';
      edges.forEach(([a,b],i)=>{
        const from=nodes[a],to=nodes[b];
        const x=from.offsetLeft+from.offsetWidth,y=from.offsetTop+from.offsetHeight/2;
        const u=to.offsetLeft,v=to.offsetTop+to.offsetHeight/2;
        const mid=(x+u)/2;
        paths[i].setAttribute('d',['M',x,y,'C',mid,y,mid,v,u,v].join(' '));
      });
      marquee.hidden=!selected.length;
      if(marquee.hidden)return;
      const group=selected.map(id=>nodes[id]);
      const x=Math.min(...group.map(n=>n.offsetLeft))-9,y=Math.min(...group.map(n=>n.offsetTop))-9;
      Object.assign(marquee.style,{left:x+'px',top:y+'px',
        width:(Math.max(...group.map(n=>n.offsetLeft+n.offsetWidth))-x+9)+'px',
        height:(Math.max(...group.map(n=>n.offsetTop+n.offsetHeight))-y+9)+'px'});
    }
    const obs=new ResizeObserver(align);
    [inner,...Object.values(nodes)].forEach(el=>obs.observe(el));
    createAutoShowcase(boardDemo,{
      presets:['derive-clay','derive-figurine','trace-lineage'],durationMs:[3500,3500,3100],
      onApply(key,{schedule}){
        const trace=key==='trace-lineage';
        const start=key==='derive-clay';
        selected=trace?[]:start?['sketch','turn']:['clay'];
        const result=start?'clay':'island';
        function paint(done){
          Object.entries(nodes).forEach(([id,n])=>{
            const source=trace?id!=='island':selected.includes(id);
            const derived=done&&id===result;
            n.classList.toggle('is-selected',source);
            n.classList.toggle('is-derived',derived);
            n.classList.toggle('is-dim',!source&&!derived);
          });
          paths.forEach((el,i)=>el.classList.toggle('is-flow',done&&(trace||edges[i][1]===result)));
          align();
        }
        paint(trace);
        if(!trace)schedule(()=>paint(true),850);
      }
    });
  }


  const versions = $('[data-demo="versions"]');
  if (versions) {
    const demo=$('.version-demo',versions);
    const draft=$('.revision-list span:last-child',demo);
    const badge=$('.revision-bar span',demo);
    const action=$('.revision-bar b',demo);
    createAutoShowcase(versions,{
      presets:['wipe','restore'],durationMs:[4500,3600],
      onApply(key,{schedule}){
        draft.hidden=true;
        demo.classList.remove('is-restored','is-restoring');
        badge.textContent='V1　⇄　V2';
        action.textContent=T('恢复 V1 为草稿','Restore V1 as draft');
        if(key==='restore'){
          schedule(()=>demo.classList.add('is-restoring'),920);
          schedule(()=>{
            demo.classList.remove('is-restoring');
            demo.classList.add('is-restored');
            draft.hidden=false;
            badge.textContent='V1 → V3';
            action.textContent=T('已恢复为草稿','Draft restored');
          },1580);
        }
      },
      onFrame(key,ms){
        const t=Math.min(1,Math.max(0,(ms-350)/3700));
        const x=key==='wipe'?50+32*Math.sin(t*2*Math.PI):50;
        demo.style.setProperty('--divide',x+'%');
      }
    });
  }

  function setupProjectShowcase(){
    const tabs=all('.project-choice'), visual=$('.project-visual');
    if(!visual || !tabs.length) return;
    const histories=[
      ['站姿初稿|角色设定集','飞行动势|画上红围巾|添邮包和信|海岛上色|排版盖邮戳','整体白模|海鹦材质|灯塔材质|礁石与海浪'],
      ['海岸背景|加入人物|摆放主罐|方版定稿','海岸背景|加入人物|放置主罐|加上水花|主罐居中|罐身特写|横版定稿','海岸背景|加入人物|竖版定稿'],
      ['窗帘空镜|海面留白|眼部特写|侧脸近景|人物居右|完整画幅','海面空镜|窗帘细节|收音机特写|窗台近景|人物背影|拉帘动作|左侧留白|右侧取景|完整画幅','片头选帧|补入空镜|旋钮特写|转场选帧|窗边镜头|补入过场|人物近景|片尾选帧']
    ];
    const english=[
      ['Pose study|Model sheet','Flight sketch|Red scarf|Mailbag|Island colors|Postmark','Clay model|Puffin|Lighthouse|Rock & waves'],
      ['Coast|Figure|Can|Final layout','Coast|Figure|Can|Splash|Centered can|Close-up|Final layout','Coast|Figure|Final layout'],
      ['Curtain|Seascape|Eyes|Profile|Right crop|Full frame','Seascape|Curtain|Radio|Windowsill|Silhouette|Hand|Left crop|Right crop|Full frame','Opening|Cutaway|Dial|Transition|Window|Bridge|Portrait|End frame']
    ];
    const panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
    const control=document.createElement('button');
    control.type='button';
    control.className='project-toggle sc-autoplay-btn';
    control.innerHTML='<i class="demo-icon" aria-hidden="true"></i><span></span>';
    $('.project-choices').append(control);
    const flight=document.createElement('img');
    flight.className='project-flight';
    flight.alt='';
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const flightMs=500, stepMs=flightMs+200;
    let period, targets, delay;
    let index=0, time=0, last=0, frame=0, visible=false, paused=motion.matches;
    let sources, cards, selected, panel, notes, arrived;
    function preview(img,n,v){
      const original=$('img',cards[n]).dataset.original;
      let src=original;
      img.style.backgroundImage='';
      img.style.objectPosition='';
      if(v<notes[n].length){
        if(index===0 && n===2) src='/media/drafts/isle'+v+'.webp';
        else if(index===0) src=n===0?'/media/drafts/character-v1.webp':'/media/drafts/rough'+v+'.webp';
        if(index===1){
          const prefix='/media/editions/'+['centre-square','wide','portrait-poster'][n];
          const layers=[prefix+(n===1?'-scene-0':'-scene'),prefix+'-person',prefix+'-product',prefix+'-water'];
          if(v<=4){
            src=layers[v-1]+'.webp';
            img.style.backgroundImage=layers.slice(0,v-1).reverse().map(path=>'url('+path+'.webp)').join(',');
            img.style.backgroundSize='cover';
            img.style.backgroundPosition='center';
          }else src='/media/editions/'+(v===5?'centre':'macro')+'-wide.webp';
        }
        if(index===2 && n===2) src='/media/finder/'+['01','02','04','06','08','09','10'][v-1]+'.webp';
        if(index===2 && n!==2){
          const crops=[
            [[0,50,310],[28,55,250],[65,30,370],[70,45,210],[42,48,130]],
            [[36,12,360],[0,40,285],[33,80,315],[23,96,175],[75,42,190],[100,2,285],[0,50,120],[100,50,125]]
          ];
          const [x,y,zoom]=crops[n][v-1];
          img.style.objectPosition='-1000px 0';
          img.style.backgroundImage='url('+src+')';
          img.style.backgroundPosition=x+'% '+y+'%';
          img.style.backgroundSize='auto '+zoom+'%';
        }
      }
      if(img.getAttribute('src')!==src) img.src=src;
    }
    function viewDraft(version){
      const card=cards[selected];
      const rows=all('.case-details li button',panel);
      rows.forEach((button,i)=>button.setAttribute('aria-pressed',String(rows.length-i===version)));
      preview($('img',card),selected,version);
      $('.case-version',card).textContent='V'+version;
      card.classList.toggle('reviewing',version!==rows.length);
    }
    function resetDraft(){
      if(selected!=null) viewDraft(all('.case-details li',panel).length);
      flight.hidden=false;
    }
    function select(n,version,animate=false){
      const details=$('.case-details',panel), list=$('ol',details);
      if(selected!==n){
        cards.forEach((card,i)=>card.setAttribute('aria-pressed',String(i===n)));
        $('strong',details).textContent=$('span',cards[n]).textContent;
        list.replaceChildren();
        selected=n;
      }
      if(list.childElementCount===version) return;
      $('small',list)?.remove();
      for(let v=list.childElementCount+1;v<=version;v++){
        const row=document.createElement('li');
        row.innerHTML='<button type=button><img alt=""><b>V'+v+'</b><span>'+notes[n][v-1]+'</span></button>';
        $('button',row).onclick=()=>{
          paused=true;
          flight.hidden=true;
          viewDraft(v);
          sync();
        };
        preview($('img',row),n,v);
        list.prepend(row);
      }
      $('button',list.firstChild).insertAdjacentHTML('beforeend','<small>'+T('当前','Current')+'</small>');
      viewDraft(version);
      list.scrollTop=0;
      if(animate && !motion.matches){
        list.firstChild.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:320});
        $('.case-version',cards[n]).animate([{transform:'scale(1.3)',background:'#cedbff'},{transform:'scale(1)'}],{duration:400});
      }
    }
    function land(count){
      if(count===arrived) return;
      const version=notes[1].length-targets.slice(count).filter(n=>n===1).length;
      const sky=panel.id==='project-sky';
      const intro=sky && count<2;
      cards[0].classList.toggle('pending',!sky && count<1);
      cards[1].classList.toggle('pending',intro);
      if(sky){
        const pose=count===0?1:2;
        preview($('img',cards[0]),0,pose);
        $('.case-version',cards[0]).textContent='V'+pose;
      }
      cards[2].classList.toggle('pending',count<=targets.indexOf(2));
      cards.forEach(card=>{card.disabled=card.classList.contains('pending')});
      preview($('img',cards[1]),1,version);
      $('.case-version',cards[1]).textContent='V'+version;
      const modelStep=count-targets.indexOf(2);
      if(sky){
        $('.old-list',panel).hidden=modelStep>=0;
        $('.model-files',panel).hidden=modelStep<0;
      }
      if(sky && modelStep>0) select(2,modelStep,arrived>=0);
      else if(intro) select(0,count+1,count===1);
      else select(1,version,arrived>=0 && targets[count-1]===1);
      arrived=count;
    }
    function render(){
      tabs[index].style.setProperty('--progress',time/period);
      if(arrived===targets.length) return;
      const step=(time-delay)/stepMs;
      const active=Math.floor(step), p=(step-active)*stepMs/flightMs;
      land(Math.max(0,Math.min(targets.length,active+Number(p>=1))));
      if(active<0 || active>=targets.length || !sources[active] || p>=1){
        flight.remove();
        $('.incoming',panel)?.classList.remove('incoming');
        return;
      }
      const from=sources[active],to=$('img',cards[targets[active]]);
      if(!flight.isConnected){
        flight.src=from.src;
        flight.style.cssText=from.style.cssText;
        from.closest('.old-list>div')?.classList.add('incoming');
        panel.append(flight);
      }
      const a=from.getBoundingClientRect(), b=to.getBoundingClientRect(), box=panel.getBoundingClientRect();
      const t=p*p*(3-2*p), lift=Math.sin(Math.PI*p);
      const x=a.left+(b.left-a.left)*t-box.left, y=a.top+(b.top-a.top)*t-box.top-48*lift;
      Object.assign(flight.style,{width:a.width+(b.width-a.width)*t+'px',height:a.height+(b.height-a.height)*t+'px',transform:'translate('+x+'px,'+y+'px) rotate('+(-5*lift)+'deg)'});
    }
    function show(i){
      resetDraft();
      flight.remove();
      $('.incoming',visual)?.classList.remove('incoming');
      index=i;
      panel=panels[i];
      tabs.forEach((tab,k)=>{
        tab.setAttribute('aria-pressed',String(i===k));
        panels[k].hidden=i!==k;
      });
      cards=all('.case-library .case-file',panel);
      cards.forEach(card=>{
        const img=$('img',card);
        img.dataset.original ||= img.getAttribute('src');
      });
      notes=T(histories,english)[i].map(s=>s.split('|'));
      const downloads=all('.old-list:not(.model-files) img',panel);
      downloads.forEach((img,j)=>preview(img,1,notes[1].length-downloads.length+1+j));
      sources=[$('.chat-line img',panel),...downloads,$('.desktop-doc img',panel)];
      targets=[0,...downloads.map(()=>1),2];
      delay=350;
      if(panel.id==='project-sky'){
        const revision=$('.desktop-shortcuts img',panel);
        preview(revision,1,2);
        // Give the postcard its own V1 beat after the character sheet lands.
        sources.splice(1,0,null,revision);
        targets.splice(1,0,null,1);
        const files=all('.model-files img',panel);
        sources.push(...files);
        targets.push(...files.map(()=>2));
        delay=800;
      }
      const settled=delay+targets.length*stepMs;
      period=settled+2500;
      selected=null;
      arrived=-1;
      time=motion.matches || (paused && panel.id!=='project-sky') ? settled : 0;
      last=0;
      render();
      if(motion.matches && panel.id==='project-sky'){select(0,2);viewDraft(1)}
    }

    function tick(now){
      if(last) time+=Math.min(100,now-last);
      last=now;
      if(time>=period) show((index+1)%tabs.length);
      else render();
      frame=requestAnimationFrame(tick);
    }
    function sync(){
      cancelAnimationFrame(frame);
      last=0;
      control.dataset.state=paused?'play':'pause';
      const label=paused?T('继续轮播','Play carousel'):T('暂停轮播','Pause carousel');
      $('span',control).textContent=label;
      control.setAttribute('aria-label',label);
      if(!paused && visible && !document.hidden) frame=requestAnimationFrame(tick);
    }
    control.onclick=()=>{
      paused=!paused;
      if(!paused){
        resetDraft();
        const step=arrived;
        arrived=-1;
        land(step);
      }
      sync();
    };
    tabs.forEach((tab,i)=>{
      tab.onclick=()=>show(i);
      all('.case-library .case-file',panels[i]).forEach((card,n)=>{
        card.onclick=()=>{
          paused=true;
          resetDraft();
          if(n===selected){sync();return}
          flight.hidden=true;
          select(n,Number($('.case-version',card).textContent.slice(1)));
          sync();
        };
      });
    });
    motion.addEventListener('change',()=>{paused=motion.matches;show(index);sync()});
    document.addEventListener('visibilitychange',sync);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0}).observe(visual);
    show(0);
    sync();
  }
  setupProjectShowcase();

  const studioDemo = $('[data-demo="3d"]');
  if (studioDemo) {
    const canvas=$('[data-3d-canvas]',studioDemo);
    const loading=$('[data-3d-loading]',studioDemo);
    const stats=$('[data-3d-stats]',studioDemo);
    const bar=$('[data-3d-bar-label]',studioDemo);
    const scene={
      channels:[T('多通道','Channels'),T('怎么在同一角度比较材质通道？','How do I compare material channels from one angle?'),
        T('点工具栏的「多通道效果预览」。沿着斜切分区看，金属度显示哪些部分是金属，粗糙度显示表面有多光滑。','Open the multi-channel preview in the toolbar. Compare metalness and roughness across the diagonal strips.')],
      pbr:['PBR',T('怎么看金属和烤漆的反光？','How can I compare steel and lacquer?'),
        T('退出多通道，切回「材质」。拖动模型，比较冲煮头和外壳上高光的宽度与亮度。','Exit multi-channel preview and choose Material. Rotate the model and compare highlights on the brew heads and case.')],
      wireframe:[T('线框','Wireframe'),T('怎么检查表盘边缘的网格？','How can I check the mesh around a dial?'),
        T('切到「线框」，沿表盘外圈看三角面的分布。想同时看材质，可以用「叠加线框」。','Choose Wireframe to inspect triangles around the rim. Use the wireframe overlay to see edges over the material.')],
      matcap:['MatCap',T('不看原来的配色，怎么检查把手的曲面？','How can I inspect the handle without the original colors?'),
        T('选择 MatCap，转动咖啡机。观察把手和冲煮头连接处的明暗过渡。','Choose MatCap and rotate the machine. Follow the shading where the handle meets the brew head.')]
    };
    let viewer, pending, current='channels', turn=0, last=0;
    const enterMs=480, exitMs=320;
    let reveal=0, initial=0, delay=0, exiting=false, reduced=false;
    const poster=document.createElement('img');
    poster.className='material-poster';
    poster.alt='';
    const masks=document.createElement('div');
    masks.className='channel-masks';
    masks.hidden=true;
    canvas.before(poster,masks);
    const strips=canvas.nextElementSibling;
    const viewport=canvas.closest('.sc-w3d-stage-area');
    const reset=studioDemo.querySelector('[data-camera-home]');
    const hint=studioDemo.querySelector('[data-camera-hint]');
    let poseHeld=false, tilt=0, pointer=null, queued=0;

    function scheduleDraw(){
      if(!queued)queued=requestAnimationFrame(()=>{queued=0;draw()});
    }
    function holdPose(){
      // Keep the exact angle that was on screen, even mid-orbit or mid-wipe.
      poseHeld=true;
      playback.pause();
      reveal=current==='channels'?1:0;
      exiting=false;
      initial=0;
      if(!pending){
        loading.hidden=false;
        pending=load();
      }
      reset.disabled=false;
    }
    function rotate(yaw,pitch){
      holdPose();
      turn=yaw;
      tilt=Math.max(-.39,Math.min(1.13,pitch));
      scheduleDraw();
    }
    function home(){
      if(!viewer)return;
      poseHeld=false;
      turn=tilt=0;
      exiting=false;
      initial=0;
      reveal=current==='channels'?1:0;
      reset.disabled=true;
      scheduleDraw();
    }
    viewport.addEventListener('pointerdown',event=>{
      if(!event.isPrimary||event.button!==0||pointer||loading.dataset.failed)return;
      const bounds=viewport.getBoundingClientRect();
      pointer={id:event.pointerId,x:event.clientX,y:event.clientY,w:bounds.width,h:bounds.height,yaw:turn,pitch:tilt};
      viewport.setPointerCapture(event.pointerId);
      if(event.pointerType==='touch' && matchMedia('(max-width:680px)').matches){
        pointer.waitForSwipe=true;
        return;
      }
      viewport.classList.add('is-dragging');
      holdPose();
      scheduleDraw();
    });
    viewport.addEventListener('pointermove',event=>{
      if(pointer?.id!==event.pointerId)return;
      if(pointer.waitForSwipe){
        const dx=Math.abs(event.clientX-pointer.x), dy=Math.abs(event.clientY-pointer.y);
        if(dx<6 || dy>=dx) return;
        pointer.waitForSwipe=false;
        viewport.classList.add('is-dragging');
      }
      rotate(pointer.yaw-(event.clientX-pointer.x)*Math.PI*2/pointer.w,
             pointer.pitch+(event.clientY-pointer.y)*Math.PI*.85/pointer.h);
    });
    function endDrag(event){
      if(pointer?.id!==event.pointerId)return;
      pointer=null;
      viewport.classList.remove('is-dragging');
      scheduleDraw();
    }
    for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,endDrag);
    viewport.addEventListener('keydown',event=>{
      if(loading.dataset.failed || event.altKey || event.ctrlKey || event.metaKey)return;
      const step=event.shiftKey ? .42 : .14;
      if(event.key==='Home')home();
      else if(event.key==='ArrowLeft')rotate(turn+step,tilt);
      else if(event.key==='ArrowRight')rotate(turn-step,tilt);
      else if(event.key==='ArrowDown')rotate(turn,tilt+step);
      else if(event.key==='ArrowUp')rotate(turn,tilt-step);
      else return;
      event.preventDefault();
    });
    reset.addEventListener('click',home);
    viewport.addEventListener('dblclick',home);


    // Cache the fixed-camera GLB passes during a sweep. Only their clip edges move.
    const passes=['wire','rough','metal','normal','base'].map((key,i)=>{
      const img=document.createElement('img');
      img.alt='';
      img.style.setProperty('--slice',2-i);
      masks.append(img);
      return {key,img};
    });
    let cachedTheme, decoding=false;
    function pose(key,theme){
      return '/media/studio/arco-'+key+'-'+theme+'.webp';
    }
    function placeEdges(){
      const w=canvas.clientWidth, h=canvas.clientHeight;
      const tilt=h*Math.tan(12*Math.PI/180);
      const band=Math.min(w/6,h*.134)+'px';
      const offset=-Math.pow(1-reveal,3)*(w+tilt);
      masks.style.setProperty('--band',band);
      masks.style.setProperty('--overhang',tilt/2+'px');
      masks.style.setProperty('--offset',offset+'px');
      strips.style.setProperty('--band',band);
      strips.style.translate=offset+'px 0';
      strips.hidden=reveal===0;
    }
    new ResizeObserver(()=>{if(!masks.hidden)placeEdges()}).observe(canvas);
    function draw(){
      const light=document.body.classList.contains('reading-light');
      const theme=light?'light':'dark';
      const sweeping=exiting || (current==='channels' && reveal<1);
      if(sweeping && !reduced && !poseHeld){
        if(cachedTheme!==theme){
          cachedTheme=theme;
          decoding=true;
          passes.forEach(({key,img})=>img.src=pose(key,theme));
          Promise.allSettled(passes.map(({img})=>img.decode())).then(()=>{
            if(cachedTheme===theme)decoding=false;
          });
        }
        const source=pose('pbr',theme);
        if(poster.getAttribute('src')!==source)poster.src=source;
        masks.hidden=poster.hidden=false;
        placeEdges();
        return;
      }
      masks.hidden=true;
      strips.style.translate='0px 0';
      if(viewer){
        viewer.show(exiting?'channels':current,turn,light,tilt,sweeping?reveal:1);
        poster.hidden=true;
        return;
      }
      poster.hidden=false;
      const source=pose(current,theme);
      if(poster.getAttribute('src')!==source)poster.src=source;
      strips.style.setProperty('--band',Math.min(canvas.clientWidth/6,canvas.clientHeight*.134)+'px');
      strips.hidden=current!=='channels';
    }
    onThemeChange(()=>{if(pending||poster.hasAttribute('src'))draw()});
    async function load(){
      await poster.decode().catch(()=>{});
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      try {
        const {createInspector}=await import('/assets/asset-viewer.js?v=8a9695bcb85e');
        viewer=await createInspector(canvas,'/media/studio/arco-duo.glb');
        stats.textContent=viewer.tris.toLocaleString('en-US')+' tris · '+viewer.verts.toLocaleString('en-US')+' verts · '+viewer.materials+T(' 种材质',' materials');
        draw();
        loading.hidden=true;
      } catch(error){
        viewer=null;
        loading.dataset.failed='true';
        reset.hidden=hint.hidden=true;
        viewport.removeAttribute('tabindex');
        viewport.classList.add('is-static');
        loading.hidden=false;
        loading.textContent=T('静态预览 · WebGL 不可用','Still preview · WebGL unavailable');
        console.warn(error);
      }
    }
    const playback=createAutoShowcase(studioDemo,{
      presets:['channels','pbr','wireframe','matcap'], durationMs:[5100,4500,3800,3800],
      frameLimit(){
        if(!masks.hidden && decoding)return 0;
        // Do not let a slow first WebGL draw consume the comparison hold.
        if(current==='channels')return enterMs/4;
        if(exiting)return exitMs/4;
        return Infinity;
      },
      onApply(key,{schedule,picked,still}){
        reduced=still || matchMedia('(prefers-reduced-motion: reduce)').matches;
        exiting=!reduced && current==='channels' && key!=='channels' && reveal>0;
        initial=exiting ? reveal : 0;
        delay=reduced || picked ? 0 : 620;
        reveal=reduced && key==='channels' ? 1 : initial;
        if(!picked || !poseHeld){
          tilt=turn=0;
          poseHeld=false;
          reset.disabled=true;
        }
        current=key;last=0;
        const info=scene[key];
        animateAgentLog(studioDemo,{chip:T('双头咖啡机 · ','Arco Duo · ')+info[0],prompt:info[1],steps:[],reply:info[2]},fn=>schedule(fn,340));
        bar.textContent='arco-duo.glb · '+info[0];
        stats.classList.toggle('is-highlight',key==='wireframe');
        draw();
        // Defer the first GPU compilation until the initial sweep has settled.
        schedule(()=>{pending??=load()},reduced?0:key==='channels'?delay+enterMs+120:initial*exitMs+50);
      },
      onFrame(key,ms){
        if(key==='channels'){
          if(reveal===1 || ms<=delay)return;
          reveal=Math.min(1,(ms-delay)/enterMs);
          draw();
          return;
        }
        const start=initial*exitMs;
        if(exiting){
          reveal=Math.max(0,initial-ms/exitMs);
          exiting=reveal>0;
          draw();
          return;
        }
        const length=key==='pbr'?4500:3800;
        if(!viewer || poseHeld || (ms-last<40 && ms<length))return;
        last=ms;
        const t=Math.max(0,ms-start)/(length-start);
        turn=.36*(1-Math.cos(2*Math.PI*t));
        draw();
      }
    });
  }


  // Duplicate only the decorative pass. Both halves have identical end spacing.
  const connections = $('.connections');
  if (connections) {
    all('.providers',connections).forEach(list => {
      const viewport=document.createElement('div'), track=document.createElement('div');
      viewport.className='provider-window';
      track.className='provider-track';
      const copy=list.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      list.replaceWith(viewport);
      viewport.append(track);
      track.append(list,copy);
    });
    const pause=document.createElement('button');
    pause.type='button';
    pause.className='provider-toggle';
    pause.innerHTML='<span class="demo-icon" aria-hidden="true"></span>';
    function setPaused(value){
      connections.classList.toggle('is-paused',value);
      pause.setAttribute('aria-pressed',String(value));
      pause.title=value?T('继续滚动','Resume scrolling'):T('暂停滚动','Pause scrolling');
      pause.setAttribute('aria-label',pause.title);
    }
    setPaused(false);
    pause.addEventListener('click',()=>setPaused(!connections.classList.contains('is-paused')));
    $('#ecosystem .sc-section-head').append(pause);
  }

  // The three captures are the same Pixel Farm template at its native CSS viewports.
  function farmScene(scope,key,schedule) {
    const pane=$('.farm-preview',scope);
    const get=s=>$(s,pane);
    const hero=key==='play', annotate=hero||key==='element-note';
    const scene=$('.farm-scene',pane);
    const ref=$('.farm-ref',scope);
    const prompt=T('用项目里的 shop-blue.svg 替换商店图标，别改金币和种子。','Use the project’s shop-blue.svg for the shop button. Keep gold and seeds.');
    const data={
      desk:[T('桌面','Desktop'),'1366 × 768',''],
      ios:['iPhone 18 Pro Max','956 × 440','2868 × 1320'],
      android:['Galaxy S26 Ultra','891 × 412','3120 × 1440']
    };
    function device(id) {
      const [title,size,pixels]=data[id];
      pane.dataset.frame=id;
      get('.farm-device').textContent=title;
      get('.farm-size').textContent=T('视口 ','Viewport ')+size+' CSS px';
      get('.farm-pixels').textContent=pixels?T('屏幕 ','Screen ')+pixels+' px':'';
      scene.src='/media/farm-'+id+'.png';
    }
    const chip=T('像素农场 · 多机型适配','Pixel Farm · Devices');
    const msg=$('[data-agent-msg]',scope);
    const phase=value=>pane.dataset.phase=value;
    phase('idle');
    get('.farm-hint').textContent=T('选取网页元素　 Esc 取消','Pick a web element　 Esc to cancel');
    ref.hidden=true;
    msg.hidden=false;
    const info=key==='galaxy' ? {
      chip,prompt:T('在 Galaxy 上要检查哪些地方？','What should I check on Galaxy?'),
      steps:[],
      reply:T('横屏时，留意左侧摄像头和屏幕圆角。检查右上角的背包和底部的播种按钮有没有被遮住。','In landscape, check that the camera cutout and corners leave the backpack and sow buttons fully visible.')
    } : {
      chip,prompt:T('怎么检查农场在 iPhone 上的布局？','How do I check the iPhone layout?'),
      steps:[],
      reply:T('点设备图标，选 iPhone 18 Pro Max，切到横屏。看看商店和背包有没有被遮住。','Open the device menu, choose iPhone 18 Pro Max and rotate to landscape. Check the shop and backpack.')
    };
    const base=hero?2100:0;
    if(key==='galaxy')device('android');
    else if(key==='element-note')device('ios');
    else { device('desk'); schedule(()=>device('ios'),950); }
    if(key!=='element-note')animateAgentLog(scope,info,schedule);
    if(!annotate)return;
    const at=(ms,run)=>schedule(run,base+ms);
    at(0,()=>{
      $('[data-agent-chip]',scope).textContent=T('像素农场 · 元素批注','Pixel Farm · Element note');
      $('[data-agent-steps]',scope).replaceChildren();
      $('[data-agent-reply]',scope).classList.remove('is-on');
      $('[data-agent-prompt]',scope).textContent=T('继续对话…','Message Agent…');
      animateAgentLog(scope,{
        prompt:T('怎么标出要换图标的按钮？','How do I point out a button?'),steps:[],
        reply:T('点工具栏里的箭头，选中商店按钮。写好批注，点「添加到会话」，确认后发送。','Use the arrow to select the shop button. Write a note, click Add to chat, then send it.')
      },fn=>schedule(fn,250));
      phase('tool');
    });
    at(420,()=>phase('inspect'));
    at(1100,()=>phase('target'));
    at(1910,()=>{
      phase('note');
      typeText(get('.farm-note-text'),prompt,schedule,{startMs:170,charMs:Math.floor(1350/prompt.length),caret:true});
    });
    at(3740,()=>phase('send'));
    at(4320,()=>{
      phase('draft');
      $('[data-agent-prompt]',scope).textContent=prompt;
      get('.farm-hint').textContent=T('批注已加入会话草稿 · 等待发送','Note attached to draft · Ready to send');
    });
    at(5080,()=>{
      phase('submit');
      get('.farm-hint').textContent=T('发送批注 ↑','Send note ↑');
    });
    at(5460,()=>{
      phase('sent');
      ref.hidden=false;
      animateAgentLog(scope,{
        prompt,steps:[T('找到 #visit-store 的图标引用','Found the #visit-store image'),T('更新 HTML 中的图标路径','Updated the image path in HTML')],
        reply:T('商店按钮已引用新图标，金币和种子的代码未改动。','Updated the shop icon reference. Gold and seed logic is unchanged.')
      },schedule);
    });
    at(6630,()=>phase('done'));
  }
  const playDemo=$('[data-demo="play"]');
  if(playDemo)createAutoShowcase(playDemo,{
    presets:['phone-frame','galaxy','element-note'],durationMs:[3800,3200,9500],
    onApply(key,{schedule}){farmScene(playDemo,key,schedule);}
  });



  /* =========================================================================
     10. Bento Switchers, Frameless Lightbox, Windbell 3D Modal, Template Modal & Releases
  ========================================================================= */
  all('[data-bento-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.sc-bento-card, .sc-real-frame, .sc-bento-media');
      if (!box) return;
      const img = $('.sc-bento-media img, img', box);
      const zoom = $('.sc-bento-zoom', box);
      all('[data-bento-switch]', box).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (img) {
        img.src = btn.dataset.bentoSwitch;
        if (btn.dataset.bentoAlt) img.alt = btn.dataset.bentoAlt;
      }
      if (zoom) {
        zoom.dataset.lightboxSrc = btn.dataset.bentoSwitch;
        zoom.dataset.lightboxTitle = btn.dataset.bentoTitle || btn.textContent;
      }
    });
  });

  const lbDialog = $('#sc-lightbox');
  if (lbDialog) {
    const lbTitle = $('[data-lb-title]', lbDialog);
    const lbMedia = $('[data-lb-media]', lbDialog);
    const lbZoomBtn = $('[data-lb-zoom]', lbDialog);
    const lbClose = $('[data-lb-close]', lbDialog);
    const lbPrev = $('[data-lb-prev]', lbDialog);
    const lbNext = $('[data-lb-next]', lbDialog);
    let gallery = [];
    let galleryIdx = -1;

    function refreshGallery() {
      gallery = all('.sc-bento-zoom[data-lightbox-src]').map((el) => ({
        src: el.dataset.lightboxSrc,
        title: el.dataset.lightboxTitle || ''
      }));
    }
    function toggleZoom() {
      const z = lbMedia.classList.toggle('zoomed');
      if (lbZoomBtn) lbZoomBtn.textContent = z ? T('适应窗口', 'Fit') : '1:1';
    }
    function showAt(idx) {
      if (!gallery.length) return;
      galleryIdx = (idx + gallery.length) % gallery.length;
      const item = gallery[galleryIdx];
      openLightbox({ src: item.src, title: item.title, video: false, fromGallery: true });
    }
    function openLightbox({ src, title, video, fromGallery = false }) {
      if (!src) return;
      refreshGallery();
      if (!fromGallery) {
        galleryIdx = gallery.findIndex((g) => g.src === src && g.title === (title || ''));
        if (galleryIdx < 0) galleryIdx = gallery.findIndex((g) => g.src === src);
      }
      const hasGallery = galleryIdx >= 0 && gallery.length > 1 && !video;
      if (lbPrev) lbPrev.hidden = !hasGallery;
      if (lbNext) lbNext.hidden = !hasGallery;
      if (lbTitle) lbTitle.textContent = title || 'SparkCrate';
      lbMedia.classList.remove('zoomed');
      lbMedia.innerHTML = '';
      if (video) {
        const v = document.createElement('video');
        v.src = src; v.controls = true; v.playsInline = true; v.autoplay = true;
        lbMedia.appendChild(v);
        if (lbZoomBtn) lbZoomBtn.hidden = true;
      } else {
        const img = document.createElement('img');
        img.src = src; img.alt = title || '';
        img.addEventListener('click', (e) => { e.stopPropagation(); toggleZoom(); });
        lbMedia.appendChild(img);
        if (lbZoomBtn) { lbZoomBtn.hidden = false; lbZoomBtn.textContent = '1:1'; }
      }
      if (!lbDialog.open) lbDialog.showModal();
    }

    if (lbZoomBtn) lbZoomBtn.addEventListener('click', toggleZoom);
    if (lbClose) lbClose.addEventListener('click', () => lbDialog.close());
    if (lbPrev) lbPrev.addEventListener('click', (e) => { e.stopPropagation(); showAt(galleryIdx - 1); });
    if (lbNext) lbNext.addEventListener('click', (e) => { e.stopPropagation(); showAt(galleryIdx + 1); });
    lbDialog.addEventListener('close', () => { lbMedia.innerHTML = ''; lbMedia.classList.remove('zoomed'); });
    lbDialog.addEventListener('click', (e) => { if (e.target === lbDialog || e.target === lbMedia) lbDialog.close(); });
    lbDialog.addEventListener('keydown', (e) => {
      if (galleryIdx < 0 || gallery.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); showAt(galleryIdx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); showAt(galleryIdx + 1); }
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-src]');
      if (trigger) {
        e.preventDefault();
        openLightbox({ src: trigger.dataset.lightboxSrc, title: trigger.dataset.lightboxTitle || '', video: trigger.dataset.lightboxType === 'video' });
        return;
      }
      const mediaBox = e.target.closest('.sc-bento-media, .sc-real-frame');
      if (mediaBox && !e.target.closest('.sc-bento-switches')) {
        const zoomBtn = $('.sc-bento-zoom[data-lightbox-src]', mediaBox);
        if (zoomBtn) {
          e.preventDefault();
          openLightbox({ src: zoomBtn.dataset.lightboxSrc, title: zoomBtn.dataset.lightboxTitle || '', video: false });
        }
      }
    });
  }

  const tplDialog = $('#sc-tpl-modal');
  if (tplDialog) {
    const tTitle = $('[data-tpl-title]', tplDialog);
    const tCover = $('[data-tpl-cover]', tplDialog);
    const tDesc = $('[data-tpl-desc]', tplDialog);
    const tFiles = $('[data-tpl-files]', tplDialog);
    const tAction = $('[data-tpl-action]', tplDialog);
    const tClose = $('[data-tpl-close]', tplDialog);

    if (tClose) tClose.addEventListener('click', () => tplDialog.close());
    tplDialog.addEventListener('click', (e) => { if (e.target === tplDialog) tplDialog.close(); });

    all('[data-tpl-card]').forEach((card) => {
      card.addEventListener('click', () => {
        tTitle.textContent = card.dataset.tplTitle || '';
        tCover.src = card.dataset.tplCover || '';
        tCover.alt = card.dataset.tplTitle || '';
        tDesc.textContent = card.dataset.tplDesc || '';
        tFiles.innerHTML = '';
        (card.dataset.tplFiles || '').split('|').filter(Boolean).forEach((f) => {
          const li = document.createElement('li');
          li.textContent = f;
          tFiles.appendChild(li);
        });
        const href = card.dataset.tplHref || '#feat-layers';
        tAction.textContent = card.dataset.tplAction || T('去体验对应功能 ↑', 'Jump to Demo ↑');
        tAction.setAttribute('href', href);
        tAction.dataset.presetTarget=href==='#feat-play' ? 'phone-frame':
          ({'#feat-3d':'channels','#feat-layers':'ai-sky','#feat-board':'derive-clay','#feat-cut':'swap-clip'}[href]||'');
        if (href.startsWith('/play/')) {
          tAction.setAttribute('target', '_blank');
          tAction.setAttribute('rel', 'noopener');
        } else {
          tAction.removeAttribute('target');
          tAction.removeAttribute('rel');
        }
        tplDialog.showModal();
      });
    });
    if (tAction) tAction.addEventListener('click', () => {
      if (!tAction.getAttribute('href').startsWith('/play/')) tplDialog.close();
      const preset=tAction.dataset.presetTarget;
      if(preset) $('[data-preset="'+preset+'"]')?.click();
    });
  }

  if (location.hostname === 'sparkcrate.app' && $('[data-download]')) {
    const slug = 'SidneyArt/SparkCrate-Releases';
    const releases = 'https://github.com/' + slug + '/releases';
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 6000);
    fetch('https://api.github.com/repos/' + slug + '/releases/latest', {
      credentials: 'omit', signal: abort.signal, referrerPolicy: 'no-referrer'
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const tag = data.tag_name;
        if (data.draft !== false || data.prerelease !== false || typeof tag !== 'string' || !/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag) || !Array.isArray(data.assets)) return;
        const file = 'SparkCrate-Setup-' + tag.slice(1) + '.exe';
        const url = releases + '/download/' + tag + '/' + file;
        const asset = data.assets.find((a) => a.name === file && a.browser_download_url === url && a.state === 'uploaded' && a.size > 0);
        if (!asset) return;
        all('[data-download]').forEach((a) => { a.href = url; });
        all('[data-version]').forEach((a) => { a.textContent = tag; a.href = releases + '/tag/' + tag; });
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
  }
})();
