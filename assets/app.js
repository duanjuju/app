(() => {
  'use strict';
  const get = (s) => document.querySelector(s);
  const all = (s) => Array.from(document.querySelectorAll(s));
  const home = get('#home'),
    column = get('#column'),
    details = get('#details'),
    player = get('#player');
  const base = 'assets/cinema/';
  const films = [
    { title: '冰上打手', duration: '01:44' },
    { title: '棒球', duration: '02:12' },
    { title: '别太快把握遗忘', duration: '02:17' },
    { title: '迟来的重逢', duration: '02:17' },
    { title: '机甲', duration: '02:30' },
    { title: '如愿', duration: '02:07' },
  ];
  const icon = (name) =>
    `<svg class="icon" aria-hidden="true"><use href="${base}icons.svg#i-${name}"></use></svg>`;
  const play = '<span class="w-play" aria-hidden="true"></span>';
  const img = (key, alt = '', cls = '') => `<img src="${base}${key}.webp" class="${cls}" alt="${alt}">`;
  const button = (action, text, cls = '', attrs = '') =>
    `<button type="button" class="${cls}" data-do="${action}" ${attrs}>${text}</button>`;
  const pressed = (active) => `aria-pressed="${active}"`;
  const description = (text) => `<p class="w-sub">${text}</p>`;
  const heading = (first, second) => `<h2 class="w-sectiontitle">${first}<span>${second}</span></h2>`;
  const selectors = (data, index, action) =>
    `<div class="w-sel">${data.map((item, i) => button(action + ':' + i, item, '', pressed(i === index))).join('')}</div>`;
  const video = (label, poster, ad = false) =>
    `<video ${ad ? 'data-src="ad"' : 'class="w-video"'} controls playsinline webkit-playsinline x5-playsinline preload="metadata" aria-label="${label}" poster="${poster}.webp"></video>
     <div class="w-retry" role="status" hidden></div>`;
  const two = (n) => (n < 10 ? '0' : '') + n;
  const timestamp = (t) => two(Math.floor(t / 60)) + ':' + two(Math.floor(t % 60));

  const brief = [
    [0, '资产提取', '把剧本放进画布助手输入框，点「资产提取」，提取人物、场景和道具。'],
    [6.6, '批量资产', '选好图片比例和分辨率，点「批量资产」。角色图生成好了，接下来做分镜。'],
    [10.85, '设计分镜', '用最终整理好的剧本，点「分镜设计」，选好集数，再点「批量分镜」。'],
    [15.85, '链接资产', '分镜已经排好了。点击「链接资产」，给各个镜头配上人物、场景和道具。'],
    [21.05, '生成视频', '检查参考图后点击「生成」。镜头已经生成，点开预览看看表演和构图。'],
    [26.55, '裁剪音频', '从视频里提取人声，再点「裁剪音频」，沿波形选出对应人物的台词。'],
  ];
  const complete = [
    [0, '认识画布', '新建项目，认识画布助手与操作菜单。'],
    [38, '资产提取', brief[0][2]],
    [71, '批量资产', brief[1][2]],
    [237, '分镜设计', brief[2][2]],
    [254, '批量分镜', '点击「批量分镜」，展开每一组镜头。'],
    [269, '链接资产', brief[3][2]],
    [289, '生成视频', brief[4][2]],
    [300, '成片预览', '查看生成的竖屏婚宴片段。'],
    [342, '裁剪音频', brief[5][2]],
    [418, '音频命名', '按照分镜中的人物姓名给音频命名。'],
    [460, '合并参考音', '选中所需的音频片段，合并为参考音。'],
    [490, '链接人物声音', '检查人物名和音频名称，点击「链接资产」。'],
  ];
  let chapter = complete;
  const capCut = [
    [
      '导入素材',
      '开始创作',
      '在画布助手里输入「批量下载视频」。打开剪映，新建项目，导入刚才保存的视频。',
    ],
    [
      '排列镜头',
      '拖到主轨道',
      '把镜头按镜号拖到时间线。先放婚宴全景，再接人物近景，检查动作是否接得上。',
    ],
    ['裁剪画面', '分割 · 删除', '把播放头停在需要剪开的地方，点「分割」，选中多余的停顿并删除。'],
    ['校对字幕', '识别字幕', '选择「识别字幕」，对照台词改正人名，检查每句话的出入点。'],
    ['导出成片', '导出', '完整播放一遍，确认画幅、声音和字幕。点击「导出」，选择分辨率和保存位置。'],
  ];
  const commerce = [
    {
      label: '功能入口',
      title: heading('添加', '带货视频卡'),
      copy: '<p>右键点击画布空白处，打开添加菜单。<br>展开「更多」，选择「带货视频」。</p><p>在同一张卡里添加商品图、文案、主播和声音。</p>',
    },
    {
      label: '操作步骤',
      title: heading('制作', '口播视频'),
      copy: `<ol>
        <li>将商品图拖入「道具」，选主播、声音和场景。</li>
        <li>在「带货文案」里写下主播要说的话。</li>
        <li>点「生成」，AI 会先复核台词和动作。</li>
      </ol>`,
    },
    {
      label: '成品视频',
      title: '<h2>《太火爆了》</h2>',
      copy: '<p>商品口播示例 · 30 秒</p><p>在卡片左侧预览成片，检查商品细节和口播节奏。改完文案，可以再生成一版对比。</p>',
    },
  ];
  const filmPath = (i) => 'assets/films/' + two(i + 1) + '/';
  const poster = (i) => `<img src="${filmPath(i)}poster.webp" alt="">`;

  function timeline(n = 0) {
    const vals = ['wide', 'bride', 'guest', 'group'];
    const f = [
      ['wide', 'gate', 'group'],
      ['gate', 'wide', 'bride'],
      ['wide', 'bride', 'man'],
      ['man', 'guest', 'bride'],
      ['bride', 'group', 'guest'],
    ][n];
    return `<div class="w-cuttop">${f.map((p) => img(p)).join('')}</div><div class="w-timeline"><div class="w-strips">${vals.map((s) => `<span style="background-image:url(assets/cinema/${s}.webp)"></span>`).join('')}</div><div class="w-sound">${Array.from({ length: 115 }, (_, i) => `<b style="height:${14 + Math.abs(Math.sin(i * 14) * Math.cos(i * 0.3)) * 76}%"></b>`).join('')}</div><div class="w-cursor" style="left:${[23, 37, 53, 68, 87][n]}%"></div></div>`;
  }

  let section = 0,
    shopStep = 0,
    step = 0,
    selected = 0,
    timer = 0;
  const pages = {
    demo: '画布基础',
    editing: '剪映实操',
    download: '下载 WLai',
    'share-card': '官网推广码',
    faq: '常见问题',
    workflow: '新功能',
    film: '成片展示',
  };
  const originalTitle = document.title;
  const titles = ['top', 'shop', 'films', 'publishing'];

  function movies() {
    return `<section class="w-pad w-space w-films">
      <div class="w-promo">${heading('画布', '成片')}<span class="w-sub">共 ${films.length} 部作品</span></div>
      <div class="w-workgrid">${films
        .map(({ title, duration }, i) =>
          button(
            'reel:' + i,
            `<div class="w-poster">${poster(i)}<span class="w-circle">${play}</span><span class="w-time">${duration}</span></div>
           <h3>${title}</h3>`,
            'w-movie',
            `aria-label="播放${title}，${duration}"`
          )
        )
        .join('')}</div></section>`;
  }

  function watch() {
    const { title, duration } = films[selected];
    return `<div class="w-watch">
      <div class="w-screen">
        ${video(title, filmPath(selected) + 'poster')}
        ${button('exit-fullscreen', icon('x'), 'w-exit', 'aria-label="退出全屏"')}
      </div>
      <div class="w-now w-row">
        <div class="w-line"><h2 class="w-sectiontitle">${title}</h2><span class="w-tag">${duration}</span></div>
        <div class="w-line">${button('fullscreen', '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/></svg>全屏', 'w-link')}${button('next', '下一部' + icon('arrow-right'), 'w-link')}</div>
      </div>
      <aside class="w-library">
        <div class="w-row"><strong>成片列表</strong><span>${two(selected + 1)} / ${two(films.length)}</span></div>
        <div class="w-shotlist" role="group" aria-label="选择成片">${films
          .map((item, i) =>
            button(
              'reel:' + i,
              `<span class="w-thumb">${poster(i)}${i === selected ? '<i aria-hidden="true"></i>' : ''}</span><span class="w-shot-title">${item.title}<small>${item.duration}</small></span>`,
              '',
              pressed(i === selected)
            )
          )
          .join('')}</div>
      </aside></div>`;
  }

  function shop() {
    const { title, copy } = commerce[shopStep];
    const tabs = commerce
      .map(({ label }, i) =>
        button('shop:' + i, `<span aria-hidden="true">${two(i + 1)}</span>${label}`, '', pressed(i === shopStep))
      )
      .join('');
    const next = [
      button('shop:1', '看操作步骤' + icon('arrow-right'), 'w-action'),
      button('shop:2', play + '看成品视频', 'w-action'),
      button('shop:0', icon('arrow-left') + '返回功能入口', 'w-mild'),
    ];
    const wire = `<svg class="w-shop-wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 100 C55 100 45 0 100 0" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/>
    </svg>`;
    const visual = [
      button('shop:1', `<img src="${base}shop-menu.svg" alt="添加菜单中的更多和带货视频">`, 'w-shop-menu', 'aria-label="选择带货视频，查看操作步骤"') +
        wire + button('shop:2', img('shop-poster') + `<span>${play}</span><small>00:30</small>`, 'w-shop-poster', 'aria-label="播放成片《太火爆了》，30 秒"'),
      `<div class="w-shop-card">
        ${img('shot', '带货视频卡界面，右上方选择素材，下方填写带货文案，右下角生成视频')}
        <span aria-hidden="true">1</span><span aria-hidden="true">2</span><span aria-hidden="true">3</span>
      </div>`,
      `<div class="w-shop-source">${img('shot', '带货视频卡示例')}${icon('arrow-right')}</div>
       ${video('商品短片《太火爆了》', base + 'shop-poster', true)}`,
    ];
    return `<section class="w-shop" aria-label="带货视频教程">
      <div class="w-shop-tabs" role="group" aria-label="教程步骤">${tabs}</div>
      <div class="w-shop-visual${shopStep === 2 ? ' w-shop-film' : ''}">${visual[shopStep]}</div>
      <div class="w-shop-info" aria-live="polite">${title}${copy}</div>
      <div class="w-shop-actions">${next[shopStep]}</div>
    </section>`;
  }

  function showColumn() {
    document.title = section === 3 ? '发布规则与收益 · WLai' : section === 2 ? '成片展示 · WLai' : originalTitle;
    closeVideo();
    all('.w-nav button').forEach((b, i) => b.setAttribute('aria-pressed', i === section));
    get('#lessons').hidden = section !== 0;
    column.hidden = section === 0;
    if (section === 3) {
      column.textContent = '';
      column.appendChild(publishingGuide);
      return;
    }
    column.innerHTML = section ? [null, shop, movies][section]() : '';
    const ad = column.querySelector('video');
    if (ad) openVideo(ad, true, {
      mp4: 'assets/太火爆了.mp4?v=2', lite: 'assets/shop-lite.mp4', webm: 'assets/shop.webm',
    });
  }

  function tutorial() {
    const full = chapter === complete;
    return (
      selectors(['完整教程 · 08:37', '快速看 · 00:30'], full ? 0 : 1, 'version') +
      video('WLai 初级教程', base + 'camera') +
      `<div class="w-stepinfo" aria-live="polite"><b></b><p></p></div>
        <div class="w-chapters">${chapter.map(([t, name], i) => button('seek:' + i, `<small>${timestamp(t)}</small>${name}`)).join('')}</div>
        <div class="w-row"><a class="w-link" data-do="learn:1" href="#editing">剪映实操${icon('arrow-right')}</a><a class="w-mild" href="#films">${play}看成片</a></div>`
    );
  }

  function markChapter(n) {
    const box = get('.w-stepinfo');
    if (box.dataset.chapter === String(n)) return;
    box.dataset.chapter = String(n);
    box.querySelector('b').textContent = '第 ' + (n + 1) + ' 步';
    box.querySelector('p').textContent = chapter[n][2];
    all('.w-chapters button').forEach((b, j) => b.setAttribute('aria-pressed', j === n));
  }

  function editing() {
    const item = capCut[step];
    return `<div class="w-stage"><div class="w-poster w-cut">${timeline(step)}</div>
       <div class="w-pop"><span>${item[0]}</span><strong>${item[1]}</strong></div>
       <div class="w-steps"><span>${step + 1} / 5　步骤演示</span>${button('auto', timer ? '暂停' : icon('play') + '连播')}</div>
       <div class="w-barline" style="width:${(step + 1) * 20}%"></div></div>
       <div class="w-stepinfo" aria-live="polite"><b>第 ${step + 1} 步</b><p>${item[2]}</p></div>
       <div class="w-chapters">${capCut.map(([title], i) => button('step:' + i, `<small>0${i + 1}</small>${title}`, '', pressed(step === i))).join('')}</div>
       <div class="w-row"><a class="w-link" data-do="learn:0" href="#demo">画布基础${icon('arrow-right')}</a><a class="w-mild" href="#films">${play}看成片</a></div>`;
  }

  function stopSteps() {
    clearInterval(timer);
    timer = 0;
  }
  function autoplay() {
    if (timer) {
      stopSteps();
      get('[data-do="auto"]').textContent = '继续';
      return;
    }
    if (step === capCut.length - 1) step = 0;
    timer = setInterval(() => {
      if (++step === capCut.length - 1) stopSteps();
      player.innerHTML = editing();
      if (!timer) get('[data-do="auto"]').textContent = '重播';
    }, 4700);
    player.innerHTML = editing();
  }

  function openTutorial(playNow) {
    const v = player.querySelector('video');
    const path = chapter === complete ? 'assets/tutorial' : base + 'demo';
    markChapter(0);
    v.addEventListener('timeupdate', () => {
      if (!player.contains(v) || v.seeking) return;
      let j = chapter.length - 1;
      while (j > 0 && chapter[j][0] > v.currentTime + 0.04) j--;
      markChapter(j);
    });
    openVideo(v, playNow, { mp4: path + '.mp4', lite: path + '-lite.mp4', webm: path + '.webm' });
  }

  function openFilm(playNow) {
    player.innerHTML = watch();
    const v = player.querySelector('video');
    const watchBox = v.closest('.w-watch');
    watchBox.style.setProperty('--still', 'url(' + JSON.stringify(v.poster) + ')');
    v.addEventListener('playing', () => watchBox.classList.add('w-playing'));
    v.addEventListener('pause', () => watchBox.classList.remove('w-playing'));
    const path = filmPath(selected);
    openVideo(v, playNow, { playlist: path + 'index.m3u8', mp4: path + 'film.mp4', webm: path + 'film.webm' });
  }

  let playback = null;
  function closeVideo() {
    document.body.classList.remove('w-theater');
    if (playback) playback.close();
    playback = null;
  }

  function openVideo(v, playNow, { playlist, mp4, lite, webm }) {
    const message = v.nextElementSibling;
    const supportsWebm = v.canPlayType('video/webm; codecs="vp8, vorbis"');
    const supportsAvc = v.canPlayType('video/mp4; codecs="avc1.4D401F, mp4a.40.2"');
    const sources = [mp4];
    if (lite) sources.push(lite);
    if (supportsWebm) {
      if (supportsAvc) sources.push(webm);
      else sources.unshift(webm);
    }
    // Local files can play directly even when the browser blocks HLS playlist requests.
    if (playlist && location.protocol !== 'file:' && (supportsAvc || !supportsWebm)) sources.unshift(playlist);

    let index = -1;
    let stream = null;
    let wantsPlay = playNow;
    let pendingTime = null;
    let timeout;
    let attempt = 0;
    let closed = false;

    function release() {
      attempt++;
      clearTimeout(timeout);
      if (stream) {
        const oldStream = stream;
        stream = null;
        oldStream.destroy();
      }
    }

    // Some WebViews accept a source but stop delivering frames without an error.
    function monitor() {
      clearTimeout(timeout);
      if (closed || !wantsPlay || document.hidden || v.ended) return;
      const time = v.currentTime;
      timeout = setTimeout(() => {
        if (closed || !wantsPlay || document.hidden || v.ended) return;
        if (v.paused) promptPlay();
        else if (v.currentTime === time) fallback();
        else monitor();
      }, 12000);
    }

    function promptPlay() {
      clearTimeout(timeout);
      wantsPlay = false;
      message.innerHTML = button('play-video', play + '点击播放', 'w-link');
      message.hidden = false;
    }

    function seek() {
      if (pendingTime === null || !v.readyState) return;
      try {
        v.currentTime = pendingTime;
        pendingTime = null;
      } catch (error) {
        // Some WebViews expose metadata before accepting a seek. Retry on canplay.
        if (v.readyState >= 3) pendingTime = null;
      }
    }

    function start(time) {
      if (typeof time === 'number') pendingTime = time;
      wantsPlay = true;
      if (index >= sources.length) return load(0);
      message.hidden = true;
      seek();
      monitor();
      const current = attempt;
      const rejected = (error) => {
        if (current !== attempt || !wantsPlay) return;
        if ((error && error.name === 'NotSupportedError') || v.error) fallback();
        else if (v.paused) promptPlay();
      };
      try {
        const promise = v.play();
        if (promise && promise.catch) promise.catch(rejected);
      } catch (error) {
        rejected(error);
      }
    }

    function fallback() {
      if (closed || index >= sources.length) return;
      if (pendingTime === null && v.currentTime > 0) pendingTime = v.currentTime;
      load(index + 1);
    }

    function load(next) {
      release();
      index = next;
      if (index >= sources.length) {
        wantsPlay = false;
        v.pause();
        message.innerHTML = '视频加载失败' + button('retry', '重试', 'w-link') +
          `<a class="w-link" href="${mp4}">打开原视频</a>`;
        message.hidden = false;
        return;
      }
      const url = sources[index];
      message.hidden = true;
      if (url === playlist) {
        const Hls = window.Hls;
        const native = v.canPlayType('application/vnd.apple.mpegurl') || v.canPlayType('application/x-mpegURL');
        try {
          if (native && (navigator.vendor === 'Apple Computer, Inc.' || !Hls || !Hls.isSupported())) {
            v.src = url;
          } else if (Hls && Hls.isSupported()) {
            const hls = new Hls({
              maxBufferLength: 12,
              maxMaxBufferLength: 18,
              maxBufferSize: 4 * 1024 * 1024,
              backBufferLength: 12,
            });
            stream = hls;
            hls.on(Hls.Events.ERROR, (_, data) => {
              if (data.fatal && hls === stream) fallback();
            });
            hls.loadSource(url);
            hls.attachMedia(v);
          } else return fallback();
        } catch (error) {
          return fallback();
        }
      } else {
        v.src = url;
        v.load();
      }
      if (wantsPlay && index === next) start();
    }

    v.addEventListener('loadedmetadata', seek);
    v.addEventListener('canplay', seek);
    v.addEventListener('error', fallback);
    v.addEventListener('play', () => {
      wantsPlay = true;
      message.hidden = true;
      monitor();
    });
    v.addEventListener('playing', monitor);
    v.addEventListener('waiting', monitor);
    v.addEventListener('pause', () => {
      if (!v.paused || v.error) return;
      clearTimeout(timeout);
      wantsPlay = false;
    });
    document.addEventListener('visibilitychange', monitor);
    playback = {
      start,
      close() {
        closed = true;
        document.removeEventListener('visibilitychange', monitor);
        release();
        v.pause();
        v.removeAttribute('src');
        v.load();
      },
    };
    load(0);
  }

  const popover = get('#wlai-contact-detail');
  function closeContact(restore = false) {
    const previous = get('.w-contact[aria-expanded=true]');
    if (!previous) return;
    previous.setAttribute('aria-expanded', 'false');
    previous.setAttribute('aria-pressed', 'false');
    popover.hidden = true;
    if (restore) previous.focus({ preventScroll: true });
  }
  function toggleContact(btn, n) {
    const opening = popover.hidden || popover.dataset.pos !== String(n);
    closeContact();
    if (!opening) return;
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-pressed', 'true');
    popover.dataset.pos = n;
    popover.setAttribute('aria-label', btn.querySelector('strong').textContent);
    all('.w-code-body').forEach((item, i) => (item.hidden = n !== i));
    popover.hidden = false;
    popover.querySelector('.w-close').focus({ preventScroll: true });
    popover.scrollIntoView({ block: 'nearest' });
  }

  // Keep existing bookmarks and browser history usable without a server-side router.
  function route(playNow = false) {
    closeContact();
    stopSteps();
    closeVideo();
    player.textContent = '';
    const hash = location.hash.slice(1);
    const reel = /^film-([1-6])$/.exec(hash);
    const tab = titles.indexOf(hash);
    const subtopic = ['assets', 'storyboard', 'versions', 'changelog'].indexOf(hash) !== -1;
    const page = reel
      ? 'film'
      : subtopic
        ? 'workflow'
        : hash !== 'film' && Object.prototype.hasOwnProperty.call(pages, hash)
          ? hash
          : '';
    if (!page) section = Math.max(0, tab);
    if (reel) section = 2;
    const compact = Boolean(page) || section !== 0;
    get('.w-head').classList.toggle('w-compact', compact);
    get('.w-hero').hidden = compact;
    home.hidden = Boolean(page);
    details.hidden = !page;
    if (!page) {
      delete details.dataset.page;
      showColumn();
      window.scrollTo(0, 0);
      return;
    }
    column.textContent = '';
    document.title = pages[page] + ' · WLai';
    details.dataset.page = page;
    get('#page-title').textContent = pages[page];
    get('.w-back a:first-child span').textContent = reel ? '全部成片' : '返回官网';
    all('.w-back [data-do=return]').forEach((link) => (link.href = '#' + titles[section]));
    all('.page-section').forEach((p) => (p.hidden = p.id !== page));
    all('.more a').forEach((a) => (a.hidden = a.hash === '#' + page));
    player.hidden = ['film', 'editing', 'demo'].indexOf(page) === -1;
    if (page === 'film') {
      selected = Number(reel[1]) - 1;
      document.title = films[selected].title + ' · WLai';
      openFilm(playNow);
    } else if (page === 'demo') {
      chapter = complete;
      player.innerHTML = tutorial();
      openTutorial(playNow);
    } else if (page === 'editing') {
      step = 0;
      player.innerHTML = editing();
    }
    window.scrollTo(0, 0);
    get('#page-title').focus({ preventScroll: true });
    if (subtopic) {
      const part = document.getElementById(hash);
      if (hash === 'changelog') part.open = true;
      part.scrollIntoView();
    }
  }

  function navigate(hash) {
    if (location.hash !== '#' + hash) history.pushState(null, '', '#' + hash);
    route(true);
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!target.closest('.w-contact,.w-expand')) closeContact();
    const anchor = target.closest('a[href^="#"]');
    if (anchor) {
      if (event.button || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
      event.preventDefault();
      navigate(anchor.hash.slice(1));
      return;
    }
    const btn = target.closest('button[data-do]');
    if (!btn) return;
    const [action, index] = btn.dataset.do.split(':'),
      n = Number(index);
    switch (action) {
      case 'code':
        toggleContact(btn, n);
        return;
      case 'close-code':
        closeContact(true);
        return;
      case 'tab':
        if (n !== section) {
          navigate(titles[n]);
        }
        return;
      case 'shop':
        if (shopStep === n) return;
        shopStep = n;
        showColumn();
        get('.w-shop-tabs').scrollIntoView({ block: 'nearest' });
        get('.w-shop-visual').scrollIntoView({ block: 'nearest' });
        break;
      case 'version':
        closeVideo();
        chapter = n ? brief : complete;
        player.innerHTML = tutorial();
        openTutorial(true);
        break;
      case 'seek':
        markChapter(n);
        playback.start(chapter[n][0]);
        return;
      case 'step':
        stopSteps();
        step = n;
        player.innerHTML = editing();
        break;
      case 'auto':
        autoplay();
        break;
      case 'exit-fullscreen':
        document.body.classList.remove('w-theater');
        get('.w-now [data-do=fullscreen]').focus({ preventScroll: true });
        return;
      case 'fullscreen': {
        const v = get('.w-watch video');
        const expand = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen;
        const fallback = () => {
          if (player.contains(v)) {
            document.body.classList.add('w-theater');
            get('.w-exit').focus({ preventScroll: true });
          }
        };
        if (!expand) fallback();
        else {
          try {
            Promise.resolve(expand.call(v)).catch(fallback);
          } catch (error) {
            fallback();
          }
        }
        return;
      }
      case 'retry':
      case 'play-video':
        playback.start();
        return;
      case 'next':
      case 'reel': {
        const j = action === 'next' ? (selected + 1) % films.length : n;
        if (get('.w-watch')) history.replaceState(null, '', '#film-' + (j + 1));
        navigate('film-' + (j + 1));
        return;
      }
      default:
        return;
    }
    if (!event.detail) {
      const current = get('[data-do="' + btn.dataset.do + '"]');
      if (current) current.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (document.body.classList.contains('w-theater')) document.body.classList.remove('w-theater');
    else if (!popover.hidden) closeContact(true);
    else if (!details.hidden && !document.fullscreenElement) navigate(titles[section]);
  });
  window.addEventListener('hashchange', () => route());
  var shareCopy = document.getElementById('share-copy');
  var shareNative = document.getElementById('share-native');
  var shareUrl = document.getElementById('share-url');
  var shareStatus = document.getElementById('share-status');
  if (shareUrl && shareStatus && shareCopy) {
    shareCopy.hidden = false;
    shareCopy.addEventListener('click', function () {
      function selectUrl() {
        shareUrl.focus();
        shareUrl.select();
        shareStatus.textContent = '已选中官网地址，请手动复制。';
      }
      try {
        navigator.clipboard.writeText(shareUrl.value).then(() => {
          shareStatus.textContent = '官网地址已复制。';
        }, selectUrl);
      } catch (error) {
        selectUrl();
      }
    });
  }
  if (shareUrl && shareStatus && shareNative && navigator.share) {
    shareNative.hidden = false;
    shareNative.addEventListener('click', function () {
      shareStatus.textContent = '';
      navigator.share({ title: document.title, url: shareUrl.value }).catch(function (error) {
        if (error.name !== 'AbortError')
          shareStatus.textContent = '系统分享不可用，请复制官网地址或下载二维码卡片。';
      });
    });
  }

  route();
  get('#video-links').hidden = true;
})();
