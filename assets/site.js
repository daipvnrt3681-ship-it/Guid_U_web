// Guide U 共通スクリプト（日英切り替え + リンク先の設定）
// 各ページで window.I18N_EN を定義した後に読み込むこと

// 全ページ共通の英語（ページごとの英語は各HTMLの I18N_EN）
const EN = Object.assign({
  nav_student: "For Students", nav_parent: "For Parents", nav_mentor: "For Mentors", nav_faq: "Q&A",
  nav_apply: "Apply", apply: "Join the beta", beta: "Beta",
  m_apply: "Apply to be a mentor",
  l_terms: "Terms of Service", l_privacy: "Privacy Policy", l_tokusho: "Commercial Transactions Act notice",
  l_booking: "Booking, cancellation & refunds", l_contact: "Contact us",
  f_c: "© 2026 Guide U | Operated by the Guide U Team",
}, window.I18N_EN || {});

// 日本語原文を保持
document.querySelectorAll('[data-i18n]').forEach(el => { el.dataset.ja = el.innerHTML; });

let lang = 'ja';
try { lang = localStorage.getItem('gu_lang') || 'ja'; } catch (e) {}

function applyLang() {
  document.documentElement.lang = lang;
  document.getElementById('langToggle').textContent = lang === 'ja' ? 'EN' : '日本語';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = lang === 'ja' ? el.dataset.ja : (EN[el.dataset.i18n] ?? el.dataset.ja);
  });
}
function toggleLang() {
  lang = lang === 'ja' ? 'en' : 'ja';
  try { localStorage.setItem('gu_lang', lang); } catch (e) {}
  applyLang();
}

// data-form="..." の要素に CONFIG のURLを設定
const LINKS = {
  apply: CONFIG.FORM_APPLY,
  mentor: CONFIG.FORM_MENTOR,
  qa: CONFIG.FORM_QA,
  instagram: CONFIG.INSTAGRAM,
  ...CONFIG.LEGAL,
};
document.querySelectorAll('[data-form]').forEach(el => {
  const url = LINKS[el.dataset.form];
  if (!url) return;
  el.href = url;
  el.target = '_blank';
  el.rel = 'noopener';
});

applyLang();
