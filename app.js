if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

const I18N = {
  en: {
    subtitle: 'סֵפֶר • كِتَاب — Offline-Ready Companion',
    export_btn: 'Export (.txt)',
    offline_badge: 'Offline Ready',
    display_label: 'Display:',
    filter_both: 'Both',
    filter_jewish: 'Jewish',
    filter_islam: 'Islam',
    tab_prayer: 'Prayer & Times',
    tab_texts: 'Texts & Law',
    tab_calendar: 'Calendars',
    tab_dietary: 'Dietary & Table',
    tab_stories: 'Shared Stories',
    tab_notes: 'Notes & Bookmarks',
    welcome_title: 'Welcome to KitabSefer!',
    welcome_prompt: 'What should we call you?',
    name_placeholder: 'Enter your name...',
    save_btn: 'Save',
    skip_btn: 'Skip',
    prayer_heading: 'Daily Prayer & Times',
    gps_btn: 'Update GPS Location',
    zmanim_title: 'Halakhic Times',
    salah_title: 'Daily Prayer Schedule',
    texts_heading: 'Sacred Texts & Legal Rulings',
    search_texts: 'Search Torah, Talmud, Quran, Fiqh...',
    calendar_heading: 'Lunar & Sacred Calendars',
    dietary_heading: 'Dietary & Shared Table Rules',
    search_diet: 'Check food (e.g., meat, fish, wine, gelatin)...',
    stories_heading: 'Shared Heritage & Positive Narratives',
    notes_heading: 'Personal Notes & Saved Bookmarks',
    notes_sub: 'Saved 100% offline on your device and included when you click Export (.txt).',
    note_title_ph: 'Note title...',
    note_body_ph: 'Write your study note, prayer reminder, or recipe idea...',
    add_note_btn: 'Save Note',
    saved_notes_title: 'My Notes',
    saved_bookmarks_title: 'Bookmarked Passages & Rules'
  },
  he: {
    subtitle: 'סֵפֶר • كِتَاب — מדריך לא מקוון',
    export_btn: 'ייצוא (.txt)',
    offline_badge: 'מוכן אופליין',
    display_label: 'תצוגה:',
    filter_both: 'שניהם',
    filter_jewish: 'יהדות',
    filter_islam: 'אסלאם',
    tab_prayer: 'זמנים ותפילות',
    tab_texts: 'כתבים והלכה',
    tab_calendar: 'לוחות שנה',
    tab_dietary: 'כשרות ושולחן משותף',
    tab_stories: 'סיפורים משותפים',
    tab_notes: 'הערות וסימניות',
    welcome_title: 'ברוכים הבאים ל-KitabSefer!',
    welcome_prompt: 'איך לקרוא לך?',
    name_placeholder: 'הכנס את שמך...',
    save_btn: 'שמור',
    skip_btn: 'דלג',
    prayer_heading: 'זמני היום ותפילות',
    gps_btn: 'עדכן מיקום GPS',
    zmanim_title: 'זמני הלכה',
    salah_title: 'זמני תפילה (צלאה)',
    texts_heading: 'כתבי קודש ופסיקה',
    search_texts: 'חיפוש בתורה, תלמוד, קוראן, פיקה...',
    calendar_heading: 'לוחות שנה עברי והיג׳רי',
    dietary_heading: 'כללי תזונה ושולחן משותף',
    search_diet: 'בדוק מזון (בשר, דגים, יין, ג׳לטין)...',
    stories_heading: 'מורשת משותפת וסיפורים',
    notes_heading: 'הערות אישיות וסימניות שמורות',
    notes_sub: 'נשמר במכשירך ללא חיבור לרשת ונכלל בייצוא (.txt).',
    note_title_ph: 'כותרת ההערה...',
    note_body_ph: 'כתוב הערת לימוד, תזכורת או רעיון...',
    add_note_btn: 'שמור הערה',
    saved_notes_title: 'ההערות שלי',
    saved_bookmarks_title: 'קטעים וכללים שמורים'
  },
  ar: {
    subtitle: 'סֵפֶר • كِتَاب — رفيق بدون إنترنت',
    export_btn: 'تصدير (.txt)',
    offline_badge: 'يعمل بدون إنترنت',
    display_label: 'العرض:',
    filter_both: 'كلاهما',
    filter_jewish: 'اليهودية',
    filter_islam: 'الإسلام',
    tab_prayer: 'الصلاة والأوقات',
    tab_texts: 'النصوص والأحكام',
    tab_calendar: 'التقويم',
    tab_dietary: 'الطعام والمائدة المشتركة',
    tab_stories: 'قصص مشتركة',
    tab_notes: 'الملاحظات والمحفوظات',
    welcome_title: 'مرحباً بك في KitabSefer!',
    welcome_prompt: 'بماذا تحب أن نناديك؟',
    name_placeholder: 'أدخل اسمك...',
    save_btn: 'حفظ',
    skip_btn: 'تخطي',
    prayer_heading: 'مواقيت الصلاة والأزمنة',
    gps_btn: 'تحديث موقع GPS',
    zmanim_title: 'الأوقات الشرعية اليهودية',
    salah_title: 'مواقيت الصلاة',
    texts_heading: 'النصوص المقدسة والأحكام',
    search_texts: 'ابحث في التوراة، التلمود، القرآن، الفقه...',
    calendar_heading: 'التقويم الهجري والعبري',
    dietary_heading: 'أحكام الطعام والمائدة المشتركة',
    search_diet: 'ابحث عن طعام (لحم، سمك، جيلاتين)...',
    stories_heading: 'التراث والقصص المشتركة',
    notes_heading: 'ملاحظاتي الشخصية والمحفوظات',
    notes_sub: 'تُحفظ على جهازك بدون إنترنت وتُضاف عند التصدير (.txt).',
    note_title_ph: 'عنوان الملاحظة...',
    note_body_ph: 'اكتب ملاحظة دراسية أو تذكيراً...',
    add_note_btn: 'حفظ الملاحظة',
    saved_notes_title: 'ملاحظاتي',
    saved_bookmarks_title: 'النصوص والأحكام المحفوظة'
  }
};

const GREETINGS = {
  en: name => `Shalom & Salam, ${name}!`,
  he: name => `שלום וסלאם, ${name}!`,
  ar: name => `أهلاً وسهلاً، ${name}!`
};

let currentLang = localStorage.getItem('kitabsefer_lang') || 'en';
let DATA = { texts: [], dietary: [], stories: [], calendars: [] };
let userNotes = JSON.parse(localStorage.getItem('kitabsefer_notes') || '[]');
let userBookmarks = JSON.parse(localStorage.getItem('kitabsefer_bookmarks') || '[]');
let userStories = JSON.parse(localStorage.getItem('kitabsefer_user_stories') || '[]');
let activeTextChip = 'all';
const LIMITS = { texts: 24, dietary: 24, stories: 24, calendars: 24 };
function tField(obj, field) {
  if (currentLang === 'en') return obj[field] || '';
  return obj[`${field}_${currentLang}`] || obj[field] || '';
}

function saveStorage() {
  localStorage.setItem('kitabsefer_notes', JSON.stringify(userNotes));
  localStorage.setItem('kitabsefer_bookmarks', JSON.stringify(userBookmarks));
  localStorage.setItem('kitabsefer_user_stories', JSON.stringify(userStories));
}

function isBookmarked(id) {
  return userBookmarks.some(b => b.id === id);
}

function toggleBookmark(item) {
  const idx = userBookmarks.findIndex(b => b.id === item.id);
  if (idx > -1) {
    userBookmarks.splice(idx, 1);
  } else {
    userBookmarks.unshift(item);
  }
  saveStorage();
  renderAllLists();
}

function renderAllLists() {
  renderTexts(document.getElementById('text-search').value);
  renderDietary(document.getElementById('diet-search').value);
  renderStories(document.getElementById('story-search').value);
  renderCalendarEvents(document.getElementById('cal-search').value);
  renderBookmarks();
}

function renderUserGreeting() {
  const savedName = localStorage.getItem('kitabsefer_username');
  const skipped = localStorage.getItem('kitabsefer_name_skipped');
  const banner = document.getElementById('welcome-banner');
  const greetingEl = document.getElementById('user-greeting');

  if (savedName) {
    banner.style.display = 'none';
    const greetFn = GREETINGS[currentLang] || GREETINGS.en;
    greetingEl.textContent = `${greetFn(savedName)} ✎`;
    greetingEl.style.cursor = 'pointer';
    greetingEl.title = 'Click to edit your name';
  } else if (!skipped) {
    banner.style.display = 'flex';
    greetingEl.textContent = '';
  }
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : 'en';
  localStorage.setItem('kitabsefer_lang', currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = (currentLang === 'he' || currentLang === 'ar') ? 'rtl' : 'ltr';

  const dict = I18N[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  renderCalendars();
  renderUserGreeting();
  renderAllLists();
}

const langSelect = document.getElementById('lang-select');
langSelect.value = currentLang;
langSelect.addEventListener('change', e => applyLanguage(e.target.value));

const mainEl = document.getElementById('app-main');
const filterBtns = document.querySelectorAll('.filter-bar .filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const selected = btn.dataset.filterVal;
    mainEl.setAttribute('data-filter', selected);
    localStorage.setItem('kitabsefer_filter', selected);
  });
});

const savedFilter = localStorage.getItem('kitabsefer_filter');
if (savedFilter) {
  mainEl.setAttribute('data-filter', savedFilter);
  filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filterVal === savedFilter));
}

const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

function updatePrayerTimes(lat, lon, label) {
  const calc = SolarMath.calculateAll(new Date(), lat, lon);
  document.getElementById('location-display').textContent =
    `${label} (${lat.toFixed(3)}°, ${lon.toFixed(3)}°) — Offline Solar Math`;
  document.getElementById('mizrach-bearing').textContent = `Mizrach (Jerusalem): ${calc.mizrach}°`;
  document.getElementById('qibla-bearing').textContent = `Qibla (Mecca): ${calc.qibla}°`;

  document.getElementById('zmanim-list').innerHTML = calc.zmanim
    .map(z => `<li><span>${z.name}</span><strong>${z.time}</strong></li>`).join('');
  document.getElementById('salah-list').innerHTML = calc.salah
    .map(s => `<li><span>${s.name}</span><strong>${s.time}</strong></li>`).join('');
}

function renderCalendars() {
  const now = new Date();
  const locale = currentLang === 'he' ? 'he' : currentLang === 'ar' ? 'ar' : 'en';
  document.getElementById('hebrew-date').textContent =
    new Intl.DateTimeFormat(`${locale}-u-ca-hebrew`, { dateStyle: 'full' }).format(now);
  document.getElementById('hijri-date').textContent =
    new Intl.DateTimeFormat(`${locale}-u-ca-islamic-umalqura`, { dateStyle: 'full' }).format(now);
}

function moreBtnHtml(id, total, shown) {
  if (total <= shown) return '';
  return `<div style="grid-column:1/-1; text-align:center; margin-top:0.5rem;">
    <button id="${id}" class="action-btn">Show More (${total - shown} remaining)</button>
  </div>`;
}
function renderTexts(query = '') {
  const q = query.toLowerCase();
  const filtered = DATA.texts.filter(i => {
    const txt = tField(i, 'text');
    const law = tField(i, 'law');
    const matchesQuery = i.source.toLowerCase().includes(q) || txt.toLowerCase().includes(q) || law.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    const src = i.source.toLowerCase();
    if (activeTextChip === 'torah') return i.tradition === 'jewish' && (src.includes('torah') || src.includes('psalms') || src.includes('deuteronomy') || src.includes('leviticus') || src.includes('exodus') || src.includes('proverbs') || src.includes('micah'));
    if (activeTextChip === 'halakha') return i.tradition === 'jewish' && (src.includes('mishneh') || src.includes('pirkei') || src.includes('talmud') || src.includes('mishnah'));
    if (activeTextChip === 'quran') return i.tradition === 'islam' && src.includes('quran');
    if (activeTextChip === 'hadith') return i.tradition === 'islam' && src.includes('hadith');
    return true;
  });

  const visible = filtered.slice(0, LIMITS.texts);
  const grid = document.getElementById('texts-grid');

  grid.innerHTML = visible.map((item, idx) => {
    const saved = isBookmarked(`text-${item.source}`);
    const txt = tField(item, 'text');
    const law = tField(item, 'law');
    return `<article class="card" data-tradition="${item.tradition}">
      <div class="card-top">
        <div class="card-tag ${item.tradition}-tag">${item.source}</div>
        <button class="mini-btn ${saved ? 'saved' : ''}" data-bm-text="${idx}">${saved ? '★ Saved' : '☆ Bookmark'}</button>
      </div>
      <p class="script-line" dir="rtl">${item.script}</p>
      <p><strong>"${txt}"</strong></p>
      <p class="muted" style="margin-top:0.4rem;">${law}</p>
    </article>`;
  }).join('') + moreBtnHtml('more-texts-btn', filtered.length, LIMITS.texts);

  grid.querySelectorAll('[data-bm-text]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = visible[Number(btn.dataset.bmText)];
      toggleBookmark({ id: `text-${i.source}`, tradition: i.tradition, tag: i.source, title: tField(i, 'text'), detail: tField(i, 'law') });
    });
  });
  document.getElementById('more-texts-btn')?.addEventListener('click', () => {
    LIMITS.texts += 24;
    renderTexts(query);
  });
}

document.querySelectorAll('#text-chips [data-chip]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#text-chips [data-chip]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeTextChip = chip.dataset.chip;
    LIMITS.texts = 24;
    renderTexts(document.getElementById('text-search').value);
  });
});

function renderCalendarEvents(query = '') {
  const q = query.toLowerCase();
  const filtered = DATA.calendars.filter(c =>
    tField(c, 'name').toLowerCase().includes(q) || tField(c, 'timing').toLowerCase().includes(q) || tField(c, 'summary').toLowerCase().includes(q)
  );
  const visible = filtered.slice(0, LIMITS.calendars);
  const grid = document.getElementById('calendar-events-grid');

  grid.innerHTML = visible.map((c, idx) => {
    const saved = isBookmarked(`cal-${c.name}`);
    return `<article class="card" data-tradition="${c.tradition}">
      <div class="card-top">
        <div class="card-tag ${c.tradition}-tag">${tField(c, 'timing')}</div>
        <button class="mini-btn ${saved ? 'saved' : ''}" data-bm-cal="${idx}">${saved ? '★ Saved' : '☆ Bookmark'}</button>
      </div>
      <h3>${tField(c, 'name')}</h3>
      <p class="muted" style="margin-top:0.4rem;">${tField(c, 'summary')}</p>
    </article>`;
  }).join('') + moreBtnHtml('more-cal-btn', filtered.length, LIMITS.calendars);

  grid.querySelectorAll('[data-bm-cal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = visible[Number(btn.dataset.bmCal)];
      toggleBookmark({ id: `cal-${c.name}`, tradition: c.tradition, tag: tField(c, 'timing'), title: tField(c, 'name'), detail: tField(c, 'summary') });
    });
  });
  document.getElementById('more-cal-btn')?.addEventListener('click', () => {
    LIMITS.calendars += 24;
    renderCalendarEvents(query);
  });
}

function renderDietary(query = '') {
  const q = query.toLowerCase();
  const filtered = DATA.dietary.filter(d =>
    tField(d, 'topic').toLowerCase().includes(q) || tField(d, 'rule').toLowerCase().includes(q) || tField(d, 'shared').toLowerCase().includes(q)
  );
  const visible = filtered.slice(0, LIMITS.dietary);
  const grid = document.getElementById('dietary-grid');

  grid.innerHTML = visible.map((d, idx) => {
    const saved = isBookmarked(`diet-${d.topic}`);
    const sharedTxt = tField(d, 'shared');
    return `<article class="card" data-tradition="${d.tradition}">
      <div class="card-top">
        <div class="card-tag ${d.tradition}-tag">${d.badge}</div>
        <button class="mini-btn ${saved ? 'saved' : ''}" data-bm-diet="${idx}">${saved ? '★ Saved' : '☆ Bookmark'}</button>
      </div>
      <h3>${tField(d, 'topic')}</h3>
      <p style="margin-top:0.4rem;">${tField(d, 'rule')}</p>
      ${sharedTxt ? `<p class="muted" style="margin-top:0.5rem;"><strong>Shared Table:</strong> ${sharedTxt}</p>` : ''}
    </article>`;
  }).join('') + moreBtnHtml('more-diet-btn', filtered.length, LIMITS.dietary);

  grid.querySelectorAll('[data-bm-diet]').forEach(btn => {
    btn.addEventListener('click', () => {
      const d = visible[Number(btn.dataset.bmDiet)];
      toggleBookmark({ id: `diet-${d.topic}`, tradition: d.tradition, tag: d.badge, title: tField(d, 'topic'), detail: tField(d, 'rule') });
    });
  });
  document.getElementById('more-diet-btn')?.addEventListener('click', () => {
    LIMITS.dietary += 24;
    renderDietary(query);
  });
}
function renderStories(query = '') {
  const q = query.toLowerCase();
  const custom = userStories.map((s, realIdx) => ({ ...s, isUser: true, realIdx }))
    .filter(s => s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q));
  const builtIn = DATA.stories.map((s, realIdx) => ({ ...s, isUser: false, realIdx }))
    .filter(s => tField(s, 'title').toLowerCase().includes(q) || tField(s, 'summary').toLowerCase().includes(q));
  const combined = [...custom, ...builtIn];
  const visible = combined.slice(0, LIMITS.stories);
  const grid = document.getElementById('stories-grid');

  grid.innerHTML = visible.map((s, idx) => {
    const saved = isBookmarked(`story-${s.title}`);
    const label = s.isUser ? `Community Story • ${s.author || 'Guest'}` : 'Shared Heritage';
    const title = s.isUser ? s.title : tField(s, 'title');
    const summary = s.isUser ? s.summary : tField(s, 'summary');
    return `<article class="card" data-tradition="${s.tradition}">
      <div class="card-top">
        <div class="card-tag ${s.tradition}-tag">${label}</div>
        <div style="display:flex; gap:0.4rem;">
          <button class="mini-btn ${saved ? 'saved' : ''}" data-bm-story="${idx}">${saved ? '★ Saved' : '☆ Bookmark'}</button>
          ${s.isUser ? `<button class="mini-btn delete-btn" data-del-story="${s.realIdx}">Delete</button>` : ''}
        </div>
      </div>
      <h3>${title}</h3>
      <p style="margin-top:0.4rem; white-space:pre-wrap;">${summary}</p>
    </article>`;
  }).join('') + moreBtnHtml('more-stories-btn', combined.length, LIMITS.stories);

  grid.querySelectorAll('[data-bm-story]').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = visible[Number(btn.dataset.bmStory)];
      toggleBookmark({ id: `story-${s.title}`, tradition: s.tradition, tag: 'Story', title: s.isUser ? s.title : tField(s, 'title'), detail: s.isUser ? s.summary : tField(s, 'summary') });
    });
  });
  grid.querySelectorAll('[data-del-story]').forEach(btn => {
    btn.addEventListener('click', () => {
      userStories.splice(Number(btn.dataset.delStory), 1);
      saveStorage();
      renderStories(query);
    });
  });
  document.getElementById('more-stories-btn')?.addEventListener('click', () => {
    LIMITS.stories += 24;
    renderStories(query);
  });
}

function renderNotes() {
  const grid = document.getElementById('notes-grid');
  if (userNotes.length === 0) {
    grid.innerHTML = '<p class="muted">No personal notes yet. Use the box above to add one.</p>';
    return;
  }
  grid.innerHTML = userNotes.map((n, idx) => `
    <article class="card" data-tradition="${n.tradition}">
      <div class="card-top">
        <div class="card-tag ${n.tradition}-tag">${n.tradition.toUpperCase()} • ${n.date}</div>
        <button class="mini-btn delete-btn" data-del-note="${idx}">Delete</button>
      </div>
      <h3>${n.title}</h3>
      <p style="margin-top:0.4rem; white-space:pre-wrap;">${n.body}</p>
    </article>
  `).join('');

  grid.querySelectorAll('[data-del-note]').forEach(btn => {
    btn.addEventListener('click', () => {
      userNotes.splice(Number(btn.dataset.delNote), 1);
      saveStorage();
      renderNotes();
    });
  });
}

function renderBookmarks() {
  const grid = document.getElementById('bookmarks-grid');
  if (userBookmarks.length === 0) {
    grid.innerHTML = '<p class="muted">Tap "☆ Bookmark" on any card to save it here.</p>';
    return;
  }
  grid.innerHTML = userBookmarks.map((b, idx) => `
    <article class="card" data-tradition="${b.tradition}">
      <div class="card-top">
        <div class="card-tag ${b.tradition}-tag">${b.tag}</div>
        <button class="mini-btn delete-btn" data-del-bm="${idx}">Remove</button>
      </div>
      <h3>${b.title}</h3>
      <p class="muted" style="margin-top:0.4rem;">${b.detail}</p>
    </article>
  `).join('');

  grid.querySelectorAll('[data-del-bm]').forEach(btn => {
    btn.addEventListener('click', () => {
      userBookmarks.splice(Number(btn.dataset.delBm), 1);
      saveStorage();
      renderAllLists();
    });
  });
}

function exportAllDataToText() {
  const userName = localStorage.getItem('kitabsefer_username') || 'Guest';
  const lines = [
    '====================================',
    'KITABSEFER — OFFLINE DATA EXPORT',
    `Prepared for: ${userName}`,
    `Generated: ${new Date().toLocaleString()}`,
    '====================================\n',
    '[MY PERSONAL NOTES]',
    ...(userNotes.length ? userNotes.map(n => `- [${n.tradition.toUpperCase()} | ${n.date}] ${n.title}: ${n.body}`) : ['None']),
    '\n[MY POSTED STORIES]',
    ...(userStories.length ? userStories.map(s => `- [${s.tradition.toUpperCase()}] ${s.title}: ${s.summary}`) : ['None']),
    '\n[SAVED BOOKMARKS]',
    ...(userBookmarks.length ? userBookmarks.map(b => `- (${b.tag}) ${b.title}: ${b.detail}`) : ['None'])
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kitabsefer-export-${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById('post-story-btn').addEventListener('click', () => {
  const titleEl = document.getElementById('story-title-input');
  const bodyEl = document.getElementById('story-body-input');
  const tradition = document.getElementById('story-tradition-input').value;
  if (!titleEl.value.trim() || !bodyEl.value.trim()) return;
  userStories.unshift({
    title: titleEl.value.trim(),
    summary: bodyEl.value.trim(),
    tradition,
    author: localStorage.getItem('kitabsefer_username') || 'Guest',
    date: new Date().toLocaleDateString()
  });
  saveStorage();
  titleEl.value = '';
  bodyEl.value = '';
  renderStories(document.getElementById('story-search').value);
});

document.getElementById('add-note-btn').addEventListener('click', () => {
  const titleEl = document.getElementById('note-title');
  const bodyEl = document.getElementById('note-body');
  const tradition = document.getElementById('note-tradition').value;
  if (!bodyEl.value.trim()) return;
  userNotes.unshift({ title: titleEl.value.trim() || 'Untitled Note', body: bodyEl.value.trim(), tradition, date: new Date().toLocaleDateString() });
  saveStorage();
  titleEl.value = '';
  bodyEl.value = '';
  renderNotes();
});

document.getElementById('save-name-btn').addEventListener('click', () => {
  const val = document.getElementById('user-name-input').value.trim();
  if (!val) return;
  localStorage.setItem('kitabsefer_username', val);
  renderUserGreeting();
});

document.getElementById('skip-name-btn').addEventListener('click', () => {
  localStorage.setItem('kitabsefer_name_skipped', 'true');
  document.getElementById('welcome-banner').style.display = 'none';
});

document.getElementById('user-greeting').addEventListener('click', () => {
  document.getElementById('welcome-banner').style.display = 'flex';
  document.getElementById('user-name-input').value = localStorage.getItem('kitabsefer_username') || '';
});

document.getElementById('text-search').addEventListener('input', e => { LIMITS.texts = 24; renderTexts(e.target.value); });
document.getElementById('cal-search').addEventListener('input', e => { LIMITS.calendars = 24; renderCalendarEvents(e.target.value); });
document.getElementById('diet-search').addEventListener('input', e => { LIMITS.dietary = 24; renderDietary(e.target.value); });
document.getElementById('story-search').addEventListener('input', e => { LIMITS.stories = 24; renderStories(e.target.value); });
document.getElementById('export-txt-btn').addEventListener('click', exportAllDataToText);

document.getElementById('locate-btn').addEventListener('click', () => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    localStorage.setItem('kitabsefer_coords', JSON.stringify({ lat: latitude, lon: longitude }));
    updatePrayerTimes(latitude, longitude, 'Saved GPS Location');
  });
});

const savedCoords = JSON.parse(localStorage.getItem('kitabsefer_coords') || 'null');
updatePrayerTimes(savedCoords ? savedCoords.lat : 42.0987, savedCoords ? savedCoords.lon : -75.9180, savedCoords ? 'Saved GPS Location' : 'Binghamton, NY');

applyLanguage(currentLang);
renderNotes();
renderBookmarks();

let userZip = localStorage.getItem('kitabsefer_zip') || '13901';

function renderWorshipFooter() {
  const grid = document.getElementById('worship-grid');
  const label = document.getElementById('active-zip-label');
  if (!grid || !DATA.worship) return;

  const prefix = userZip.slice(0, 3);
  if (label) label.textContent = `(Area: ${userZip})`;

  const localMatches = DATA.worship.filter(w => w.zipPrefix === prefix || w.zip === userZip);
  const fallback = DATA.worship.filter(w => w.zipPrefix === 'default');
  const list = localMatches.length > 0 ? [...localMatches, ...fallback] : fallback;

  grid.innerHTML = list.map(w => `
    <article class="card" data-tradition="${w.tradition}">
      <div class="card-top">
        <div class="card-tag ${w.tradition}-tag">${w.tradition === 'both' ? 'Sponsored Spot' : w.tradition.toUpperCase()}</div>
        <span class="muted" style="font-size:0.75rem;">Zip ${w.zipPrefix === 'default' ? 'All' : w.zipPrefix + 'xx'}</span>
      </div>
      <h3>${w.name}</h3>
      <p style="margin-top:0.35rem; font-size:0.9rem;">${w.serviceTimes}</p>
      <p class="muted" style="margin-top:0.25rem;">${w.address}</p>
      ${w.url ? `<a href="${w.url}" target="_blank" rel="noopener" class="worship-link">Visit / Service Info →</a>` : ''}
    </article>
  `).join('');
}

document.getElementById('save-zip-btn')?.addEventListener('click', () => {
  const val = document.getElementById('zip-input').value.trim().replace(/\D/g, '').slice(0, 5);
  if (val.length < 3) return;
  userZip = val;
  localStorage.setItem('kitabsefer_zip', userZip);
  renderWorshipFooter();
});

const zipInputEl = document.getElementById('zip-input');
if (zipInputEl) zipInputEl.value = userZip;

Promise.all([
  fetch('./data/texts.json').then(r => r.json()),
  fetch('./data/dietary.json').then(r => r.json()),
  fetch('./data/stories.json').then(r => r.json()),
  fetch('./data/calendars.json').then(r => r.json()).catch(() => []),
  fetch('./data/worship.json').then(r => r.json()).catch(() => [])
]).then(([texts, dietary, stories, calendars, worship]) => {
  DATA = { texts, dietary, stories, calendars, worship };
  renderAllLists();
  renderWorshipFooter();
}).catch(err => console.error('Offline data load error:', err));
