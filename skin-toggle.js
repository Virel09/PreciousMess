(function () {
  const storageKey = 'precious-mess-skin';
  const actions = document.querySelector('.topbar-actions');
  if (!actions) return;

  let styleLink = document.querySelector('link[href$="aero-skin.css"]');
  const startsWithAero = Boolean(styleLink);
  if (!styleLink) {
    styleLink = document.createElement('link');
    styleLink.rel = 'stylesheet';
    styleLink.href = 'aero-skin.css';
    styleLink.disabled = true;
    document.head.appendChild(styleLink);
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tool-btn skin-switch-btn';
  button.textContent = '皮肤';
  button.style.whiteSpace = 'nowrap';
  button.setAttribute('aria-label', '打开皮肤选择');
  button.title = '选择皮肤';
  actions.insertBefore(button, actions.querySelector('.diamond-btn'));

  if (!actions.querySelector('.xp-caption-controls')) {
    const captionControls = document.createElement('div');
    captionControls.className = 'xp-caption-controls';
    captionControls.setAttribute('aria-hidden', 'true');
    captionControls.innerHTML = '<span class="xp-caption-button xp-caption-minimize"></span><span class="xp-caption-button xp-caption-maximize"></span>';
    actions.appendChild(captionControls);
  }

  let savedSkin = null;
  try {
    savedSkin = localStorage.getItem(storageKey);
  } catch (error) {
    savedSkin = null;
  }

  const savedSkinAliases = { default: 'black', aero: 'y2k' };
  let selectedSkin = savedSkinAliases[savedSkin] || savedSkin;
  if (!['black', 'white', 'y2k'].includes(selectedSkin)) {
    selectedSkin = startsWithAero ? 'y2k' : 'black';
  }

  const whiteSkin = document.createElement('style');
  whiteSkin.id = 'white-skin-styles';
  whiteSkin.textContent = `
    :root {
      --bg:#f3f5f7;
      --grid-line:#e2e6eb;
      --surface:#ffffff;
      --surface-2:#f7f8fa;
      --surface-3:#eceff2;
      --surface-hover:#e7ebef;
      --line:#d3d8df;
      --line-soft:#e5e8ec;
      --text:#434952;
      --text-bright:#14181e;
      --text-dim:#626a74;
      --text-weak:#818a96;
      --accent:#8b1a1a;
      --accent-bright:#c23434;
      --accent-soft:rgba(139,26,26,.10);
      --topbar-bg:rgba(255,255,255,.92);
      --shadow:0 12px 32px rgba(30,40,52,.12);
      --card-shadow:0 1px 5px rgba(30,40,52,.08);
    }
    html[data-skin="white"] { background:#f3f5f7 !important; }
    html[data-skin="white"] body {
      color:var(--text) !important;
      background:#f3f5f7 !important;
      background-image:none !important;
    }
    html[data-skin="white"] .topbar,
    html[data-skin="white"] .sidebar,
    html[data-skin="white"] .bottom-nav,
    html[data-skin="white"] .bottomnav,
    html[data-skin="white"] .card,
    html[data-skin="white"] .content-card,
    html[data-skin="white"] .panel-box,
    html[data-skin="white"] .post,
    html[data-skin="white"] .note,
    html[data-skin="white"] .message-block,
    html[data-skin="white"] .live-box,
    html[data-skin="white"] .unified-player,
    html[data-skin="white"] .forum-post,
    html[data-skin="white"] .contact-card {
      color:var(--text) !important;
      background-color:var(--surface) !important;
      border-color:var(--line) !important;
    }
    html[data-skin="white"] ::selection { background:#f0caca; color:#351010; }
  `;
  document.head.appendChild(whiteSkin);

  const dialog = document.createElement('dialog');
  dialog.className = 'skin-picker';
  dialog.setAttribute('aria-labelledby', 'skin-picker-title');
  dialog.innerHTML = `
    <div class="skin-picker-head">
      <h2 id="skin-picker-title">选择皮肤</h2>
      <button class="skin-picker-close" type="button" aria-label="关闭">关闭</button>
    </div>
    <div class="skin-picker-options" role="group" aria-label="皮肤选项">
      <button class="skin-option" type="button" data-skin-option="black" aria-pressed="false">
        <span class="skin-preview skin-preview-black" aria-hidden="true"></span>
        <span class="skin-option-name">黑色</span>
        <span class="skin-option-detail">暗色原版</span>
      </button>
      <button class="skin-option" type="button" data-skin-option="white" aria-pressed="false">
        <span class="skin-preview skin-preview-white" aria-hidden="true"></span>
        <span class="skin-option-name">白色</span>
        <span class="skin-option-detail">明亮简洁</span>
      </button>
      <button class="skin-option" type="button" data-skin-option="y2k" aria-pressed="false">
        <span class="skin-preview skin-preview-y2k" aria-hidden="true"></span>
        <span class="skin-option-name">Y2K</span>
        <span class="skin-option-detail">Aero 皮肤 2</span>
      </button>
    </div>
  `;

  const pickerStyles = document.createElement('style');
  pickerStyles.textContent = `
    .skin-picker {
      width:min(440px,calc(100vw - 32px));
      max-width:none;
      padding:20px;
      border:1px solid #d7dce2;
      border-radius:12px;
      color:#20252c;
      background:#fff;
      box-shadow:0 24px 70px rgba(0,0,0,.28);
      font:14px/1.45 "Segoe UI","Microsoft YaHei",sans-serif;
    }
    .skin-picker::backdrop { background:rgba(8,12,18,.58);backdrop-filter:blur(4px); }
    .skin-picker-head { display:flex;align-items:center;justify-content:space-between;margin-bottom:18px; }
    .skin-picker-head h2 { margin:0;font-size:18px;font-weight:650; }
    .skin-picker-close { border:1px solid #d7dce2;border-radius:6px;padding:6px 10px;color:#444;background:#f7f8fa;cursor:pointer; }
    .skin-picker-options { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px; }
    .skin-option { min-width:0;padding:9px;border:1px solid #d7dce2;border-radius:8px;color:#252a31;background:#fff;text-align:left;cursor:pointer; }
    .skin-option:hover { border-color:#8795a5;background:#f7f9fb; }
    .skin-option[aria-pressed="true"] { border-color:#2672c9;box-shadow:0 0 0 2px rgba(38,114,201,.18); }
    .skin-preview { display:block;width:100%;aspect-ratio:1.55;border:1px solid rgba(0,0,0,.12);border-radius:5px;margin-bottom:9px; }
    .skin-preview-black { background:linear-gradient(135deg,#111214 0 68%,#8b1a1a 68%); }
    .skin-preview-white { background:linear-gradient(135deg,#fff 0 68%,#c23434 68%); }
    .skin-preview-y2k { background:linear-gradient(160deg,#b9ddff 0 38%,#3181e9 39% 60%,#82bd4d 61%); }
    .skin-option-name,.skin-option-detail { display:block;overflow-wrap:anywhere; }
    .skin-option-name { font-weight:650; }
    .skin-option-detail { margin-top:2px;color:#68717c;font-size:11px; }
    @media(max-width:380px) { .skin-picker { padding:16px; } .skin-option { padding:7px; } .skin-option-detail { font-size:10px; } }
  `;
  document.head.appendChild(pickerStyles);
  document.body.appendChild(dialog);

  const optionButtons = Array.from(dialog.querySelectorAll('[data-skin-option]'));
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applySkin(skin, persist) {
    selectedSkin = skin;
    styleLink.disabled = skin !== 'y2k';
    whiteSkin.disabled = skin !== 'white';
    document.documentElement.dataset.skin = skin;
    optionButtons.forEach(function (option) {
      option.setAttribute('aria-pressed', String(option.dataset.skinOption === skin));
    });
    if (themeColor) {
      themeColor.content = skin === 'y2k' ? '#1f6fd0' : skin === 'white' ? '#f3f5f7' : '#0a0a0b';
    }
    if (persist) {
      try {
        localStorage.setItem(storageKey, skin);
      } catch (error) {
        return;
      }
    }
  }

  applySkin(selectedSkin, false);

  button.addEventListener('click', function () {
    dialog.showModal();
  });

  dialog.querySelector('.skin-picker-close').addEventListener('click', function () {
    dialog.close();
  });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    button.focus();
  });

  optionButtons.forEach(function (option) {
    option.addEventListener('click', function () {
      applySkin(option.dataset.skinOption, true);
      dialog.close();
    });
  });
})();