export function renderShell(): HTMLElement {
  const template = document.createElement("template");
  const markup = [
    '<div class="app-shell">',
    '  <header class="app-header">',
    '    <div class="brand" aria-label="MarenTV">',
    '      <span class="brand-mark" aria-hidden="true">M</span>',
    '      <span class="brand-name">Maren<span>TV</span></span>',
    "    </div>",
    '    <nav class="primary-nav" aria-label="Ana gezinme">',
    '      <button class="nav-item is-active" type="button" aria-current="page" data-focusable="true" data-focus-primary data-focus-group="primary-nav" data-focus-row="nav" data-focus-column="0" data-module="home" data-message="MarenTV M1 ana ekranı aktif.">Ana Sayfa</button>',
    '      <button class="nav-item" type="button" data-focusable="true" data-focus-group="primary-nav" data-focus-row="nav" data-focus-column="1" data-module="live" data-message="Canlı TV bölümü sonraki geliştirme aşamalarında ele alınacak. Bu M1 sürümünde yayın açılmaz.">Canlı TV</button>',
    '      <button class="nav-item" type="button" data-focusable="true" data-focus-group="primary-nav" data-focus-row="nav" data-focus-column="2" data-module="library" data-message="Film ve dizi kütüphanesi henüz uygulanmadı; M4 kapsamındadır.">Kütüphane</button>',
    '      <button class="nav-item" type="button" data-focusable="true" data-focus-group="primary-nav" data-focus-row="nav" data-focus-column="3" data-module="settings" data-message="Ayarlar ekranı henüz uygulanmadı.">Ayarlar</button>',
    "    </nav>",
    '    <span class="build-label">DEV / M1</span>',
    "  </header>",
    '  <main class="main-content">',
    '    <section class="hero-panel" aria-labelledby="hero-title">',
    '      <div class="hero-copy">',
    '        <p class="eyebrow"><span class="eyebrow-dot"></span> MAREN TV / FOUNDATION</p>',
    '        <h1 id="hero-title">Televizyon deneyimi, <span>kumandadan</span> başlar.</h1>',
    '        <p class="hero-description">MarenTV uygulamasının ilk geliştirme temeli hazır. Bu aşamada arayüz kabuğu, uzaktan kumanda tuşları ve öngörülebilir odak navigasyonu kuruluyor.</p>',
    '        <div class="action-row">',
    '          <button class="action-button action-button-primary" type="button" data-focusable="true" data-focus-group="primary-actions" data-focus-row="actions" data-focus-column="0" data-action="scope"><span class="button-glyph" aria-hidden="true">↗</span>M1 kapsamını göster</button>',
    '          <button class="action-button action-button-secondary" type="button" data-focusable="true" data-focus-group="primary-actions" data-focus-row="actions" data-focus-column="1" data-action="reset-focus">Odağı başa al</button>',
    "        </div>",
    "      </div>",
    '      <aside class="status-panel" aria-label="Geliştirme durumu">',
    '        <div class="status-panel-top"><span class="status-indicator"></span><span>FOUNDATION ACTIVE</span></div>',
    '        <p class="status-code">M1 <span>/</span> 09</p>',
    '        <p class="status-caption">Temel uygulama ve navigasyon</p>',
    '        <div class="status-divider"></div>',
    '        <p class="status-note">Playlist, sağlayıcı bağlantısı ve video oynatma bu aşamaya dahil değildir.</p>',
    "      </aside>",
    "    </section>",
    '    <section class="capability-section" aria-labelledby="capability-title">',
    '      <div class="section-heading"><div><p class="eyebrow">BU AŞAMADA</p><h2 id="capability-title">Üç temel yapı taşı</h2></div><span class="section-index">01 — 03</span></div>',
    '      <div class="capability-grid">',
    '        <article class="capability-card"><span class="card-index">01</span><h3>Focus yönetimi</h3><p>D-pad hareketleri için görünür, tutarlı ve test edilebilir odak akışı.</p><span class="card-tag">REMOTE FIRST</span></article>',
    '        <article class="capability-card"><span class="card-index">02</span><h3>Gezinme altyapısı</h3><p>Yön tuşları, OK/Enter ve Back/Esc için ortak klavye-kumanda eşlemesi.</p><span class="card-tag">NAVIGATION</span></article>',
    '        <article class="capability-card"><span class="card-index">03</span><h3>Platform sınırı</h3><p>Tarayıcı temeli ile ileride eklenecek TiVo adaptörünü birbirinden ayıran yapı.</p><span class="card-tag">TV READY FOUNDATION</span></article>',
    "      </div>",
    "    </section>",
    '    <div class="interaction-status" role="status" aria-live="polite" aria-atomic="true"><span class="status-pulse" aria-hidden="true"></span><p id="app-status">Yön tuşlarıyla ilerle · OK / Enter ile seç · Back / Esc ile ana gezinmeye dön.</p></div>',
    "  </main>",
    '  <footer class="app-footer"><span>MAREN TV</span><span>GELİŞTİRME SÜRÜMÜ · M1 FOUNDATION</span></footer>',
    "</div>"
  ].join("");

  template.innerHTML = markup;

  const shell = template.content.firstElementChild;

  if (!(shell instanceof HTMLElement)) {
    throw new Error("MarenTV application shell could not be created.");
  }

  return shell;
}
