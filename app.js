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
    prayer_heading: 'Daily Prayer & Times',
    gps_btn: 'Update GPS Location',
    zmanim_title: 'Halakhic Times',
    salah_title: 'Daily Prayer Schedule',
    texts_heading: 'Sacred Texts & Legal Rulings',
    search_texts: 'Search Torah, Talmud, Quran, Fiqh...',
    calendar_heading: 'Lunar & Sacred Calendars',
    dietary_heading: 'Dietary & Shared Table Rules',
    search_diet: 'Check food (e.g., meat, fish, wine, gelatin)...',
    stories_heading: 'Shared Heritage & Positive Narratives'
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
    prayer_heading: 'זמני היום ותפילות',
    gps_btn: 'עדכן מיקום GPS',
    zmanim_title: 'זמני הלכה',
    salah_title: 'זמני תפילה (צלאה)',
    texts_heading: 'כתבי קודש ופסיקה',
    search_texts: 'חיפוש בתורה, תלמוד, קוראן, פיקה...',
    calendar_heading: 'לוחות שנה עברי והיג׳רי',
    dietary_heading: 'כללי תזונה ושולחן משותף',
    search_diet: 'בדוק מזון (בשר, דגים, יין, ג׳לטין)...',
    stories_heading: 'מורשת משותפת וסיפורים'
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
    prayer_heading: 'مواقيت الصلاة والأزمنة',
    gps_btn: 'تحديث موقع GPS',
    zmanim_title: 'الأوقات الشرعية اليهودية',
    salah_title: 'مواقيت الصلاة',
    texts_heading: 'النصوص المقدسة والأحكام',
    search_texts: 'ابحث في التوراة، التلمود، القرآن، الفقه...',
    calendar_heading: 'التقويم الهجري والعبري',
    dietary_heading: 'أحكام الطعام والمائدة المشتركة',
    search_diet: 'ابحث عن طعام (لحم، سمك، جيلاتين)...',
    stories_heading: 'التراث والقصص المشتركة'
  }
};

let currentLang = localStorage.getItem('kitabsefer_lang') || 'en';
let DATA = { texts: [], dietary: [], stories: [] };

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
}

const langSelect = document.getElementById('lang-select');
langSelect.value = currentLang;
langSelect.addEventListener('change', e => applyLanguage(e.target.value));

const mainEl = document.getElementById('app-main');
const filterBtns = document.querySelectorAll('.filter-btn');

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

function renderTexts(query = '') {
  const q = query.toLowerCase();
  const filtered = DATA.texts.filter(item =>
    item.source.toLowerCase().includes(q) ||
    item.text.toLowerCase().includes(q) ||
    item.law.toLowerCase().includes(q)
  );
  document.getElementById('texts-grid').innerHTML = filtered.map(item => `
    <article class="card" data-tradition="${item.tradition}">
      <div class="card-tag ${item.tradition}-tag">${item.source}</div>
      <p class="script-line" dir="rtl">${item.script}</p>
      <p><strong>"${item.text}"</strong></p>
      <p class="muted" style="margin-top:0.4rem;">${item.law}</p>
    </article>
  `).join('');
}

function renderDietary(query = '') {
  const q = query.toLowerCase();
  const filtered = DATA.dietary.filter(d =>
    d.topic.toLowerCase().includes(q) ||
    d.rule.toLowerCase().includes(q) ||
    (d.shared && d.shared.toLowerCase().includes(q))
  );
  document.getElementById('dietary-grid').innerHTML = filtered.map(d => `
    <article class="card" data-tradition="${d.tradition}">
      <div class="card-tag ${d.tradition}-tag">${d.badge}</div>
      <h3>${d.topic}</h3>
      <p style="margin-top:0.4rem;">${d.rule}</p>
      ${d.shared ? `<p class="muted" style="margin-top:0.5rem;"><strong>Shared Table:</strong> ${d.shared}</p>` : ''}
    </article>
  `).join('');
}

function renderStories() {
  document.getElementById('stories-grid').innerHTML = DATA.stories.map(s => `
    <article class="card" data-tradition="${s.tradition}">
      <div class="card-tag both-tag">Shared Heritage</div>
      <h3>${s.title}</h3>
      <p style="margin-top:0.4rem;">${s.summary}</p>
    </article>
  `).join('');
}

function exportAllDataToText() {
  const lines = [
    '====================================',
    'KITABSEFER — OFFLINE DATA EXPORT',
    `Generated: ${new Date().toLocaleString()}`,
    '====================================\n',
    `Active Filter: ${(localStorage.getItem('kitabsefer_filter') || 'both').toUpperCase()}`,
    `Language: ${currentLang.toUpperCase()}`,
    `Location: ${localStorage.getItem('kitabsefer_coords') || 'Binghamton, NY (Default)'}\n`,
    '[SACRED TEXTS & LAW]'
  ];

  DATA.texts.forEach(item => {
    lines.push(`- (${item.tradition.toUpperCase()}) ${item.source}`);
    lines.push(`  Original: ${item.script}`);
    lines.push(`  Translation: "${item.text}"`);
    lines.push(`  Note: ${item.law}\n`);
  });

  lines.push('[DIETARY & SHARED TABLE RULES]');
  DATA.dietary.forEach(d => {
    lines.push(`- [${d.badge}] ${d.topic}: ${d.rule}`);
    if (d.shared) lines.push(`  Shared Table: ${d.shared}`);
  });

  lines.push('\n[SHARED STORIES]');
  DATA.stories.forEach(s => {
    lines.push(`- ${s.title}: ${s.summary}`);
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kitabsefer-export-${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

document.getElementById('text-search').addEventListener('input', e => renderTexts(e.target.value));
document.getElementById('diet-search').addEventListener('input', e => renderDietary(e.target.value));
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
if (savedCoords) {
  updatePrayerTimes(savedCoords.lat, savedCoords.lon, 'Saved GPS Location');
} else {
  updatePrayerTimes(42.0987, -75.9180, 'Binghamton, NY');
}

applyLanguage(currentLang);

Promise.all([
  fetch('./data/texts.json').then(r => r.json()),
  fetch('./data/dietary.json').then(r => r.json()),
  fetch('./data/stories.json').then(r => r.json())
]).then(([texts, dietary, stories]) => {
  DATA = { texts, dietary, stories };
  renderTexts();
  renderDietary();
  renderStories();
}).catch(err => console.error('Offline data load error:', err));
