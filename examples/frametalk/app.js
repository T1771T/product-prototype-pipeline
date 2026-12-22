/* FrameTalk — AIGC video studio prototype
   Vanilla JS. No dependencies. All product data is fictional. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Icons                                                               */
  /* ------------------------------------------------------------------ */

  const ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sparkles: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    arrowLeft: '<path d="m14 6-6 6 6 6"/>',
    arrowRight: '<path d="m10 6 6 6-6 6"/>',
    arrowUp: '<path d="m6 14 6-6 6 6"/>',
    arrowDown: '<path d="m6 10 6 6 6-6"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    alert: '<path d="M12 3.5 21 20H3z"/><path d="M12 9v5"/><path d="M12 17.5h.01"/>',
    loader: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/>',
    edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13 6 4 4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-3"/><path d="M4 5v4h4"/><path d="M4 13a8 8 0 0 0 14.5 3"/><path d="M20 19v-4h-4"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
    download: '<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V8a4 4 0 0 1 8 0v2"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    captions: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 12h4M13 12h4M7 15h2M11 15h6"/>',
    music: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 4.2 1.8c-.8.6-1.2 1.1-1.2 2.2"/><path d="M12 17h.01"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15.5 15.5 4 4"/>',
    wand: '<path d="m4 20 10-10"/><path d="m13 5 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><path d="m18 12 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
    shield: '<path d="M12 3 5 6v5c0 4 3 7.5 7 9 4-1.5 7-5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/>',
    star: '<path d="m12 3 2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 19.6l1-6L3.3 9.4l6-.9z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.5"/>',
    image2: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/>'
  };

  const LOGO_MARK = '<svg viewBox="0 0 34 34" aria-hidden="true" focusable="false"><rect x="1" y="1" width="32" height="32" rx="10" fill="#C8FF4D"/><path d="M13 10.2v13.6L24 17z" fill="#0A0C0F"/></svg>';

  function icon(name, size = 18, extraClass = '') {
    const body = ICONS[name] || '';
    return `<svg class="icon ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  }

  /* ------------------------------------------------------------------ */
  /* Product constants                                                   */
  /* ------------------------------------------------------------------ */

  const PLATFORMS = {
    douyin: { label: '抖音', ratio: '9:16', hint: '竖屏 · 快节奏' },
    xiaohongshu: { label: '小红书', ratio: '9:16', hint: '竖屏 · 生活方式' },
    shipinhao: { label: '视频号', ratio: '9:16', hint: '竖屏 · 社交传播' },
    bilibili: { label: 'B 站', ratio: '16:9', hint: '横屏 · 中长内容' }
  };

  const STYLES = {
    cinematic: { label: '电影感', desc: '低饱和、浅景深、慢推镜，适合品牌故事和质感新品。', visual: 's-cinematic' },
    clean: { label: '清新产品', desc: '明亮、干净、留白多，适合美妆、食品和生活方式。', visual: 's-clean' },
    energetic: { label: '活力种草', desc: '高对比、快切、贴纸感，适合抖音/小红书种草。', visual: 's-energetic' }
  };

  const VOICES = [
    { id: 'zh-female-natural', label: '中文 · 女声 · 自然' },
    { id: 'zh-male-calm', label: '中文 · 男声 · 沉稳' },
    { id: 'zh-female-lively', label: '中文 · 女声 · 活泼' },
    { id: 'en-female-clear', label: 'English · Female · Clear' }
  ];

  const MUSIC = [
    { id: 'auto', label: '自动匹配' },
    { id: 'upbeat', label: '轻快电子' },
    { id: 'calm', label: '舒缓钢琴' },
    { id: 'none', label: '无音乐' }
  ];

  const TONES = [
    { id: 'light', label: '轻松自然' },
    { id: 'professional', label: '专业可信' },
    { id: 'premium', label: '高级克制' },
    { id: 'lively', label: '活泼种草' }
  ];

  const SUGGESTIONS = [
    '夏日气泡水上新，突出 0 糖和清爽口感',
    '618 预售开箱，强调限时权益和赠品',
    '品牌故事：从一间 10 ㎡ 的工作室开始'
  ];

  const SODA_SCENES = [
    { title: '开场钩子', prompt: '冰镇气泡水罐从水珠中升起，特写水珠滑落，清爽的夏日光线，浅景深。', caption: '0 糖 · 0 卡 · 一口清爽', visual: 'v-aqua' },
    { title: '产品卖点', prompt: '切开的柠檬与气泡在水中上升，产品居中，干净背景，字幕打出 0 糖 0 卡。', caption: '夏日气泡水，新包装上市', visual: 'v-ice' },
    { title: '行动号召', prompt: '多口味产品并排陈列，手持气泡水和自然光的下午茶场景，画面下方出现购买引导。', caption: '现在下单，解锁夏日限定口味', visual: 'v-citrus' }
  ];

  const BOX_SCENES = [
    { title: '开箱钩子', prompt: '快递箱在桌面打开，第一眼看到限定礼盒，镜头快速推进。', caption: '618 预售，开箱先看这一箱', visual: 'v-coral' },
    { title: '产品细节', prompt: '手部特写展示礼盒内的产品和赠品，桌面整洁，色彩明快。', caption: '限定礼盒，赠品也到位', visual: 'v-amber' },
    { title: '使用场景', prompt: '博主在自然光下使用产品，屏幕出现限时权益字幕。', caption: '现在下订，锁定预售权益', visual: 'v-violet' },
    { title: '行动号召', prompt: '产品与赠品并排，画面下方出现 618 预售引导。', caption: '618 预售，现在开始', visual: 'v-citrus' }
  ];

  const STUDIO_SCENES = [
    { title: '起点', prompt: '清晨的工作室，一台旧缝纫机和摊开的草图，暖色侧光，缓慢推镜。', caption: '一切都从一间 10 ㎡ 的工作室开始', visual: 'v-amber' },
    { title: '第一件作品', prompt: '手部特写，第一件包袋在缝纫机下成形，针脚清晰。', caption: '第一件作品，做了很久', visual: 'v-coral' },
    { title: '失败与调整', prompt: '桌面上散落的草稿和拆掉的样包，镜头停在修改痕迹上。', caption: '推翻，重来，再改一版', visual: 'v-mono' },
    { title: '手艺', prompt: '匠人检查包袋边缘和五金细节，浅景深，自然光。', caption: '细节，是时间留下的', visual: 'v-mint' },
    { title: '客户', prompt: '客户背着包走出工作室，回头微笑，街道日常感。', caption: '被日常使用，才算完成', visual: 'v-violet' },
    { title: '邀请', prompt: '品牌 logo 与产品并排，画面留白，出现一句邀请。', caption: '下一件，想和你一起做', visual: 'v-ice' }
  ];

  const BAG_SCENES = [
    { title: '晨间出门', prompt: '三款通勤包并排放在玄关，晨光，镜头横移。', caption: '三款包，三种通勤', visual: 'v-mint' },
    { title: '通勤路上', prompt: '不同穿搭的女性背上对应包袋走进地铁和办公室。', caption: '从地铁到会议室，都合适', visual: 'v-ice' },
    { title: '细节与容量', prompt: '包袋细节特写，肩带、内袋和电脑夹层，干净背景。', caption: '能装，也不笨重', visual: 'v-citrus' }
  ];

  const GENERIC_SCENES = [
    { title: '开场钩子', prompt: '用一个有冲击力的画面抓住注意力，主体清晰，光线有方向。', caption: '先让人停下来', visual: 'v-violet' },
    { title: '核心卖点', prompt: '把最重要的产品卖点视觉化，主体居中，背景干净，字幕克制。', caption: '一句话说清价值', visual: 'v-aqua' },
    { title: '行动号召', prompt: '展示使用场景和下一步行动，画面留出文字空间。', caption: '下一步，交给观众', visual: 'v-citrus' }
  ];

  const EXTRA_SCENES = [
    { title: '使用场景', prompt: '真实用户在日常场景中使用产品，自然光，生活化构图。', caption: '把好用，放进日常。', visual: 'v-mint' },
    { title: '细节特写', prompt: '产品材质与细节特写，浅景深，突出质感。', caption: '细节，经得起近看。', visual: 'v-amber' },
    { title: '信任背书', prompt: '用户真实反馈与产品并置，简洁排版，可信赖。', caption: '已经被很多人选择。', visual: 'v-violet' }
  ];

  const PROMPT_VARIATIONS = [
    '，镜头稍微推近，光线更柔和',
    '，换成更明快的配色和更有动感的构图',
    '，增加环境细节和自然光',
    '，用更近的特写强调材质和质感'
  ];

  const SAMPLE_DEFS = [
    { id: 'p1', title: '夏日气泡水上新', topic: '夏日气泡水上新，突出 0 糖和清爽口感', platform: 'douyin', duration: 15, style: 'cinematic', tone: 'light', status: 'completed', progress: 100, cover: 'cover-soda', order: 4, updatedLabel: '2 天前', version: 1 },
    { id: 'p2', title: '618 预售开箱', topic: '618 预售开箱，强调限时权益和赠品', platform: 'xiaohongshu', duration: 30, style: 'energetic', tone: 'lively', status: 'draft', progress: 0, cover: 'cover-box', order: 3, updatedLabel: '昨天', version: 1 },
    { id: 'p3', title: '品牌故事：从一间工作室开始', topic: '品牌故事：从一间 10 ㎡ 的工作室开始，讲坚持和细节', platform: 'shipinhao', duration: 60, style: 'clean', tone: 'premium', status: 'failed', progress: 20, cover: 'cover-studio', order: 2, updatedLabel: '3 天前', version: 1, error: '镜头 2 生成超时，视频服务没有返回结果。' },
    { id: 'p4', title: '春日通勤包合集', topic: '春日通勤包合集，三款包对应三种通勤场景', platform: 'douyin', duration: 15, style: 'clean', tone: 'light', status: 'draft', progress: 0, cover: 'cover-bag', order: 1, updatedLabel: '4 天前', version: 1 }
  ];

  let state;
  let idCounter = 0;

  /* ------------------------------------------------------------------ */
  /* Utilities                                                           */
  /* ------------------------------------------------------------------ */

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function formatNumber(value) {
    return new Intl.NumberFormat('zh-CN').format(Number(value) || 0);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }

  function makeId(prefix) {
    idCounter += 1;
    return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
  }

  function versionLetter(version) {
    const n = Math.max(1, Number(version) || 1);
    return n <= 26 ? String.fromCharCode(64 + n) : `v${n}`;
  }

  function platformInfo(platform) {
    return PLATFORMS[platform] || PLATFORMS.douyin;
  }

  function styleInfo(style) {
    return STYLES[style] || STYLES.clean;
  }

  function voiceLabel(id) {
    const v = VOICES.find(x => x.id === id);
    return v ? v.label : '未设置';
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 6) return '夜深了';
    if (h < 12) return '上午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }

  function shortTitle(text) {
    const value = String(text || '').trim();
    if (!value) return '未命名视频';
    return value.split(/[，,。.!！?？；;]/)[0].slice(0, 32);
  }

  function expectedSceneCount(duration) {
    if (Number(duration) >= 60) return 6;
    if (Number(duration) >= 30) return 4;
    return 3;
  }

  function creditsForSeconds(seconds) {
    return 60 + Math.round(Number(seconds || 0) * 4);
  }

  function projectDuration(project) {
    if (!project) return 0;
    if (!project.scenes.length) return Number(project.duration) || 0;
    return project.scenes.reduce((sum, scene) => sum + Number(scene.duration || 0), 0);
  }

  function availableCredits() {
    return state.demo.noCredits ? 80 : state.credits;
  }

  function prefersReduced() {
    return Boolean(state.demo.reduceMotion) || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function announce(message) {
    const el = document.getElementById('live-region');
    if (!el) return;
    el.textContent = '';
    window.setTimeout(() => { el.textContent = message; }, 40);
  }

  function later(fn, ms) {
    const id = window.setTimeout(() => {
      state.timers.delete(id);
      fn();
    }, ms);
    state.timers.add(id);
    return id;
  }

  /* ------------------------------------------------------------------ */
  /* Data                                                                */
  /* ------------------------------------------------------------------ */

  function makeStarterProject(overrides) {
    const platform = overrides && overrides.platform ? overrides.platform : 'douyin';
    const project = {
      id: makeId('p'),
      sample: false,
      title: '未命名视频',
      topic: '',
      platform,
      ratio: platformInfo(platform).ratio,
      duration: 15,
      tone: 'light',
      mode: 'ai',
      script: '',
      style: 'clean',
      voiceOn: true,
      voice: 'zh-female-natural',
      captions: true,
      music: 'auto',
      scenes: [],
      status: 'draft',
      progress: 0,
      error: null,
      cover: 'cover-default',
      version: 1,
      order: Date.now(),
      updatedLabel: '刚刚'
    };
    if (overrides) Object.assign(project, overrides);
    if (!project.ratio) project.ratio = platformInfo(project.platform).ratio;
    return project;
  }

  function createScenes(project) {
    const count = expectedSceneCount(project.duration);
    const topic = (project.topic || '').toLowerCase();
    let base = null;
    if (project.mode === 'script' && String(project.script || '').trim()) {
      const lines = String(project.script).split(/\n+/).map(line => line.trim()).filter(Boolean);
      if (lines.length) {
        const visuals = ['v-aqua', 'v-ice', 'v-citrus', 'v-coral', 'v-violet', 'v-amber'];
        base = lines.map((line, index) => ({
          title: `脚本镜头 ${index + 1}`,
          prompt: line,
          caption: line.length > 28 ? `${line.slice(0, 28)}…` : line,
          visual: visuals[index % visuals.length]
        }));
      }
    }
    if (!base) {
      base = GENERIC_SCENES;
      if (topic.includes('气泡水')) base = SODA_SCENES;
      else if (topic.includes('618') || topic.includes('开箱')) base = BOX_SCENES;
      else if (topic.includes('品牌故事') || topic.includes('工作室')) base = STUDIO_SCENES;
      else if (topic.includes('通勤包')) base = BAG_SCENES;
    }

    let list;
    if (base.length > count) {
      list = base.slice(0, count - 1);
      list.push(base[base.length - 1]);
    } else {
      list = base.slice();
    }
    let extraIndex = 0;
    while (list.length < count) {
      list.splice(Math.max(0, list.length - 1), 0, EXTRA_SCENES[extraIndex % EXTRA_SCENES.length]);
      extraIndex += 1;
    }

    return list.slice(0, count).map(scene => ({
      id: makeId('s'),
      title: scene.title,
      prompt: scene.prompt,
      basePrompt: scene.prompt,
      caption: scene.caption,
      duration: Number(project.duration) / count,
      status: 'ready',
      visual: scene.visual,
      version: 0
    }));
  }

  function createSampleProjects() {
    return SAMPLE_DEFS.map(def => {
      const project = makeStarterProject(Object.assign({ sample: true }, def));
      project.scenes = createScenes(project);
      if (def.status === 'completed') {
        project.scenes.forEach(scene => { scene.status = 'done'; });
      } else if (def.status === 'failed') {
        project.scenes.forEach((scene, index) => {
          scene.status = index === 0 ? 'done' : index === 1 ? 'error' : 'queued';
        });
      } else {
        project.scenes.forEach(scene => { scene.status = 'ready'; });
      }
      return project;
    });
  }

  function createInitialState() {
    return {
      view: 'dashboard',
      step: 1,
      currentId: null,
      projects: createSampleProjects(),
      credits: 2400,
      usedThisWeek: 3,
      editingSceneId: null,
      sceneLoading: false,
      sceneError: null,
      sceneToken: 0,
      focusTarget: null,
      projectQuery: '',
      projectFilter: 'all',
      generation: null,
      player: { playing: false, time: 0, timer: null, captions: true, projectId: null },
      modal: { type: null, handlers: {} },
      demo: {
        failGeneration: false,
        storyboardError: false,
        noCredits: false,
        offline: false,
        emptyProjects: false,
        reduceMotion: false
      },
      formErrors: {},
      saveStatus: 'saved',
      saveTimer: null,
      exportTimer: null,
      timers: new Set()
    };
  }

  function getProject(id) {
    return state.projects.find(p => p.id === id) || null;
  }

  function currentProject() {
    return state.currentId ? getProject(state.currentId) : null;
  }

  function visibleProjects() {
    return state.projects.filter(p => !(p.sample && state.demo.emptyProjects));
  }

  function filteredProjects() {
    let list = visibleProjects();
    if (state.projectFilter !== 'all') {
      list = list.filter(p => p.status === state.projectFilter);
    }
    const q = (state.projectQuery || '').trim().toLowerCase();
    if (q) {
      list = list.filter(p => `${p.title} ${p.topic}`.toLowerCase().includes(q));
    }
    return list.sort((a, b) => (b.order || 0) - (a.order || 0));
  }

  /* ------------------------------------------------------------------ */
  /* Shell                                                               */
  /* ------------------------------------------------------------------ */

  function brandHtml() {
    return `<span class="brand-mark">${LOGO_MARK}</span><span class="brand-copy"><span class="brand-name">FrameTalk</span><span class="brand-sub">AI VIDEO STUDIO</span></span>`;
  }

  function sidebarHtml() {
    return `
      <button type="button" class="brand" data-nav="dashboard" aria-label="FrameTalk 工作台">${brandHtml()}</button>
      <nav class="nav" aria-label="主导航">
        <button type="button" class="nav-btn" data-nav="dashboard">${icon('home')} 工作台</button>
        <button type="button" class="nav-btn" data-nav="projects">${icon('folder')} 项目</button>
      </nav>
      <button type="button" class="btn primary new-video-side" data-action="new-video">${icon('plus')} 新建视频</button>
      <div class="sidebar-spacer"></div>
      <button type="button" class="active-job" id="active-job" data-action="open-active-job" hidden>
        ${icon('loader', 18, 'spin')}
        <span><strong id="active-job-title">正在生成</strong><span id="active-job-sub">查看进度</span></span>
      </button>
      <div class="credits-card">
        <span class="credits-label">剩余点数</span>
        <strong class="credits-value" id="credits-count">2,400</strong>
        <span class="credits-note" id="credits-note">约可生成 20 条 15 秒视频</span>
      </div>
      <div class="sidebar-links">
        <button type="button" class="nav-btn" data-action="open-demo">${icon('sliders')} 演示控制</button>
        <button type="button" class="nav-btn" data-action="open-help">${icon('help')} 帮助</button>
      </div>
      <div class="user">
        <span class="avatar" aria-hidden="true">满</span>
        <span class="user-copy"><span class="user-name">林小满</span><span class="user-role">内容运营</span></span>
      </div>
    `;
  }

  function shellHtml() {
    return `
      <div class="app-shell">
        <aside class="sidebar" aria-label="侧边栏">${sidebarHtml()}</aside>
        <header class="mobile-top">
          <button type="button" class="brand" data-nav="dashboard" aria-label="FrameTalk 工作台">${brandHtml()}</button>
          <div class="mobile-top-actions">
            <button type="button" class="icon-btn" data-action="open-demo" aria-label="演示控制">${icon('sliders')}</button>
            <button type="button" class="icon-btn" data-action="open-help" aria-label="帮助">${icon('help')}</button>
          </div>
        </header>
        <main id="main"><div id="view"></div></main>
        <nav class="mobile-nav" aria-label="移动主导航">
          <button type="button" class="mobile-nav-btn" data-nav="dashboard">${icon('home', 18)}<span>工作台</span></button>
          <button type="button" class="mobile-new" data-action="new-video">${icon('plus', 20)}<span>新建</span></button>
          <button type="button" class="mobile-nav-btn" data-nav="projects">${icon('folder', 18)}<span>项目</span></button>
        </nav>
      </div>
      <div id="toast-region" class="toast-region" role="status" aria-live="polite" aria-atomic="false"></div>
      <div id="live-region" class="sr-only" aria-live="polite" aria-atomic="true"></div>
      <dialog id="modal" aria-labelledby="modal-title"></dialog>
    `;
  }

  /* ------------------------------------------------------------------ */
  /* Render                                                              */
  /* ------------------------------------------------------------------ */

  function getFocusKey(el) {
    const target = el || document.activeElement;
    if (!target || !target.dataset) return null;
    if (target.dataset.focusKey) return `fk:${target.dataset.focusKey}`;
    if (target.id) return `id:${target.id}`;
    return null;
  }

  function focusByKey(key) {
    if (!key) return;
    let el = null;
    if (key.startsWith('id:')) {
      el = document.getElementById(key.slice(3));
    } else if (key.startsWith('fk:')) {
      const wanted = key.slice(3);
      el = Array.from(document.querySelectorAll('[data-focus-key]')).find(node => node.dataset.focusKey === wanted) || null;
    }
    if (el && typeof el.focus === 'function') {
      try { el.focus({ preventScroll: false }); } catch (e) { el.focus(); }
    }
  }

  function render(options) {
    const opts = options || {};
    const previousFocus = opts.preserveFocus ? getFocusKey() : null;
    const view = document.getElementById('view');
    if (!view) return;
    view.innerHTML = viewHtml();
    updateChrome();
    if (opts.scroll) scrollTop();
    if (state.focusTarget) {
      focusByKey(`id:${state.focusTarget}`);
    } else if (previousFocus) {
      focusByKey(previousFocus);
    }
    state.focusTarget = null;
  }

  function scrollTop() {
    try {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }

  function updateChrome() {
    const activeNav = state.view === 'dashboard' ? 'dashboard' : 'projects';
    document.querySelectorAll('[data-nav]').forEach(btn => {
      if (btn.dataset.nav === activeNav) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const credits = availableCredits();
    const creditsEl = document.getElementById('credits-count');
    if (creditsEl) creditsEl.textContent = formatNumber(credits);
    const creditsNote = document.getElementById('credits-note');
    if (creditsNote) {
      const count = Math.floor(credits / creditsForSeconds(15));
      creditsNote.textContent = count > 0 ? `约可生成 ${count} 条 15 秒视频` : '点数不足，查看套餐';
    }

    const job = state.generation && state.generation.status === 'running' ? state.generation : null;
    const jobButton = document.getElementById('active-job');
    if (jobButton) {
      if (job) {
        const project = getProject(job.projectId);
        const title = project ? project.title : '视频任务';
        const titleEl = document.getElementById('active-job-title');
        const subEl = document.getElementById('active-job-sub');
        if (titleEl) titleEl.textContent = title.length > 18 ? title.slice(0, 18) + '…' : title;
        if (subEl) subEl.textContent = `生成中 · ${project ? project.progress : 0}% · 查看进度`;
        jobButton.hidden = false;
      } else {
        jobButton.hidden = true;
      }
    }

    const saveStatus = document.getElementById('save-status');
    if (saveStatus) {
      saveStatus.className = `save-status ${state.saveStatus}`;
      saveStatus.innerHTML = state.saveStatus === 'saving'
        ? `${icon('loader', 13, 'spin')}<span>正在保存…</span>`
        : `${icon('check', 13)}<span>${state.demo.offline ? '已保存到本机' : '已保存'}</span>`;
    }
  }

  function viewHtml() {
    if (state.view === 'projects') return projectsHtml();
    if (state.view === 'wizard') return wizardHtml();
    if (state.view === 'generation') return generationHtml();
    if (state.view === 'review') return reviewHtml();
    return dashboardHtml();
  }

  function offlineBanner() {
    if (!state.demo.offline) return '';
    return `<div class="banner offline" role="status"><span>${icon('info')} 当前处于离线演示。草稿已保存在本机，恢复网络后可继续生成。</span><button type="button" class="btn secondary small" data-action="retry-network">模拟恢复网络</button></div>`;
  }

  /* ------------------------------------------------------------------ */
  /* Cards & small components                                            */
  /* ------------------------------------------------------------------ */

  function projectStatusLabel(project) {
    if (project.status === 'completed') return '已完成';
    if (project.status === 'generating') return `生成中${project.progress ? ' ' + project.progress + '%' : ''}`;
    if (project.status === 'failed') return '生成失败';
    return '草稿';
  }

  function projectStatusBadge(project) {
    if (project.status === 'completed') return `<span class="badge success">${icon('check')} 已完成</span>`;
    if (project.status === 'generating') return `<span class="badge info">${icon('loader', 12, 'spin')} 生成中${project.progress ? ' · ' + project.progress + '%' : ''}</span>`;
    if (project.status === 'failed') return `<span class="badge danger">${icon('alert')} 生成失败</span>`;
    return `<span class="badge neutral">${icon('edit')} 草稿</span>`;
  }

  function projectCardHtml(project) {
    const platform = platformInfo(project.platform);
    const style = styleInfo(project.style);
    const status = projectStatusBadge(project);
    const progress = project.status === 'generating'
      ? `<span class="card-progress"><span class="bar" aria-hidden="true"><span style="width:${project.progress}%"></span></span><span>${project.progress}%</span></span>`
      : '';
    return `<button type="button" class="project-card" data-project-id="${escapeHtml(project.id)}" aria-label="打开项目：${escapeHtml(project.title || '未命名视频')}，${escapeHtml(projectStatusLabel(project))}">
      <span class="project-cover ${escapeHtml(project.cover)}">
        <span class="cover-badge">${escapeHtml(platform.ratio)}</span>
        <span class="cover-play" aria-hidden="true">${icon('play', 17)}</span>
        <span class="cover-time">${formatTime(projectDuration(project))}</span>
      </span>
      <span class="project-body">
        <span class="project-title">${escapeHtml(project.title || '未命名视频')}</span>
        <span class="project-meta"><span>${icon('film', 13)} ${escapeHtml(platform.label)}</span><span>${escapeHtml(style.label)}</span><span>${escapeHtml(project.updatedLabel || '')}</span></span>
        <span class="project-status-row">${status}</span>
        ${progress}
      </span>
    </button>`;
  }

  function emptyProjectsHtml() {
    return `<div class="empty-state">
      <div class="empty-art" aria-hidden="true">${icon('film', 30)}</div>
      <h2>还没有视频项目</h2>
      <p>从一句话开始，或者粘贴一份脚本。我们会帮你拆成分镜，再生成视频。</p>
      <button type="button" class="btn primary" data-action="new-video">${icon('plus')} 新建第一个视频</button>
    </div>`;
  }

  function filterEmptyHtml() {
    return `<div class="empty-state small">
      <div class="empty-art" aria-hidden="true">${icon('search', 28)}</div>
      <h2>没有找到匹配的项目</h2>
      <p>换个关键词，或者清除筛选条件。</p>
      <button type="button" class="btn secondary" data-action="clear-filters">清除筛选</button>
    </div>`;
  }

  function filterLabel(filter) {
    return { all: '全部', draft: '草稿', generating: '生成中', completed: '已完成', failed: '失败' }[filter] || filter;
  }

  function greetingTitle() {
    return `${greeting()}，小满`;
  }

  /* ------------------------------------------------------------------ */
  /* Dashboard                                                           */
  /* ------------------------------------------------------------------ */

  function dashboardHtml() {
    const projects = visibleProjects().sort((a, b) => (b.order || 0) - (a.order || 0));
    const recent = projects.slice(0, 3);
    const credits = availableCredits();
    const canMake = Math.floor(credits / creditsForSeconds(15));
    const hasProjects = projects.length > 0;
    const generatedThisWeek = hasProjects ? state.usedThisWeek : 0;
    const publishedThisMonth = hasProjects ? 12 : 0;
    const recentHtml = recent.length
      ? `<div class="project-grid">${recent.map(projectCardHtml).join('')}</div>`
      : emptyProjectsHtml();
    return `<div class="view dashboard-view">
      ${offlineBanner()}
      <header class="page-header">
        <div class="page-title-group">
          <p class="eyebrow">内容工作台</p>
          <h1 id="view-title" class="page-title" tabindex="-1">${greetingTitle()}</h1>
          <p class="page-sub">今天想把什么想法变成视频？</p>
        </div>
        <button type="button" class="btn primary" data-action="new-video">${icon('plus')} 新建视频</button>
      </header>
      <section class="stat-row" aria-label="账户概览">
        <div class="stat-card">
          <span class="stat-label">本周生成</span>
          <div class="stat-value">${generatedThisWeek} <small>/ 10 条</small></div>
          <div class="mini-progress" aria-hidden="true"><span style="width:${Math.min(100, generatedThisWeek * 10)}%"></span></div>
          <span class="stat-meta">本周额度还剩 ${Math.max(0, 10 - generatedThisWeek)} 条</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">剩余点数</span>
          <div class="stat-value">${formatNumber(credits)}</div>
          <span class="stat-meta">${canMake > 0 ? `约可生成 ${canMake} 条 15 秒视频` : '点数不足，查看套餐'}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">本月已发布</span>
          <div class="stat-value">${publishedThisMonth} <small>条</small></div>
          <span class="stat-meta">${hasProjects ? '比上月多 4 条' : '还没有发布记录'}</span>
        </div>
      </section>
      <section class="section" aria-labelledby="recent-heading">
        <div class="section-head">
          <h2 id="recent-heading">最近项目</h2>
          <button type="button" class="link-btn" data-nav="projects">查看全部 ${icon('arrowRight')}</button>
        </div>
        ${recentHtml}
      </section>
      <section class="section">
        <div class="tip-card">${icon('sparkles')} <div><strong>小提示：</strong>先确认分镜，再开始生成，能少返工。每个镜头都可以单独重试。</div></div>
      </section>
    </div>`;
  }

  /* ------------------------------------------------------------------ */
  /* Projects                                                            */
  /* ------------------------------------------------------------------ */

  function projectsHtml() {
    const all = visibleProjects();
    const list = filteredProjects();
    const wrap = list.length
      ? `<div class="project-grid projects-grid" id="project-grid">${list.map(projectCardHtml).join('')}</div>`
      : (all.length ? filterEmptyHtml() : emptyProjectsHtml());
    return `<div class="view projects-view">
      ${offlineBanner()}
      <header class="page-header">
        <div>
          <p class="eyebrow">项目</p>
          <h1 id="view-title" class="page-title" tabindex="-1">所有项目</h1>
          <p class="page-sub">继续草稿、查看生成进度，或者打开成片。</p>
        </div>
        <button type="button" class="btn primary" data-action="new-video">${icon('plus')} 新建视频</button>
      </header>
      <div class="projects-toolbar">
        <label class="search-box">${icon('search')}<span class="sr-only">搜索项目</span><input id="project-search" type="search" placeholder="搜索标题或主题" value="${escapeHtml(state.projectQuery)}" data-focus-key="project-search" autocomplete="off"></label>
        <div class="filter-chips" role="group" aria-label="按状态筛选">
          ${['all', 'draft', 'generating', 'completed', 'failed'].map(filter => `<button type="button" class="chip-btn" data-filter="${filter}" aria-pressed="${state.projectFilter === filter}">${filterLabel(filter)}</button>`).join('')}
        </div>
      </div>
      <p class="projects-count" id="project-count">${list.length} 个项目</p>
      <div id="project-grid-wrap">${wrap}</div>
    </div>`;
  }

  function renderProjectGrid() {
    const all = visibleProjects();
    const list = filteredProjects();
    const wrap = document.getElementById('project-grid-wrap');
    if (!wrap) return;
    wrap.innerHTML = list.length
      ? `<div class="project-grid projects-grid" id="project-grid">${list.map(projectCardHtml).join('')}</div>`
      : (all.length ? filterEmptyHtml() : emptyProjectsHtml());
    const count = document.getElementById('project-count');
    if (count) count.textContent = `${list.length} 个项目`;
    document.querySelectorAll('.filter-chips [data-filter]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === state.projectFilter));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Wizard                                                              */
  /* ------------------------------------------------------------------ */

  function saveStatusHtml() {
    const saving = state.saveStatus === 'saving';
    return `<span class="save-status ${saving ? 'saving' : ''}" id="save-status">${saving
      ? `${icon('loader', 13, 'spin')}<span>正在保存…</span>`
      : `${icon('check', 13)}<span>${state.demo.offline ? '已保存到本机' : '已保存'}</span>`}</span>`;
  }

  function stepIndicator(current) {
    const labels = ['内容', '视觉', '分镜', '生成', '审片'];
    return `<ol class="steps" aria-label="创建进度">${labels.map((label, index) => {
      const n = index + 1;
      const cls = n === current ? 'step current' : n < current ? 'step done' : 'step';
      const dot = n < current ? icon('check') : String(n);
      return `<li class="${cls}"${n === current ? ' aria-current="step"' : ''}><span class="step-dot" aria-hidden="true">${dot}</span><span class="step-label">${label}</span></li>`;
    }).join('')}</ol>`;
  }

  function wizardHtml() {
    const project = currentProject();
    if (!project) return dashboardHtml();
    const titles = { 1: '你想做什么视频？', 2: '选择视觉与声音', 3: '确认分镜' };
    const step = state.step;
    const body = step === 1 ? wizardStep1(project) : step === 2 ? wizardStep2(project) : wizardStep3(project);
    return `<div class="view wizard-view">
      ${offlineBanner()}
      <div class="wizard-head">
        <button type="button" class="back-btn" data-action="go-dashboard">${icon('arrowLeft')} 工作台</button>
        <div class="wizard-title">
          <p class="eyebrow">新建视频</p>
          <h1 id="view-title" tabindex="-1">${titles[step]}</h1>
          ${step > 1 ? `<p class="wizard-topic">${escapeHtml(project.topic || project.title || '未命名视频')}</p>` : ''}
        </div>
        <div class="wizard-save">${saveStatusHtml()}</div>
      </div>
      ${stepIndicator(step)}
      ${body}
    </div>`;
  }

  function platformIcon(platform) {
    return { douyin: 'film', xiaohongshu: 'image', shipinhao: 'sparkles', bilibili: 'eye' }[platform] || 'film';
  }

  function wizardStep1(project) {
    const errors = state.formErrors || {};
    const errorKeys = Object.keys(errors);
    const summary = errorKeys.length
      ? `<div class="error-summary" id="error-summary" role="alert" tabindex="-1"><h2 id="error-summary-title">还有 ${errorKeys.length} 项需要处理</h2><ul>${errorKeys.map(key => `<li><a href="#${key}">${escapeHtml(errors[key])}</a></li>`).join('')}</ul></div>`
      : '';
    return `<div class="wizard-card narrow">
      ${summary}
      <p class="lede">先用一两句话告诉我们你想做什么。我们会把它拆成可编辑的分镜。</p>
      <div class="field">
        <div class="field-label-row"><label for="topic">视频主题 <span class="${project.mode === 'ai' ? 'req' : 'optional'}">${project.mode === 'ai' ? '必填' : '可选'}</span></label><span class="char-count" id="topic-count">${(project.topic || '').length}/240</span></div>
        <textarea id="topic" data-field="topic" data-focus-key="topic" rows="3" maxlength="240" ${project.mode === 'ai' ? 'aria-required="true"' : ''} placeholder="例如：夏日气泡水上新，突出 0 糖和清爽口感" ${errors.topic ? 'aria-invalid="true" aria-describedby="topic-help topic-error"' : 'aria-describedby="topic-help"'}>${escapeHtml(project.topic || '')}</textarea>
        <div class="field-help" id="topic-help">${project.mode === 'ai' ? '说清楚产品、卖点和想要的感觉；不需要写成完整脚本。' : '有脚本时可以留空；它会作为成片标题的参考。'}</div>
        ${errors.topic ? `<div class="field-error" id="topic-error">${icon('alert')} ${escapeHtml(errors.topic)}</div>` : ''}
        ${project.mode === 'ai' ? `<div class="chip-row" aria-label="主题建议">
          ${SUGGESTIONS.map(s => `<button type="button" class="chip-btn" data-suggestion="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
        </div>` : ''}
      </div>
      <div class="field">
        <span class="field-label" id="platform-label">目标平台</span>
        <div class="option-grid four" role="radiogroup" aria-labelledby="platform-label">
          ${Object.keys(PLATFORMS).map(key => {
            const p = PLATFORMS[key];
            return `<label class="option" for="platform-${key}"><input type="radio" id="platform-${key}" name="platform" value="${key}" data-field="platform" data-focus-key="platform-${key}" ${project.platform === key ? 'checked' : ''}><span class="option-icon">${icon(platformIcon(key))}</span><span class="option-copy"><strong>${p.label}</strong><span>${p.ratio} · ${p.hint}</span></span></label>`;
          }).join('')}
        </div>
      </div>
      <div class="field">
        <span class="field-label" id="duration-label">时长</span>
        <div class="segmented" role="radiogroup" aria-labelledby="duration-label">
          ${[15, 30, 60].map(d => `<label class="option" for="duration-${d}"><input type="radio" id="duration-${d}" name="duration" value="${d}" data-field="duration" data-focus-key="duration-${d}" ${Number(project.duration) === d ? 'checked' : ''}><span class="option-copy"><strong>${d} 秒</strong></span></label>`).join('')}
        </div>
      </div>
      <div class="field">
        <label for="tone">语气</label>
        <select id="tone" data-field="tone" data-focus-key="tone">${TONES.map(t => `<option value="${t.id}" ${project.tone === t.id ? 'selected' : ''}>${t.label}</option>`).join('')}</select>
      </div>
      <div class="field">
        <span class="field-label" id="mode-label">内容来源</span>
        <div class="segmented" role="radiogroup" aria-labelledby="mode-label">
          <label class="option" for="mode-ai"><input type="radio" id="mode-ai" name="mode" value="ai" data-field="mode" data-focus-key="mode-ai" ${project.mode === 'ai' ? 'checked' : ''}><span class="option-copy"><strong>AI 帮我写脚本</strong></span></label>
          <label class="option" for="mode-script"><input type="radio" id="mode-script" name="mode" value="script" data-field="mode" data-focus-key="mode-script" ${project.mode === 'script' ? 'checked' : ''}><span class="option-copy"><strong>我有脚本</strong></span></label>
        </div>
      </div>
      ${project.mode === 'script' ? `<div class="field">
        <label for="script">粘贴脚本 <span class="req">必填</span></label>
        <textarea id="script" data-field="script" data-focus-key="script" rows="6" aria-required="true" placeholder="每行一句；我们会按语义拆成镜头。" ${errors.script ? 'aria-invalid="true" aria-describedby="script-help script-error"' : 'aria-describedby="script-help"'}>${escapeHtml(project.script || '')}</textarea>
        <div class="field-help" id="script-help">不需要标时间码。我们会给出分镜，供你确认和修改。</div>
        ${errors.script ? `<div class="field-error" id="script-error">${icon('alert')} ${escapeHtml(errors.script)}</div>` : ''}
      </div>` : ''}
      <div class="wizard-footer">
        <div class="summary"><span>草稿会自动保存</span><span>下一步只生成分镜，不消耗点数</span></div>
        <div class="actions">
          <button type="button" class="btn secondary" data-action="go-dashboard">保存并退出</button>
          <button type="button" class="btn primary" data-action="step1-next">下一步：视觉与声音 ${icon('arrowRight')}</button>
        </div>
      </div>
    </div>`;
  }

  function wizardStep2(project) {
    const platform = platformInfo(project.platform);
    const cost = creditsForSeconds(project.duration);
    const hasScenes = project.scenes.length > 0;
    return `<div class="wizard-card narrow">
      <p class="lede">选定风格、声音和字幕。生成分镜不会消耗点数。</p>
      <div class="field">
        <span class="field-label" id="style-label">视觉风格</span>
        <div class="style-grid" role="radiogroup" aria-labelledby="style-label">
          ${Object.keys(STYLES).map(key => {
            const style = STYLES[key];
            return `<label class="style-card" for="style-${key}"><input type="radio" id="style-${key}" name="style" value="${key}" data-field="style" data-focus-key="style-${key}" ${project.style === key ? 'checked' : ''}><span class="style-visual ${style.visual}" aria-hidden="true"></span><span class="style-copy"><strong>${style.label}</strong><span>${style.desc}</span></span></label>`;
          }).join('')}
        </div>
      </div>
      <div class="field">
        <span class="field-label">声音与字幕</span>
        <label class="switch-row" for="voice-on"><span class="switch-label">AI 旁白<small>为每个镜头生成配音</small></span><input class="switch-input" type="checkbox" id="voice-on" role="switch" data-field="voiceOn" data-focus-key="voice-on" ${project.voiceOn ? 'checked' : ''}><span class="switch" aria-hidden="true"></span></label>
        <div class="inline-field"><label for="voice">旁白声音</label><select id="voice" data-field="voice" data-focus-key="voice" ${project.voiceOn ? '' : 'disabled'}>${VOICES.map(v => `<option value="${v.id}" ${project.voice === v.id ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>
        <label class="switch-row" for="captions-on"><span class="switch-label">自动字幕<small>根据旁白和文案同步生成</small></span><input class="switch-input" type="checkbox" id="captions-on" role="switch" data-field="captions" data-focus-key="captions-on" ${project.captions ? 'checked' : ''}><span class="switch" aria-hidden="true"></span></label>
        <div class="inline-field"><label for="music">背景音乐</label><select id="music" data-field="music" data-focus-key="music">${MUSIC.map(m => `<option value="${m.id}" ${project.music === m.id ? 'selected' : ''}>${m.label}</option>`).join('')}</select></div>
      </div>
      <div class="ratio-row"><span>画幅</span><span class="ratio-chip">${platform.ratio}</span><span>根据「${platform.label}」自动选择</span></div>
      <div class="cost-summary"><strong>${formatNumber(cost)}</strong><span>点</span><small>预计消耗 · 生成分镜不扣点</small></div>
      <div class="wizard-footer">
        <div class="summary"><span>${hasScenes ? '已有分镜，可直接查看或重新生成' : '下一步会生成可编辑的分镜'}</span></div>
        <div class="actions">
          <button type="button" class="btn secondary" data-action="step2-back">${icon('arrowLeft')} 上一步</button>
          ${hasScenes
            ? `<button type="button" class="btn ghost" data-action="generate-storyboard">重新生成分镜</button><button type="button" class="btn primary" data-action="view-storyboard">查看分镜 ${icon('arrowRight')}</button>`
            : `<button type="button" class="btn primary" data-action="generate-storyboard">生成分镜 ${icon('sparkles')}</button>`}
        </div>
      </div>
    </div>`;
  }

  function wizardStep3(project) {
    if (state.sceneLoading) {
      const count = expectedSceneCount(project.duration);
      return `<div class="wizard-card narrow">
        <div class="loading-panel" role="status" aria-live="polite">
          <div class="loading-title">${icon('loader', 18, 'spin')} 正在拆解脚本，生成 ${count} 个镜头…</div>
          ${Array.from({ length: count }).map(() => `<div class="skeleton-card" aria-hidden="true"><div class="skeleton skeleton-visual"></div><div class="skeleton-body"><div class="skeleton skeleton-line" style="width:42%"></div><div class="skeleton skeleton-line" style="width:88%"></div><div class="skeleton skeleton-line" style="width:64%"></div></div></div>`).join('')}
        </div>
      </div>`;
    }
    if (state.sceneError) {
      return `<div class="wizard-card narrow">
        <div class="error-panel" role="alert">
          <div class="error-symbol" aria-hidden="true">${icon('alert', 20)}</div>
          <div>
            <h2 id="scene-error-title">分镜生成失败</h2>
            <p>${escapeHtml(state.sceneError)}</p>
            ${state.demo.storyboardError ? `<p class="demo-note">演示提示：当前开启了「模拟分镜失败」，关闭后可重试成功。</p>` : ''}
            <div class="actions"><button type="button" class="btn primary" data-action="retry-storyboard">${icon('refresh')} 重试</button><button type="button" class="btn secondary" data-action="step3-back">返回上一步</button></div>
          </div>
        </div>
      </div>`;
    }
    if (!project.scenes.length) {
      return `<div class="wizard-card narrow">
        <div class="empty-state small">
          <div class="empty-art" aria-hidden="true">${icon('film', 28)}</div>
          <h2>还没有分镜</h2>
          <p>让 AI 根据主题生成分镜，然后再逐条确认。</p>
          <button type="button" class="btn primary" data-action="generate-storyboard" id="empty-storyboard-cta">${icon('sparkles')} 生成分镜</button>
        </div>
      </div>`;
    }
    const total = projectDuration(project);
    const cost = creditsForSeconds(total);
    const disabled = project.scenes.some(scene => scene.regenerating);
    return `<div class="wizard-card narrow">
      <div class="storyboard-toolbar">
        <div><strong>${project.scenes.length} 个镜头</strong> <span>· ${formatTime(total)} · 已自动保存</span></div>
        <button type="button" class="btn ghost small" data-action="regen-all-scenes">${icon('refresh')} 重新生成分镜</button>
      </div>
      <ol class="scene-list" aria-label="分镜列表">
        ${project.scenes.map((scene, index) => sceneCardHtml(project, scene, index)).join('')}
      </ol>
      <div class="wizard-footer">
        <div class="summary"><span>${project.scenes.length} 个镜头</span><span>${formatTime(total)}</span><span>预计 ${formatNumber(cost)} 点</span></div>
        <div class="actions">
          <button type="button" class="btn secondary" data-action="step3-back">${icon('arrowLeft')} 上一步</button>
          <button type="button" class="btn primary" data-action="generate-video" ${disabled ? 'disabled' : ''}>${icon('sparkles')} 生成视频</button>
        </div>
      </div>
    </div>`;
  }

  function sceneCardHtml(project, scene, index) {
    const n = index + 1;
    const isEditing = state.editingSceneId === scene.id;
    const statusText = scene.regenerating ? '重新生成中…' : scene.status === 'error' ? '生成失败' : scene.status === 'done' ? '已生成' : '待生成';
    const editHtml = isEditing
      ? `<label class="sr-only" for="scene-prompt-${escapeHtml(scene.id)}">镜头 ${n} 的画面描述</label><textarea id="scene-prompt-${escapeHtml(scene.id)}" data-field="scene-prompt" data-scene-id="${escapeHtml(scene.id)}" data-focus-key="scene-prompt-${escapeHtml(scene.id)}" rows="3">${escapeHtml(scene.draft == null ? scene.prompt : scene.draft)}</textarea><div class="scene-edit-actions"><button type="button" class="btn secondary small" data-action="cancel-scene" data-scene-id="${escapeHtml(scene.id)}">取消</button><button type="button" class="btn primary small" data-action="save-scene" data-scene-id="${escapeHtml(scene.id)}">保存</button></div>`
      : `<p class="scene-prompt">${escapeHtml(scene.prompt)}</p><button type="button" class="link-btn" id="scene-edit-${escapeHtml(scene.id)}" data-action="edit-scene" data-scene-id="${escapeHtml(scene.id)}">${icon('edit')} 编辑画面描述</button>`;
    return `<li class="scene-card" id="scene-${escapeHtml(scene.id)}">
      <div class="scene-visual ${escapeHtml(scene.visual)}" aria-hidden="true"><span class="scene-num">${String(n).padStart(2, '0')}</span></div>
      <div class="scene-main">
        <div class="scene-head">
          <div class="scene-ident"><span class="scene-index">镜头 ${n}</span><span class="scene-status">${statusText}</span></div>
          <div class="scene-actions">
            <button type="button" class="icon-btn" data-action="move-scene" data-scene-id="${escapeHtml(scene.id)}" data-dir="-1" aria-label="上移镜头 ${n}" ${index === 0 ? 'disabled' : ''}>${icon('arrowUp')}</button>
            <button type="button" class="icon-btn" data-action="move-scene" data-scene-id="${escapeHtml(scene.id)}" data-dir="1" aria-label="下移镜头 ${n}" ${index === project.scenes.length - 1 ? 'disabled' : ''}>${icon('arrowDown')}</button>
            <button type="button" class="icon-btn danger" data-action="delete-scene" data-scene-id="${escapeHtml(scene.id)}" aria-label="删除镜头 ${n}">${icon('trash')}</button>
          </div>
        </div>
        <div class="scene-edit">${editHtml}</div>
        <div class="scene-footer">
          <span class="scene-caption">${icon('captions')} ${escapeHtml(scene.caption)}</span>
          <span class="scene-duration">${formatTime(scene.duration)}</span>
          <button type="button" class="btn ghost small" id="scene-regen-${escapeHtml(scene.id)}" data-action="regen-scene" data-scene-id="${escapeHtml(scene.id)}" ${scene.regenerating ? 'disabled' : ''}>${scene.regenerating ? icon('loader', 15, 'spin') + '重新生成中…' : icon('refresh') + '重新生成'}</button>
        </div>
      </div>
    </li>`;
  }

  /* ------------------------------------------------------------------ */
  /* Generation                                                          */
  /* ------------------------------------------------------------------ */

  function versionLetterText(project) {
    return versionLetter(project.version);
  }

  function generationHtml() {
    const project = currentProject();
    if (!project) return dashboardHtml();
    const isRunning = state.generation && state.generation.status === 'running' && state.generation.projectId === project.id;
    const isFailed = project.status === 'failed';
    const isCompleted = project.status === 'completed';
    const isPaused = project.status === 'generating' && !isRunning;
    const title = isRunning ? '正在生成视频' : isFailed ? '生成遇到问题' : isCompleted ? '视频已生成' : isPaused ? '生成任务已暂停' : '生成任务';
    const sub = `${project.title} · 版本 ${versionLetterText(project)}`;
    let body = generationStartHtml(project);
    if (isRunning) body = generationRunningHtml(project);
    else if (isFailed) body = generationFailedHtml(project);
    else if (isCompleted) body = generationSuccessHtml(project);
    else if (isPaused) body = generationPausedHtml(project);
    return `<div class="view generation-view">
      ${offlineBanner()}
      <div class="gen-wrap">
        <div class="gen-head">
          <div><p class="eyebrow">生成任务</p><h1 id="view-title" class="page-title" tabindex="-1">${title}</h1><p class="page-sub">${escapeHtml(sub)}</p></div>
          <button type="button" class="btn secondary" data-action="go-dashboard">${icon('arrowLeft')} 返回工作台</button>
        </div>
        ${body}
      </div>
    </div>`;
  }

  function currentSceneIndex(project) {
    const n = project.scenes.length;
    if (!n) return 0;
    return Math.min(n - 1, Math.floor((project.progress || 0) / (100 / n)));
  }

  function genSceneRows(project) {
    return project.scenes.map((scene, index) => {
      const status = scene.status === 'done' ? 'done' : scene.status === 'error' ? 'error' : scene.status === 'generating' ? 'generating' : 'queued';
      const iconName = status === 'done' ? 'check' : status === 'error' ? 'alert' : status === 'generating' ? 'loader' : 'clock';
      const label = status === 'done' ? '已完成' : status === 'error' ? '失败' : status === 'generating' ? '生成中' : '排队中';
      return `<li class="gen-scene-row"><span class="status-icon ${status}" aria-hidden="true">${icon(iconName, 12, status === 'generating' ? 'spin' : '')}</span><strong>镜头 ${index + 1} · ${escapeHtml(scene.title)}</strong><span class="scene-state">${label}</span></li>`;
    }).join('');
  }

  function generationRunningHtml(project) {
    const percent = project.progress || 0;
    const idx = currentSceneIndex(project);
    const n = project.scenes.length;
    return `<section class="gen-card" aria-labelledby="gen-running-title">
      <h2 id="gen-running-title" class="sr-only">正在生成视频</h2>
      <div class="gen-top"><span class="pill">${icon('loader', 13, 'spin')} 生成中</span><span class="gen-percent" id="gen-progress-label">${percent}%</span></div>
      <div class="progress" id="gen-progress" role="progressbar" aria-label="视频生成进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-valuetext="${percent}%，镜头 ${idx + 1} / ${n} 生成中"><span id="gen-progress-bar" style="width:${percent}%"></span></div>
      <p class="gen-status" id="gen-status-text" aria-live="polite">镜头 ${idx + 1} / ${n} 生成中</p>
      <p class="gen-note">你可以离开此页面，完成后我们会通知你。已完成的镜头会被保留。</p>
      <ol class="gen-scenes" id="gen-scene-list">${genSceneRows(project)}</ol>
      <div class="gen-actions"><button type="button" class="btn secondary danger" data-action="cancel-generation">取消生成</button></div>
    </section>`;
  }

  function generationFailedHtml(project) {
    const failedIndex = project.scenes.findIndex(scene => scene.status === 'error');
    const failedNumber = failedIndex >= 0 ? failedIndex + 1 : '—';
    const error = project.error || '生成服务返回了错误。';
    return `<div class="error-panel" role="alert">
      <div class="error-symbol" aria-hidden="true">${icon('alert', 20)}</div>
      <div>
        <h2 id="gen-error-title">镜头 ${failedNumber} 生成失败</h2>
        <p>${escapeHtml(error)} 已完成的镜头会被保留。你可以只重试失败的镜头，或返回分镜检查。</p>
        ${state.demo.failGeneration ? `<p class="demo-note">演示提示：当前开启了「模拟生成失败」，关闭后可重试成功。</p>` : ''}
        <div class="actions"><button type="button" class="btn primary" data-action="retry-generation">${icon('refresh')} 重试镜头 ${failedNumber}</button><button type="button" class="btn secondary" data-action="back-to-storyboard">返回分镜</button><button type="button" class="btn ghost" data-action="regenerate-all">全部重新生成</button></div>
      </div>
    </div>
    <section class="gen-card gen-failed-card" aria-label="失败任务进度">
      <div class="gen-top"><span class="pill danger">${icon('alert', 13)} 生成失败</span><span class="gen-percent">${project.progress}%</span></div>
      <div class="progress" role="progressbar" aria-label="视频生成进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${project.progress}" aria-valuetext="已生成 ${project.progress}%，镜头 ${failedNumber} 生成失败"><span style="width:${project.progress}%"></span></div>
      <ol class="gen-scenes">${genSceneRows(project)}</ol>
    </section>`;
  }

  function generationSuccessHtml(project) {
    return `<section class="gen-card">
      <div class="success-panel">
        <div class="success-symbol" aria-hidden="true">${icon('check', 26)}</div>
        <h2 id="gen-success-title">视频已生成</h2>
        <p>${project.scenes.length} 个镜头 · ${formatTime(projectDuration(project))} · 版本 ${versionLetterText(project)}</p>
        <div class="actions"><button type="button" class="btn primary" data-action="open-review">查看成片</button><button type="button" class="btn secondary" data-action="go-dashboard">返回工作台</button></div>
      </div>
    </section>`;
  }

  function generationPausedHtml(project) {
    return `<section class="gen-card">
      <div class="gen-top"><span class="pill warning">${icon('clock', 13)} 已暂停</span><span class="gen-percent">${project.progress}%</span></div>
      <p class="gen-status">生成任务已暂停。你可以继续生成，或者返回分镜调整。</p>
      <ol class="gen-scenes">${genSceneRows(project)}</ol>
      <div class="gen-actions"><button type="button" class="btn secondary" data-action="back-to-storyboard">返回分镜</button><button type="button" class="btn primary" data-action="resume-generation">${icon('play')} 继续生成</button></div>
    </section>`;
  }

  function generationStartHtml(project) {
    return `<section class="gen-card">
      <p class="gen-status">准备生成 ${project.scenes.length} 个镜头。</p>
      <div class="gen-actions"><button type="button" class="btn primary" data-action="generate-video">${icon('sparkles')} 开始生成</button></div>
    </section>`;
  }

  /* ------------------------------------------------------------------ */
  /* Review & player                                                     */
  /* ------------------------------------------------------------------ */

  function playerSceneIndex(project, time) {
    const scenes = project.scenes;
    if (!scenes.length) return 0;
    let acc = 0;
    for (let i = 0; i < scenes.length; i += 1) {
      acc += Number(scenes[i].duration || 0);
      if (time < acc) return i;
    }
    return scenes.length - 1;
  }

  function reviewHtml() {
    const project = currentProject();
    if (!project) return dashboardHtml();
    const platform = platformInfo(project.platform);
    const style = styleInfo(project.style);
    const total = projectDuration(project);
    const scenes = project.scenes;
    const currentIndex = playerSceneIndex(project, state.player.time);
    const scene = scenes[currentIndex] || scenes[0] || { visual: 'v-mono', caption: '', title: '' };
    const captions = state.player.captions;
    const isPlaying = state.player.playing;
    const allDone = scenes.length > 0 && scenes.every(s => s.status === 'done');
    return `<div class="view review-view">
      ${offlineBanner()}
      <div class="review-head">
        <div><p class="eyebrow">审片</p><h1 id="view-title" class="page-title" tabindex="-1">${escapeHtml(project.title || '未命名视频')}</h1><p class="page-sub">${platform.label} · ${formatTime(total)} · ${style.label} · 版本 ${versionLetterText(project)}</p></div>
        <span class="badge success">${icon('check')} 已完成</span>
      </div>
      <div class="review-layout">
        <section class="player-column" aria-label="视频预览">
          <div class="player-frame ratio-${project.ratio === '16:9' ? '16x9' : '9x16'}">
            <div class="video-screen ${escapeHtml(scene.visual)}" id="player-screen">
              <div class="video-grain" aria-hidden="true"></div>
              <div class="video-topline"><span class="ai-badge">AI 生成</span><span class="ratio-badge">${platform.ratio}</span></div>
              <span class="player-scene-label" id="player-scene-label">镜头 ${currentIndex + 1} / ${scenes.length}</span>
              <div class="video-caption" id="player-caption">${captions ? escapeHtml(scene.caption) : ''}</div>
              <button type="button" class="player-play" id="player-play" data-action="toggle-play" aria-label="${isPlaying ? '暂停' : '播放'}视频" aria-pressed="${isPlaying}">${icon(isPlaying ? 'pause' : 'play', 28)}</button>
              <div class="player-controls">
                <span id="player-time">${formatTime(state.player.time)}</span>
                <input type="range" id="player-range" min="0" max="${total}" step="0.1" value="${state.player.time}" aria-label="视频进度" aria-valuetext="播放进度 ${formatTime(state.player.time)} / ${formatTime(total)}">
                <span>${formatTime(total)}</span>
                <button type="button" class="player-btn" data-action="toggle-captions" aria-label="字幕" aria-pressed="${captions}">${icon('captions')}</button>
              </div>
            </div>
          </div>
          <p class="player-note">原型中的视频为占位演示，不是真实生成结果。</p>
          <details class="transcript">
            <summary>查看文字脚本</summary>
            <ol>${scenes.map(s => `<li><strong>${escapeHtml(s.title)}</strong>：${escapeHtml(s.caption)}</li>`).join('')}</ol>
          </details>
        </section>
        <aside class="review-panel">
          <section class="panel-card" aria-labelledby="review-info-title">
            <h2 id="review-info-title">成片信息</h2>
            <dl class="info-list">
              <div class="info-row"><dt>平台</dt><dd>${platform.label}</dd></div>
              <div class="info-row"><dt>画幅</dt><dd>${platform.ratio}</dd></div>
              <div class="info-row"><dt>时长</dt><dd>${formatTime(total)}</dd></div>
              <div class="info-row"><dt>风格</dt><dd>${style.label}</dd></div>
              <div class="info-row"><dt>镜头</dt><dd>${scenes.length} 个</dd></div>
            </dl>
          </section>
          <section class="panel-card" aria-labelledby="review-check-title">
            <h2 id="review-check-title">生成检查</h2>
            <ul class="check-list">
              <li><span>镜头状态</span><strong>${allDone ? '全部完成' : '待完成'}</strong></li>
              <li><span>字幕</span><strong>${project.captions ? '已生成' : '已关闭'}</strong></li>
              <li><span>旁白</span><strong>${project.voiceOn ? voiceLabel(project.voice) : '未启用'}</strong></li>
              <li><span>消耗点数</span><strong>${formatNumber(creditsForSeconds(total))}</strong></li>
            </ul>
          </section>
          <section class="panel-card review-actions" aria-labelledby="review-actions-title">
            <h2 id="review-actions-title">下一步</h2>
            <button type="button" class="btn primary" data-action="open-export">${icon('download')} 通过并导出</button>
            <button type="button" class="btn secondary" data-action="reroll-video">${icon('refresh')} 重新生成这条</button>
            <button type="button" class="btn ghost" data-action="open-feedback">${icon('star')} 反馈这条视频</button>
          </section>
        </aside>
      </div>
    </div>`;
  }

  function clearPlayerTimer() {
    if (state.player.timer) {
      window.clearInterval(state.player.timer);
      state.player.timer = null;
    }
  }

  function resetPlayer(captions) {
    clearPlayerTimer();
    state.player.playing = false;
    state.player.time = 0;
    state.player.captions = Boolean(captions);
    state.player.projectId = state.currentId;
  }

  function stopPlayer() {
    clearPlayerTimer();
    state.player.playing = false;
    updatePlayerDOM();
  }

  function updatePlayerDOM() {
    if (state.view !== 'review') return;
    const project = currentProject();
    if (!project) return;
    const total = projectDuration(project);
    const time = Math.min(total, Math.max(0, state.player.time));
    const index = playerSceneIndex(project, time);
    const scene = project.scenes[index];
    const screen = document.getElementById('player-screen');
    if (screen && scene) screen.className = `video-screen ${scene.visual}`;
    const label = document.getElementById('player-scene-label');
    if (label) label.textContent = `镜头 ${index + 1} / ${project.scenes.length}`;
    const caption = document.getElementById('player-caption');
    if (caption) caption.textContent = state.player.captions && scene ? scene.caption : '';
    const play = document.getElementById('player-play');
    if (play) {
      play.innerHTML = icon(state.player.playing ? 'pause' : 'play', 28);
      play.setAttribute('aria-label', state.player.playing ? '暂停视频' : '播放视频');
      play.setAttribute('aria-pressed', String(state.player.playing));
    }
    const range = document.getElementById('player-range');
    if (range) {
      range.value = String(time);
      range.setAttribute('aria-valuetext', `播放进度 ${formatTime(time)} / ${formatTime(total)}`);
    }
    const timeEl = document.getElementById('player-time');
    if (timeEl) timeEl.textContent = formatTime(time);
    const captionBtn = document.querySelector('[data-action="toggle-captions"]');
    if (captionBtn) captionBtn.setAttribute('aria-pressed', String(state.player.captions));
  }

  function togglePlay() {
    if (state.view !== 'review') return;
    const project = currentProject();
    if (!project || !project.scenes.length) return;
    if (state.player.playing) {
      stopPlayer();
      return;
    }
    const total = projectDuration(project);
    if (state.player.time >= total - 0.05) state.player.time = 0;
    state.player.playing = true;
    state.player.timer = window.setInterval(() => {
      const current = currentProject();
      if (!current || state.view !== 'review') {
        clearPlayerTimer();
        state.player.playing = false;
        return;
      }
      const duration = projectDuration(current);
      state.player.time = Math.min(duration, state.player.time + 0.1);
      if (state.player.time >= duration) {
        clearPlayerTimer();
        state.player.playing = false;
      }
      updatePlayerDOM();
    }, 100);
    updatePlayerDOM();
  }

  function setPlayerTime(value) {
    const project = currentProject();
    if (!project) return;
    clearPlayerTimer();
    state.player.playing = false;
    state.player.time = Math.min(projectDuration(project), Math.max(0, Number(value) || 0));
    updatePlayerDOM();
  }

  function toggleCaptions() {
    state.player.captions = !state.player.captions;
    updatePlayerDOM();
  }

  /* ------------------------------------------------------------------ */
  /* Modals                                                              */
  /* ------------------------------------------------------------------ */

  function renderModalContent(opts) {
    const dialog = document.getElementById('modal');
    if (!dialog) return;
    const actions = opts.actions || [];
    dialog.innerHTML = `<div class="modal-head">
      <h2 id="modal-title" tabindex="-1" ${opts.autofocusTitle ? 'data-autofocus="true"' : ''}>${escapeHtml(opts.title || '')}</h2>
      <button type="button" class="icon-btn" data-action="close-modal" aria-label="关闭对话框">${icon('close')}</button>
    </div>
    <div class="modal-body">${opts.body || ''}</div>
    ${actions.length ? `<div class="modal-actions">${actions.map(action => `<button type="button" class="btn ${action.className || 'secondary'}" data-modal-action="${escapeHtml(action.id)}" ${action.disabled ? 'disabled' : ''} ${action.autofocus ? 'data-autofocus="true"' : ''}>${escapeHtml(action.label)}</button>`).join('')}</div>` : ''}`;
  }

  function focusModal(focusAction, autofocusTitle) {
    const dialog = document.getElementById('modal');
    if (!dialog) return;
    let target = null;
    if (focusAction) target = dialog.querySelector(`[data-modal-action="${focusAction}"]`);
    if (!target) target = dialog.querySelector('[data-autofocus="true"]');
    if (!target) target = dialog.querySelector('.modal-body input, .modal-body select, .modal-body textarea');
    if (!target) target = dialog.querySelector('.modal-actions .btn');
    if (!target) target = dialog.querySelector('.modal-head .icon-btn');
    if (target) target.focus();
  }

  function openModal(opts) {
    const dialog = document.getElementById('modal');
    if (!dialog) return;
    if (dialog.open) dialog.close();
    state.modal = { type: opts.type || 'generic', handlers: opts.handlers || {} };
    renderModalContent(opts);
    dialog.showModal();
    focusModal(opts.focusAction || null, Boolean(opts.autofocusTitle));
  }

  function closeModal() {
    const dialog = document.getElementById('modal');
    if (dialog && dialog.open) dialog.close();
  }

  function handleModalAction(id) {
    const handler = state.modal && state.modal.handlers ? state.modal.handlers[id] : null;
    if (handler) handler();
  }

  function clearExportTimer() {
    if (state.exportTimer) {
      window.clearTimeout(state.exportTimer);
      state.exportTimer = null;
    }
  }

  function openCancelConfirm() {
    openModal({
      title: '取消生成？',
      body: '<p>已完成的镜头会保留，未完成的部分会被取消。你可以稍后重新生成。</p>',
      actions: [
        { id: 'keep', label: '继续生成', className: 'primary' },
        { id: 'cancel', label: '取消生成', className: 'danger' }
      ],
      handlers: {
        keep: closeModal,
        cancel: function () {
          closeModal();
          cancelGeneration();
        }
      },
      focusAction: 'keep'
    });
  }

  function openActiveJobModal() {
    const job = state.generation;
    if (!job) return;
    const project = getProject(job.projectId);
    openModal({
      title: '已有生成任务',
      body: `<p>「${escapeHtml(project ? project.title : '')}」正在生成（${project ? project.progress : 0}%）。完成或取消后再开始新的生成。</p>`,
      actions: [
        { id: 'stay', label: '稍后再说', className: 'secondary' },
        { id: 'view', label: '查看任务', className: 'primary' }
      ],
      handlers: {
        stay: closeModal,
        view: function () {
          closeModal();
          if (project) openProject(project.id);
        }
      },
      focusAction: 'stay'
    });
  }

  function openInsufficientCredits(required) {
    const project = currentProject();
    const cost = required || (project ? creditsForSeconds(projectDuration(project)) : 120);
    const available = availableCredits();
    openModal({
      title: '点数不足',
      body: `<p>本次生成需要 <strong>${formatNumber(cost)}</strong> 点，当前可用 <strong>${formatNumber(available)}</strong> 点。</p><p>你可以减少镜头或时长，或者查看套餐。</p>`,
      actions: [
        { id: 'back', label: '返回分镜', className: 'secondary' },
        { id: 'plans', label: '查看套餐', className: 'primary' }
      ],
      handlers: {
        back: closeModal,
        plans: function () {
          closeModal();
          showToast('原型演示：这里会跳转到套餐页。', { tone: 'info' });
        }
      },
      focusAction: 'back'
    });
  }

  function exportModalBody(project) {
    return `<div class="export-form">
      <p>${escapeHtml(project.title)} · ${platformInfo(project.platform).label} · ${formatTime(projectDuration(project))} · 版本 ${versionLetterText(project)}</p>
      <div class="export-grid" role="radiogroup" aria-label="导出分辨率">
        <label class="export-option"><input type="radio" name="export-res" value="1080p" checked><span><strong>1080p MP4</strong><span>包含在当前套餐</span></span></label>
        <label class="export-option"><input type="radio" name="export-res" value="4k"><span><strong>4K MP4 <span class="badge neutral">Pro</span></strong><span>需要 Pro 套餐</span></span></label>
      </div>
      <div id="export-4k-notice" class="notice warning" hidden>4K 导出需要 Pro 套餐。 <button type="button" class="link-btn" data-action="upsell">查看套餐</button></div>
      <label class="export-check"><input type="checkbox" id="export-ai-label" checked><span>添加 AI 生成标识<small>部分平台要求标注 AI 生成内容</small></span></label>
      <label class="export-check"><input type="checkbox" id="export-srt" checked><span>同时导出字幕文件 .srt<small>方便后期修改或上传</small></span></label>
    </div>`;
  }

  function updateExportUI() {
    const checked = document.querySelector('input[name="export-res"]:checked');
    const is4k = Boolean(checked && checked.value === '4k');
    const notice = document.getElementById('export-4k-notice');
    if (notice) notice.hidden = !is4k;
    const start = document.querySelector('[data-modal-action="start-export"]');
    if (start) start.disabled = is4k;
  }

  function openExportModal() {
    const project = currentProject();
    if (!project) return;
    state.exportTimer = null;
    openModal({
      type: 'export',
      title: '导出成片',
      body: exportModalBody(project),
      actions: [
        { id: 'close-export', label: '取消', className: 'secondary' },
        { id: 'start-export', label: '开始导出', className: 'primary' }
      ],
      handlers: {
        'close-export': closeModal,
        'start-export': startExport
      }
    });
  }

  function startExport() {
    const checked = document.querySelector('input[name="export-res"]:checked');
    if (!checked || checked.value === '4k') {
      updateExportUI();
      return;
    }
    state.modal.type = 'export-progress';
    renderModalContent({
      title: '正在导出',
      body: `<div class="modal-progress"><span class="spinner" aria-hidden="true">${icon('loader', 22, 'spin')}</span><p>正在准备 1080p MP4…</p></div>`,
      actions: [],
      autofocusTitle: true
    });
    focusModal(null, true);
    clearExportTimer();
    state.exportTimer = window.setTimeout(() => {
      state.exportTimer = null;
      const dialog = document.getElementById('modal');
      if (!dialog || !dialog.open) return;
      renderModalContent({
        title: '导出完成',
        body: `<div class="modal-success"><span class="success-symbol" aria-hidden="true">${icon('check', 24)}</span><p>1080p MP4 已准备好。原型演示，不会产生真实文件。</p></div>`,
        actions: [
          { id: 'download', label: '下载', className: 'primary' },
          { id: 'done', label: '完成', className: 'secondary' }
        ]
      });
      state.modal.handlers = {
        download: function () {
          showToast('原型演示：真实导出需接入渲染服务。', { tone: 'info' });
        },
        done: closeModal
      };
      focusModal(null, false);
    }, 1400);
  }

  function openFeedback() {
    const reasons = ['画面', '节奏', '字幕', '旁白', '文案', '其他'];
    openModal({
      type: 'feedback',
      title: '反馈这条视频',
      body: `<p class="modal-intro">这条视频哪里需要改进？你的反馈会用于优化下一次生成。</p>
        <div class="feedback-group" role="group" aria-label="反馈原因">
          ${reasons.map(reason => `<label class="feedback-chip"><input type="checkbox" name="feedback-reason" value="${reason}">${reason}</label>`).join('')}
        </div>
        <div class="field"><label for="feedback-comment">补充说明（可选）</label><textarea id="feedback-comment" rows="4" placeholder="例如：第二个镜头节奏太快，希望多停留 1 秒。"></textarea></div>
        <p class="field-error" id="feedback-error" hidden>请选择至少一项，或写下你的建议。</p>`,
      actions: [
        { id: 'cancel-feedback', label: '取消', className: 'secondary' },
        { id: 'submit-feedback', label: '提交反馈', className: 'primary' }
      ],
      handlers: {
        'cancel-feedback': closeModal,
        'submit-feedback': function () {
          const checked = document.querySelectorAll('input[name="feedback-reason"]:checked');
          const commentEl = document.getElementById('feedback-comment');
          const comment = commentEl ? commentEl.value.trim() : '';
          if (!checked.length && !comment) {
            const error = document.getElementById('feedback-error');
            if (error) error.hidden = false;
            const first = document.querySelector('input[name="feedback-reason"]');
            if (first) first.focus();
            return;
          }
          closeModal();
          showToast('感谢反馈，已记录并用于优化下一次生成。', { tone: 'success' });
        }
      }
    });
  }

  function openDemo() {
    const demo = state.demo;
    openModal({
      type: 'demo',
      title: '原型演示控制',
      body: `<p class="modal-intro">这些开关只影响原型演示，不是产品功能。</p>
        <div class="demo-list">
          <label class="demo-row"><span>模拟生成失败（镜头 2）</span><input type="checkbox" data-demo-field="failGeneration" ${demo.failGeneration ? 'checked' : ''}></label>
          <label class="demo-row"><span>模拟分镜生成失败</span><input type="checkbox" data-demo-field="storyboardError" ${demo.storyboardError ? 'checked' : ''}></label>
          <label class="demo-row"><span>模拟点数不足</span><input type="checkbox" data-demo-field="noCredits" ${demo.noCredits ? 'checked' : ''}></label>
          <label class="demo-row"><span>模拟离线</span><input type="checkbox" data-demo-field="offline" ${demo.offline ? 'checked' : ''}></label>
          <label class="demo-row"><span>隐藏示例项目（查看空状态）</span><input type="checkbox" data-demo-field="emptyProjects" ${demo.emptyProjects ? 'checked' : ''}></label>
          <label class="demo-row"><span>减少动效（模拟系统设置）</span><input type="checkbox" data-demo-field="reduceMotion" ${demo.reduceMotion ? 'checked' : ''}></label>
        </div>`,
      actions: [
        { id: 'reset-demo', label: '重置演示', className: 'secondary' },
        { id: 'close-demo', label: '关闭', className: 'primary' }
      ],
      handlers: {
        'reset-demo': resetPrototype,
        'close-demo': closeModal
      }
    });
  }

  function openHelp() {
    openModal({
      type: 'help',
      title: '原型说明',
      body: `<p class="modal-intro">这是 FrameTalk 的产品原型，用来展示 AIGC 视频生成平台的关键流程与状态，不是可上线的产品。</p>
        <ul>
          <li>主流程：新建 → 内容 → 视觉 → 分镜 → 生成 → 审片 → 导出。</li>
          <li>左下角「演示控制」可以模拟失败、点数不足、离线、空状态和减少动效。</li>
          <li>生成任务可以在后台继续；离开页面后，完成后会收到通知。</li>
          <li>视频、账号、支付和真实渲染均为占位演示。</li>
        </ul>
        <p>键盘：Tab 导航，Enter/空格激活，Esc 关闭对话框。</p>`,
      actions: [{ id: 'help-close', label: '知道了', className: 'primary' }],
      handlers: { 'help-close': closeModal },
      focusAction: 'help-close'
    });
  }

  /* ------------------------------------------------------------------ */
  /* Toasts                                                              */
  /* ------------------------------------------------------------------ */

  function removeToast(el) {
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function showToast(message, options) {
    const opts = options || {};
    const region = document.getElementById('toast-region');
    if (!region) return;
    const toast = document.createElement('div');
    const tone = opts.tone || 'info';
    toast.className = `toast ${tone}`;
    const iconName = tone === 'success' ? 'check' : tone === 'error' ? 'alert' : 'info';
    toast.innerHTML = `${icon(iconName, 16)}<span>${escapeHtml(message)}</span>`;
    if (opts.actionLabel && opts.onAction) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'toast-action';
      button.textContent = opts.actionLabel;
      button.addEventListener('click', function () {
        opts.onAction();
        removeToast(toast);
      });
      toast.appendChild(button);
    }
    region.appendChild(toast);
    while (region.children.length > 3) region.removeChild(region.firstElementChild);
    if (opts.duration !== 0) {
      const duration = opts.duration || 4200;
      const id = window.setTimeout(() => {
        state.timers.delete(id);
        removeToast(toast);
      }, duration);
      state.timers.add(id);
    }
  }

  function clearToasts() {
    const region = document.getElementById('toast-region');
    if (region) region.innerHTML = '';
  }

  /* ------------------------------------------------------------------ */
  /* Navigation & project actions                                        */
  /* ------------------------------------------------------------------ */

  function newVideo() {
    commitEditing();
    const project = makeStarterProject({});
    state.projects.unshift(project);
    state.currentId = project.id;
    state.view = 'wizard';
    state.step = 1;
    state.editingSceneId = null;
    state.formErrors = {};
    state.sceneError = null;
    state.sceneLoading = false;
    state.focusTarget = 'topic';
    render({ scroll: true });
  }

  function navigate(view) {
    commitEditing();
    if (state.view === 'review') stopPlayer();
    if (view === 'dashboard' && state.view === 'wizard' && state.currentId) {
      const project = currentProject();
      if (project && (project.topic.trim() || project.script.trim())) {
        showToast('草稿已保存。', { tone: 'info' });
      }
    }
    state.view = view;
    state.currentId = null;
    state.step = 1;
    state.editingSceneId = null;
    state.formErrors = {};
    state.sceneError = null;
    state.sceneLoading = false;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function openProject(id) {
    const project = getProject(id);
    if (!project) return;
    commitEditing();
    if (state.view === 'review') stopPlayer();
    state.currentId = id;
    state.editingSceneId = null;
    state.formErrors = {};
    state.sceneError = null;
    state.sceneLoading = false;
    state.step = 1;
    if (project.status === 'completed') {
      resetPlayer(project.captions);
      state.view = 'review';
      state.step = 5;
    } else if (project.status === 'failed' || project.status === 'generating') {
      state.view = 'generation';
      state.step = 4;
    } else {
      state.view = 'wizard';
    }
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function openReview() {
    const project = currentProject();
    if (!project) return;
    resetPlayer(project.captions);
    state.view = 'review';
    state.step = 5;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function openActiveJob() {
    const job = state.generation;
    if (!job) return;
    const project = getProject(job.projectId);
    if (project) openProject(project.id);
  }

  function retryNetwork() {
    state.demo.offline = false;
    render();
    showToast('网络已恢复（演示）。', { tone: 'success' });
  }

  function goStep(step) {
    commitEditing();
    const project = currentProject();
    if (!project) return;
    if (step === 3 && !project.scenes.length) {
      startStoryboard();
      return;
    }
    state.step = step;
    state.editingSceneId = null;
    state.formErrors = {};
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function step1Next() {
    const project = currentProject();
    if (!project) return;
    const errors = {};
    if (project.mode === 'ai') {
      if (!project.topic.trim()) errors.topic = '请填写视频主题。';
    } else if (!project.script.trim()) {
      errors.script = '请粘贴你的脚本。';
    }
    state.formErrors = errors;
    if (Object.keys(errors).length) {
      state.focusTarget = 'error-summary';
      render();
      return;
    }
    state.step = 2;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function goDashboard() {
    navigate('dashboard');
  }

  /* ------------------------------------------------------------------ */
  /* Storyboard                                                          */
  /* ------------------------------------------------------------------ */

  function commitEditing() {
    if (!state.editingSceneId) return;
    const project = currentProject();
    if (!project) {
      state.editingSceneId = null;
      return;
    }
    const scene = project.scenes.find(s => s.id === state.editingSceneId);
    if (scene) {
      const el = document.getElementById(`scene-prompt-${scene.id}`);
      const value = el ? el.value : scene.draft;
      if (typeof value === 'string' && value.trim() && value.trim() !== scene.prompt) {
        scene.prompt = value.trim();
        scene.basePrompt = scene.prompt;
        scene.version = 0;
        delete scene.draft;
        markStoryboardChanged(project);
      }
    }
    state.editingSceneId = null;
  }

  function markStoryboardChanged(project) {
    if (!project) return;
    if (project.status === 'completed' || project.status === 'failed' || project.status === 'generating') {
      project.status = 'draft';
      project.progress = 0;
      project.error = null;
    }
    project.scenes.forEach(scene => {
      if (scene.status !== 'generating') scene.status = 'ready';
    });
    project.updatedLabel = '刚刚';
    markDirty();
  }

  function startStoryboard() {
    const project = currentProject();
    if (!project) return;
    if (state.generation && state.generation.status === 'running' && state.generation.projectId === project.id) {
      showToast('这个项目正在生成视频，完成或取消后再修改分镜。', { tone: 'info' });
      return;
    }
    commitEditing();
    if (state.demo.offline) {
      state.step = 3;
      state.sceneLoading = false;
      state.sceneError = '网络不可用，无法生成分镜。请恢复网络后重试。';
      state.focusTarget = 'scene-error-title';
      render({ scroll: true });
      return;
    }
    const token = ++state.sceneToken;
    state.step = 3;
    state.sceneLoading = true;
    state.sceneError = null;
    state.editingSceneId = null;
    state.focusTarget = 'view-title';
    render({ scroll: true });
    later(() => {
      const current = getProject(project.id);
      if (!current || token !== state.sceneToken) return;
      state.sceneLoading = false;
      if (state.demo.storyboardError) {
        state.sceneError = '模型服务超时，分镜没有生成。';
        if (state.view === 'wizard' && state.currentId === current.id) {
          state.focusTarget = 'scene-error-title';
          render({ scroll: true });
        } else {
          showToast(`「${current.title}」分镜生成失败`, { tone: 'error' });
        }
        return;
      }
      current.scenes = createScenes(current);
      current.status = 'draft';
      current.progress = 0;
      current.error = null;
      current.updatedLabel = '刚刚';
      state.sceneError = null;
      if (state.view === 'dashboard' || state.view === 'projects') {
        render({ preserveFocus: true });
      }
      if (state.view === 'wizard' && state.currentId === current.id) {
        state.focusTarget = 'view-title';
        render({ scroll: true });
      } else {
        showToast(`「${current.title}」分镜已生成`, {
          tone: 'success',
          actionLabel: '查看分镜',
          onAction: function () {
            openProject(current.id);
            goStep(3);
          }
        });
      }
    }, 1100);
  }

  function findScene(id) {
    const project = currentProject();
    return project ? project.scenes.find(scene => scene.id === id) || null : null;
  }

  function editScene(id) {
    if (!findScene(id)) return;
    state.editingSceneId = id;
    state.focusTarget = `scene-prompt-${id}`;
    render();
  }

  function saveScene(id) {
    commitEditing();
    state.focusTarget = `scene-edit-${id}`;
    render();
    showToast('镜头已更新。', { tone: 'success' });
  }

  function cancelScene(id) {
    const scene = findScene(id);
    if (scene) delete scene.draft;
    state.editingSceneId = null;
    state.focusTarget = `scene-edit-${id}`;
    render();
  }

  function varyPrompt(scene) {
    const base = scene.basePrompt || scene.prompt || '';
    const index = Math.max(0, (Number(scene.version) || 1) - 1) % PROMPT_VARIATIONS.length;
    return base + PROMPT_VARIATIONS[index];
  }

  function regenScene(id) {
    const project = currentProject();
    if (!project) return;
    if (state.demo.offline) {
      showToast('当前离线，无法重新生成镜头。', { tone: 'error' });
      return;
    }
    commitEditing();
    const scene = project.scenes.find(s => s.id === id);
    if (!scene || scene.regenerating) return;
    scene.regenerating = true;
    state.focusTarget = `scene-regen-${id}`;
    render();
    later(() => {
      const current = getProject(project.id);
      const target = current ? current.scenes.find(s => s.id === id) : null;
      if (!current || !target) return;
      target.regenerating = false;
      target.version = (Number(target.version) || 0) + 1;
      target.prompt = varyPrompt(target);
      target.status = 'ready';
      markStoryboardChanged(current);
      if (state.view === 'wizard' && state.currentId === current.id) {
        state.focusTarget = `scene-regen-${id}`;
        render();
      }
      showToast(`镜头 ${current.scenes.findIndex(s => s.id === id) + 1} 已重新生成。`, { tone: 'success' });
    }, 900);
  }

  function moveScene(id, dir) {
    const project = currentProject();
    if (!project) return;
    commitEditing();
    const index = project.scenes.findIndex(scene => scene.id === id);
    if (index === -1) return;
    const target = index + Number(dir);
    if (target < 0 || target >= project.scenes.length) return;
    const temp = project.scenes[index];
    project.scenes[index] = project.scenes[target];
    project.scenes[target] = temp;
    markStoryboardChanged(project);
    const editing = state.editingSceneId === id;
    state.focusTarget = editing ? `scene-prompt-${id}` : `scene-edit-${id}`;
    render();
  }

  function deleteScene(id) {
    const project = currentProject();
    if (!project) return;
    commitEditing();
    const index = project.scenes.findIndex(scene => scene.id === id);
    if (index === -1) return;
    project.scenes.splice(index, 1);
    markStoryboardChanged(project);
    const next = project.scenes[Math.min(index, project.scenes.length - 1)];
    state.focusTarget = next ? `scene-edit-${next.id}` : 'empty-storyboard-cta';
    render();
  }

  /* ------------------------------------------------------------------ */
  /* Video generation                                                    */
  /* ------------------------------------------------------------------ */

  function stopGenerationIntervalOnly() {
    if (state.generation && state.generation.interval) {
      window.clearInterval(state.generation.interval);
      state.generation.interval = null;
    }
  }

  function startGeneration(project, options) {
    const opts = options || {};
    const fromProgress = Math.max(0, Math.min(100, Number(opts.fromProgress) || 0));
    stopGenerationIntervalOnly();
    if (opts.resetScenes) {
      project.scenes.forEach(scene => {
        scene.status = 'queued';
        scene.regenerating = false;
      });
    } else {
      project.scenes.forEach(scene => {
        if (scene.status === 'error') scene.status = 'queued';
      });
    }
    project.status = 'generating';
    project.error = null;
    project.progress = fromProgress;
    project.updatedLabel = '刚刚';
    const job = {
      projectId: project.id,
      startedAt: Date.now(),
      startProgress: fromProgress,
      durationMs: 4600,
      interval: null,
      status: 'running'
    };
    state.generation = job;
    job.interval = window.setInterval(tickGeneration, 120);
    updateChrome();
  }

  function tickGeneration() {
    const job = state.generation;
    if (!job || job.status !== 'running') return;
    const project = getProject(job.projectId);
    if (!project) {
      stopGenerationIntervalOnly();
      state.generation = null;
      updateChrome();
      return;
    }
    const elapsed = Date.now() - job.startedAt;
    const raw = job.startProgress + (100 - job.startProgress) * Math.min(1, elapsed / job.durationMs);
    project.progress = Math.min(100, Math.max(0, Math.round(raw)));
    const n = project.scenes.length;
    if (!n) {
      stopGenerationIntervalOnly();
      state.generation = null;
      updateChrome();
      return;
    }
    const index = Math.min(n - 1, Math.floor(project.progress / (100 / n)));

    if (state.demo.failGeneration && index === 1) {
      project.scenes.forEach((scene, i) => {
        scene.status = i < 1 ? 'done' : i === 1 ? 'error' : 'queued';
      });
      project.status = 'failed';
      project.progress = Math.max(project.progress, Math.ceil(100 / n) + 1);
      project.error = '镜头 2 生成超时，视频服务没有返回结果。';
      project.updatedLabel = '刚刚';
      stopGenerationIntervalOnly();
      state.generation = null;
      handleGenerationFinished(project, 'failed');
      return;
    }

    project.scenes.forEach((scene, i) => {
      scene.status = i < index ? 'done' : i === index ? 'generating' : 'queued';
    });

    if (project.progress >= 100) {
      project.scenes.forEach(scene => { scene.status = 'done'; });
      project.status = 'completed';
      project.progress = 100;
      project.updatedLabel = '刚刚';
      stopGenerationIntervalOnly();
      state.generation = null;
      handleGenerationFinished(project, 'completed');
      return;
    }

    if (state.view === 'generation' && state.currentId === project.id) {
      updateGenerationDOM(project);
    }
    updateChrome();
  }

  function updateGenerationDOM(project) {
    const bar = document.getElementById('gen-progress');
    if (!bar) return;
    const n = project.scenes.length;
    if (!n) return;
    const index = Math.min(n - 1, Math.floor(project.progress / (100 / n)));
    bar.setAttribute('aria-valuenow', String(project.progress));
    bar.setAttribute('aria-valuetext', `${project.progress}%，镜头 ${index + 1} / ${n} 生成中`);
    const fill = document.getElementById('gen-progress-bar');
    if (fill) fill.style.width = `${project.progress}%`;
    const label = document.getElementById('gen-progress-label');
    if (label) label.textContent = `${project.progress}%`;
    const status = document.getElementById('gen-status-text');
    if (status) {
      const text = `镜头 ${index + 1} / ${n} 生成中`;
      if (status.textContent !== text) status.textContent = text;
    }
    const list = document.getElementById('gen-scene-list');
    if (list) {
      const html = genSceneRows(project);
      if (list.dataset.sig !== html) {
        list.innerHTML = html;
        list.dataset.sig = html;
      }
    }
  }

  function handleGenerationFinished(project, status) {
    const sameView = state.view === 'generation' && state.currentId === project.id;
    if (sameView) {
      state.focusTarget = status === 'completed' ? 'gen-success-title' : 'gen-error-title';
      render({ scroll: true });
    } else if (state.view === 'dashboard' || state.view === 'projects') {
      render({ preserveFocus: true });
    } else {
      updateChrome();
    }
    if (status === 'completed') {
      showToast(`「${project.title}」已生成完成`, {
        tone: 'success',
        duration: 8000,
        actionLabel: '查看成片',
        onAction: function () { openProject(project.id); }
      });
    } else {
      showToast(`「${project.title}」生成失败`, {
        tone: 'error',
        duration: 8000,
        actionLabel: '查看原因',
        onAction: function () { openProject(project.id); }
      });
    }
  }

  function generateVideo() {
    const project = currentProject();
    if (!project) return;
    commitEditing();
    if (!project.scenes.length) {
      showToast('还没有分镜，先生成分镜。', { tone: 'error' });
      return;
    }
    if (project.scenes.some(scene => scene.regenerating)) {
      showToast('请等待正在重新生成的镜头完成。', { tone: 'info' });
      return;
    }
    if (state.demo.offline) {
      showToast('当前离线，无法开始生成。', { tone: 'error' });
      return;
    }
    if (state.generation && state.generation.status === 'running') {
      if (state.generation.projectId === project.id) {
        state.view = 'generation';
        state.step = 4;
        state.focusTarget = 'view-title';
        render({ scroll: true });
      } else {
        openActiveJobModal();
      }
      return;
    }
    if (availableCredits() < creditsForSeconds(projectDuration(project))) {
      openInsufficientCredits();
      return;
    }
    startGeneration(project, { fromProgress: 0, resetScenes: true });
    state.view = 'generation';
    state.step = 4;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function retryGeneration() {
    const project = currentProject();
    if (!project) return;
    if (state.demo.offline) {
      showToast('当前离线，无法重试。', { tone: 'error' });
      return;
    }
    if (state.generation && state.generation.status === 'running') {
      openActiveJobModal();
      return;
    }
    if (availableCredits() < creditsForSeconds(projectDuration(project))) {
      openInsufficientCredits();
      return;
    }
    startGeneration(project, { fromProgress: project.progress > 0 ? project.progress : 0, resetScenes: false });
    state.view = 'generation';
    state.step = 4;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function resumeGeneration() {
    const project = currentProject();
    if (!project) return;
    if (state.demo.offline) {
      showToast('当前离线，无法继续生成。', { tone: 'error' });
      return;
    }
    if (state.generation && state.generation.status === 'running') {
      openActiveJobModal();
      return;
    }
    startGeneration(project, { fromProgress: project.progress > 0 ? project.progress : 0, resetScenes: false });
    state.view = 'generation';
    state.step = 4;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function regenerateAll() {
    const project = currentProject();
    if (!project) return;
    if (state.demo.offline) {
      showToast('当前离线，无法重新生成。', { tone: 'error' });
      return;
    }
    if (state.generation && state.generation.status === 'running') {
      openActiveJobModal();
      return;
    }
    if (availableCredits() < creditsForSeconds(projectDuration(project))) {
      openInsufficientCredits();
      return;
    }
    project.version = (Number(project.version) || 1) + 1;
    startGeneration(project, { fromProgress: 0, resetScenes: true });
    state.view = 'generation';
    state.step = 4;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function rerollVideo() {
    const project = currentProject();
    if (!project) return;
    if (state.demo.offline) {
      showToast('当前离线，无法重新生成。', { tone: 'error' });
      return;
    }
    if (state.generation && state.generation.status === 'running') {
      openActiveJobModal();
      return;
    }
    if (availableCredits() < creditsForSeconds(projectDuration(project))) {
      openInsufficientCredits();
      return;
    }
    project.version = (Number(project.version) || 1) + 1;
    startGeneration(project, { fromProgress: 0, resetScenes: true });
    state.view = 'generation';
    state.step = 4;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  function cancelGeneration() {
    const project = currentProject();
    if (!project) return;
    if (!state.generation || state.generation.status !== 'running' || state.generation.projectId !== project.id) {
      closeModal();
      return;
    }
    stopGenerationIntervalOnly();
    state.generation = null;
    project.status = 'draft';
    project.progress = 0;
    project.error = null;
    project.scenes.forEach(scene => {
      scene.status = 'ready';
      scene.regenerating = false;
    });
    project.updatedLabel = '刚刚';
    updateChrome();
    if (state.view === 'generation' && state.currentId === project.id) {
      state.view = 'wizard';
      state.step = 3;
      state.focusTarget = 'view-title';
      render({ scroll: true });
    } else if (state.view === 'dashboard' || state.view === 'projects') {
      render({ preserveFocus: true });
    }
    showToast('已取消生成，分镜已保留。', { tone: 'info' });
  }

  function backToStoryboard() {
    const project = currentProject();
    if (!project) return;
    if (state.generation && state.generation.status === 'running') {
      openActiveJobModal();
      return;
    }
    if (project.status === 'generating' || project.status === 'failed') {
      project.status = 'draft';
      project.progress = 0;
      project.error = null;
      project.scenes.forEach(scene => {
        scene.status = 'ready';
        scene.regenerating = false;
      });
    }
    state.view = 'wizard';
    state.step = 3;
    state.focusTarget = 'view-title';
    render({ scroll: true });
  }

  /* ------------------------------------------------------------------ */
  /* Form field handling                                                 */
  /* ------------------------------------------------------------------ */

  function markDirty() {
    if (!state.currentId) return;
    state.saveStatus = 'saving';
    updateChrome();
    if (state.saveTimer) window.clearTimeout(state.saveTimer);
    state.saveTimer = window.setTimeout(() => {
      state.saveTimer = null;
      state.saveStatus = 'saved';
      updateChrome();
    }, 760);
  }

  function handleFieldInput(el) {
    const field = el.dataset.field;
    const project = currentProject();
    if (!field || !project) return;
    if (field === 'topic') {
      project.topic = el.value;
      project.title = shortTitle(el.value);
      const count = document.getElementById('topic-count');
      if (count) count.textContent = `${el.value.length}/240`;
      markDirty();
    } else if (field === 'script') {
      project.script = el.value;
      if (!project.topic.trim()) project.title = shortTitle(el.value);
      markDirty();
    } else if (field === 'scene-prompt') {
      const scene = project.scenes.find(s => s.id === el.dataset.sceneId);
      if (scene) {
        scene.draft = el.value;
        markDirty();
      }
    }
  }

  function handleFieldChange(el) {
    const field = el.dataset.field;
    const project = currentProject();
    if (!field || !project) return;
    if (field === 'platform') {
      project.platform = el.value;
      project.ratio = platformInfo(el.value).ratio;
      markDirty();
    } else if (field === 'duration') {
      project.duration = Number(el.value);
      markDirty();
    } else if (field === 'tone') {
      project.tone = el.value;
      markDirty();
    } else if (field === 'mode') {
      project.mode = el.value;
      state.formErrors = {};
      markDirty();
      render({ preserveFocus: true });
    } else if (field === 'style') {
      project.style = el.value;
      markDirty();
    } else if (field === 'voiceOn') {
      project.voiceOn = el.checked;
      markDirty();
      render({ preserveFocus: true });
    } else if (field === 'voice') {
      project.voice = el.value;
      markDirty();
    } else if (field === 'captions') {
      project.captions = el.checked;
      markDirty();
    } else if (field === 'music') {
      project.music = el.value;
      markDirty();
    }
  }

  function applySuggestion(text) {
    const project = currentProject();
    if (!project) return;
    project.topic = text;
    project.title = shortTitle(text);
    const topic = document.getElementById('topic');
    if (topic) topic.value = text;
    const count = document.getElementById('topic-count');
    if (count) count.textContent = `${text.length}/240`;
    markDirty();
    if (topic) topic.focus();
  }

  function setProjectFilter(filter) {
    state.projectFilter = filter;
    renderProjectGrid();
  }

  function clearFilters() {
    state.projectFilter = 'all';
    state.projectQuery = '';
    const input = document.getElementById('project-search');
    if (input) input.value = '';
    renderProjectGrid();
    const search = document.getElementById('project-search');
    if (search) search.focus();
  }

  function handleDemoChange(el) {
    const field = el.dataset.demoField;
    if (!field) return;
    state.demo[field] = Boolean(el.checked);
    if (field === 'reduceMotion') updateReducedMotion();
    render();
  }

  function updateReducedMotion() {
    document.documentElement.classList.toggle('reduce-motion', Boolean(state.demo.reduceMotion));
  }

  /* ------------------------------------------------------------------ */
  /* Reset                                                               */
  /* ------------------------------------------------------------------ */

  function clearAllTimers() {
    if (!state) return;
    if (state.timers) {
      state.timers.forEach(id => window.clearTimeout(id));
      state.timers.clear();
    }
    if (state.saveTimer) {
      window.clearTimeout(state.saveTimer);
      state.saveTimer = null;
    }
    if (state.exportTimer) {
      window.clearTimeout(state.exportTimer);
      state.exportTimer = null;
    }
    if (state.generation && state.generation.interval) {
      window.clearInterval(state.generation.interval);
      state.generation.interval = null;
    }
    if (state.player && state.player.timer) {
      window.clearInterval(state.player.timer);
      state.player.timer = null;
    }
  }

  function resetPrototype() {
    closeModal();
    clearAllTimers();
    clearToasts();
    state = createInitialState();
    updateReducedMotion();
    render({ scroll: true });
  }

  /* ------------------------------------------------------------------ */
  /* Events                                                              */
  /* ------------------------------------------------------------------ */

  function handleAction(actionEl) {
    const action = actionEl.dataset.action;
    const sceneId = actionEl.dataset.sceneId;
    const dir = actionEl.dataset.dir;
    switch (action) {
      case 'close-modal':
        closeModal();
        break;
      case 'new-video':
        newVideo();
        break;
      case 'go-dashboard':
        goDashboard();
        break;
      case 'step1-next':
        step1Next();
        break;
      case 'step2-back':
        goStep(1);
        break;
      case 'generate-storyboard':
        startStoryboard();
        break;
      case 'view-storyboard':
        goStep(3);
        break;
      case 'retry-storyboard':
        startStoryboard();
        break;
      case 'step3-back':
        goStep(2);
        break;
      case 'generate-video':
        generateVideo();
        break;
      case 'edit-scene':
        editScene(sceneId);
        break;
      case 'save-scene':
        saveScene(sceneId);
        break;
      case 'cancel-scene':
        cancelScene(sceneId);
        break;
      case 'regen-scene':
        regenScene(sceneId);
        break;
      case 'move-scene':
        moveScene(sceneId, dir);
        break;
      case 'delete-scene':
        deleteScene(sceneId);
        break;
      case 'regen-all-scenes':
        startStoryboard();
        break;
      case 'cancel-generation':
        openCancelConfirm();
        break;
      case 'retry-generation':
        retryGeneration();
        break;
      case 'back-to-storyboard':
        backToStoryboard();
        break;
      case 'regenerate-all':
        regenerateAll();
        break;
      case 'resume-generation':
        resumeGeneration();
        break;
      case 'open-active-job':
        openActiveJob();
        break;
      case 'open-review':
        openReview();
        break;
      case 'open-export':
        openExportModal();
        break;
      case 'reroll-video':
        rerollVideo();
        break;
      case 'open-feedback':
        openFeedback();
        break;
      case 'toggle-play':
        togglePlay();
        break;
      case 'toggle-captions':
        toggleCaptions();
        break;
      case 'open-demo':
        openDemo();
        break;
      case 'open-help':
        openHelp();
        break;
      case 'retry-network':
        retryNetwork();
        break;
      case 'clear-filters':
        clearFilters();
        break;
      case 'upsell':
        showToast('原型演示：这里会跳转到套餐页。', { tone: 'info' });
        break;
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (event) {
      const modalAction = event.target.closest('[data-modal-action]');
      if (modalAction) {
        handleModalAction(modalAction.dataset.modalAction);
        return;
      }
      const action = event.target.closest('[data-action]');
      if (action) {
        handleAction(action);
        return;
      }
      const project = event.target.closest('[data-project-id]');
      if (project) {
        openProject(project.dataset.projectId);
        return;
      }
      const nav = event.target.closest('[data-nav]');
      if (nav) {
        event.preventDefault();
        navigate(nav.dataset.nav);
        return;
      }
      const filter = event.target.closest('[data-filter]');
      if (filter) {
        setProjectFilter(filter.dataset.filter);
        return;
      }
      const suggestion = event.target.closest('[data-suggestion]');
      if (suggestion) {
        applySuggestion(suggestion.dataset.suggestion);
      }
    });

    document.addEventListener('input', function (event) {
      const el = event.target;
      if (el.id === 'project-search') {
        state.projectQuery = el.value;
        renderProjectGrid();
        return;
      }
      if (el.id === 'player-range') {
        setPlayerTime(parseFloat(el.value));
        return;
      }
      if (el.dataset && el.dataset.field) {
        handleFieldInput(el);
      }
    });

    document.addEventListener('change', function (event) {
      const el = event.target;
      if (el.name === 'export-res') {
        updateExportUI();
        return;
      }
      if (el.dataset && el.dataset.demoField) {
        handleDemoChange(el);
        return;
      }
      if (el.dataset && el.dataset.field) {
        handleFieldChange(el);
      }
    });

    const modal = document.getElementById('modal');
    if (modal) {
      modal.addEventListener('close', function () {
        state.modal = { type: null, handlers: {} };
        clearExportTimer();
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */

  function init() {
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = shellHtml();
    state = createInitialState();
    bindEvents();
    updateReducedMotion();
    render();
  }

  init();
})();
