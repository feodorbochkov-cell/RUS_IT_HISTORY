// RUS_IT — shared header/footer injection + interactivity
// Works on file:// (no fetch). Inject by data-include attribute.

(function () {
  // Determine path prefix from the script's own src (robust on file:// too).
  // Script is loaded as either "assets/js/main.js" (root) or "../assets/js/main.js" (one level deep).
  const scriptEl = document.currentScript || Array.from(document.scripts).find(s => /main\.js/.test(s.src));
  const scriptSrc = scriptEl ? scriptEl.getAttribute('src') || '' : '';
  const upCount = (scriptSrc.match(/\.\.\//g) || []).length;
  const prefix = '../'.repeat(upCount);

  // Section detection for active link highlighting.
  const path = window.location.pathname.replace(/\\/g, '/');
  const knownDirs = ['eras', 'cases', 'media', 'students', 'partners', 'contacts'];
  const currentDir = knownDirs.find(d => path.includes('/' + d + '/'));

  const navItems = [
    { href: 'index.html', label: 'Главная' },
    { href: 'eras/index.html', label: 'Эпохи и рынки' },
    { href: 'cases/index.html', label: 'Кейсы' },
    { href: 'media/index.html', label: 'Медиа' },
    { href: 'students/index.html', label: 'Студентам' },
    { href: 'partners/index.html', label: 'Партнёрам' },
    { href: 'contacts/index.html', label: 'Контакты' }
  ];

  const activeSection = currentDir ? currentDir + '/index.html' : 'index.html';

  const headerHTML = `
    <header class="site-header">
      <div class="site-header__inner">
        <a href="${prefix}index.html" class="logo">
          <span class="logo__mark">▍</span>RUS_IT
        </a>
        <button class="burger" aria-label="Меню" onclick="document.querySelector('.nav').classList.toggle('open')">☰</button>
        <nav class="nav">
          ${navItems.map(item => `
            <a href="${prefix}${item.href}" ${item.href === activeSection ? 'class="active"' : ''}>${item.label}</a>
          `).join('')}
          <a href="${prefix}contacts/index.html#subscribe" class="nav__cta">Подписаться</a>
        </nav>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="site-footer__grid">
        <div class="site-footer__about">
          <div class="logo"><span class="logo__mark">▍</span>RUS_IT</div>
          <p>Образовательная платформа об истории российского бизнеса и IT-рынка. 200 лет историй, циклов и уроков — для тех, кто строит сегодня.</p>
        </div>
        <div>
          <h4>Разделы</h4>
          <a href="${prefix}eras/index.html">Эпохи и рынки</a>
          <a href="${prefix}cases/index.html">Кейсы</a>
          <a href="${prefix}media/index.html">Медиа</a>
          <a href="${prefix}students/index.html">Студентам</a>
        </div>
        <div>
          <h4>Сообщество</h4>
          <a href="#">Telegram-канал</a>
          <a href="#">Telegram-чат</a>
          <a href="#">ВКонтакте</a>
          <a href="#">YouTube</a>
        </div>
        <div>
          <h4>Партнёрам</h4>
          <a href="${prefix}partners/index.html">Сотрудничество</a>
          <a href="${prefix}contacts/index.html">Контакты</a>
        </div>
      </div>
      <div class="site-footer__bottom">
        <span>© 2026 RUS_IT. Все права защищены.</span>
        <span>Версия 1.0 — MVP</span>
      </div>
    </footer>
  `;

  // Inject
  document.addEventListener('DOMContentLoaded', () => {
    const headerSlot = document.querySelector('[data-header]');
    const footerSlot = document.querySelector('[data-footer]');
    if (headerSlot) headerSlot.outerHTML = headerHTML;
    if (footerSlot) footerSlot.outerHTML = footerHTML;
  });

  // Filter interactivity (case grid)
  document.addEventListener('click', (e) => {
    if (!e.target.matches('.filter[data-filter]')) return;
    const group = e.target.closest('.filters');
    const value = e.target.dataset.filter;
    group.querySelectorAll('.filter').forEach(f => f.classList.toggle('active', f === e.target));
    const grid = document.querySelector('[data-filterable]');
    if (!grid) return;
    grid.querySelectorAll('[data-tags]').forEach(card => {
      const tags = card.dataset.tags.split(',');
      card.style.display = (value === 'all' || tags.includes(value)) ? '' : 'none';
    });
  });
})();
