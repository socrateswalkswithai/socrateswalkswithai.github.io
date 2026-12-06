/* Localise only the preview interface. The original EPUB text remains untouched. */
(function () {
  'use strict';
  var key = 'swai:i18n:language';
  var query = new URLSearchParams(location.search);
  var hash = new URLSearchParams(location.hash.slice(1));
  var saved = ''; try { saved = sessionStorage.getItem(key) || ''; } catch (_) {}
  function valid(lang) { return lang === 'en' || lang === 'el'; }
  var requested = hash.get('lang') || query.get('lang');
  var initial = valid(requested) ? requested : valid(saved) ? saved : /^el(?:-|$)/i.test(navigator.language || '') ? 'el' : 'en';
  function setLanguage(lang, userAction) {
    document.documentElement.lang = lang;
    try { sessionStorage.setItem(key, lang); } catch (_) {}
    var articles = Array.from(document.querySelectorAll('[data-preview-lang]'));
    var active = articles.find(function (a) { return a.dataset.previewLang === lang; }) || articles[0];
    articles.forEach(function (a) { a.hidden = a !== active; });
    document.querySelectorAll('[data-preview-en][data-preview-el]').forEach(function (el) {
      var value = el.getAttribute('data-preview-' + lang);
      if (el.getAttribute('role') === 'group') el.setAttribute('aria-label', value);
      else el.textContent = value;
    });
    document.querySelectorAll('.preview-language-switch button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    document.querySelectorAll('[data-preview-back]').forEach(function (a) { a.href = 'index.html?lang=' + lang; });

    if (userAction) {
      var url = new URL(location.href); url.searchParams.set('lang', lang); url.hash = '';
      try { history.replaceState(history.state, '', url.href); } catch (_) {}
      window.scrollTo(0, 0);
    } else if (hash.has('lang')) {
      // The site's shared engine uses #lang; retain it in the query so footnote anchors work normally.
      var url = new URL(location.href); url.searchParams.set('lang', lang); url.hash = '';
      try { history.replaceState(history.state, '', url.href); } catch (_) {}
    }
  }
  document.querySelectorAll('.preview-language-switch button').forEach(function (b) { b.addEventListener('click', function () { setLanguage(b.dataset.lang, true); }); });
  setLanguage(initial, false);
})();
