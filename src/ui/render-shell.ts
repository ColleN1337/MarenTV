import type { PlatformAdapter } from "../platform/platform";

function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (typeof text === "string") element.textContent = text;
  return element;
}

function createButton(
  label: string,
  className: string,
  attributes: Record<string, string>
): HTMLButtonElement {
  const button = createElement("button", className, label);
  button.type = "button";
  button.dataset.focusable = "true";
  Object.entries(attributes).forEach(([name, value]) => button.setAttribute(name, value));
  return button;
}

function createCapabilityCard(
  index: string,
  title: string,
  description: string,
  tag: string
): HTMLElement {
  const card = createElement("article", "capability-card");
  card.append(
    createElement("span", "card-index", index),
    createElement("h3", undefined, title),
    createElement("p", undefined, description),
    createElement("span", "card-tag", tag)
  );
  return card;
}

function createPlaceholderView(
  viewId: string,
  title: string,
  milestone: string,
  description: string
): HTMLElement {
  const view = createElement("section", "page-view placeholder-view");
  view.dataset.view = viewId;
  view.hidden = true;
  view.setAttribute("aria-hidden", "true");
  view.setAttribute("aria-labelledby", viewId + "-title");

  const eyebrow = createElement("p", "eyebrow", "MAREN TV / " + milestone);
  const heading = createElement("h1", undefined, title);
  heading.id = viewId + "-title";

  const message = createElement("p", "hero-description", description);
  const button = createButton(
    "Ana sayfaya dön",
    "action-button action-button-secondary",
    {
      "data-action": "back",
      "data-focus-group": "content-actions",
      "data-focus-row": "content-actions",
      "data-focus-column": "0",
      "data-focus-view-primary": ""
    }
  );

  view.append(eyebrow, heading, message, button);
  return view;
}

export function renderShell(platform: PlatformAdapter): HTMLElement {
  const shell = createElement("div", "app-shell");

  const header = createElement("header", "app-header");
  const brand = createElement("div", "brand");
  brand.setAttribute("aria-label", "MarenTV");
  brand.append(
    createElement("span", "brand-mark", "M"),
    createElement("span", "brand-name", "MarenTV")
  );

  const nav = createElement("nav", "primary-nav");
  nav.setAttribute("aria-label", "Ana gezinme");

  const navItems = [
    { id: "home", label: "Ana Sayfa" },
    { id: "live", label: "Canlı TV" },
    { id: "library", label: "Film & Dizi" }
  ];

  navItems.forEach((item, index) => {
    const attributes: Record<string, string> = {
      "data-view-target": item.id,
      "data-focus-group": "primary-nav",
      "data-focus-row": "navigation",
      "data-focus-column": String(index)
    };

    if (index === 0) {
      attributes["data-focus-primary"] = "";
      attributes["aria-current"] = "page";
    }

    nav.append(
      createButton(item.label, index === 0 ? "nav-item is-active" : "nav-item", attributes)
    );
  });

  const runtimeLabel = platform.isTv
    ? "TiVo runtime detected · device validation pending"
    : platform.kind === "browser"
      ? "Browser preview · TiVo validation pending"
      : "Runtime unknown · capability detection limited";

  const runtime = createElement("span", "build-label", runtimeLabel);
  header.append(brand, nav, runtime);

  const main = createElement("main", "main-content");

  const homeView = createElement("section", "page-view home-view");
  homeView.dataset.view = "home";
  homeView.setAttribute("aria-labelledby", "hero-title");

  const heroPanel = createElement("section", "hero-panel");
  const heroCopy = createElement("div", "hero-copy");
  heroCopy.append(createElement("p", "eyebrow", "MAREN TV / FOUNDATION"));

  const heroTitle = createElement("h1");
  heroTitle.id = "hero-title";
  heroTitle.append(
    document.createTextNode("Televizyon deneyimi, "),
    createElement("span", undefined, "kumandadan"),
    document.createTextNode(" başlar.")
  );

  heroCopy.append(
    heroTitle,
    createElement(
      "p",
      "hero-description",
      "MarenTV'nin uygulama temeli hazırlanıyor. Bu aşamada TV arayüzü, uzaktan kumanda odağı, platform sınırları ve güvenli hata yönetimi geliştiriliyor."
    )
  );

  const actionRow = createElement("div", "action-row");
  actionRow.append(
    createButton(
      "M1 kapsamını göster",
      "action-button action-button-primary",
      {
        "data-action": "scope",
        "data-focus-group": "home-actions",
        "data-focus-row": "home-actions",
        "data-focus-column": "0"
      }
    ),
    createButton(
      "Odağı ana gezinmeye al",
      "action-button action-button-secondary",
      {
        "data-action": "reset-focus",
        "data-focus-group": "home-actions",
        "data-focus-row": "home-actions",
        "data-focus-column": "1"
      }
    )
  );
  heroCopy.append(actionRow);

  const statusPanel = createElement("aside", "status-panel");
  statusPanel.setAttribute("aria-label", "Geliştirme durumu");
  statusPanel.append(
    createElement("p", "status-panel-top", "FOUNDATION ACTIVE"),
    createElement("p", "status-code", "M1 / 09"),
    createElement("p", "status-caption", "Uygulama temeli ve TV navigasyonu"),
    createElement("div", "status-divider"),
    createElement(
      "p",
      "status-note",
      "Playlist, sağlayıcı bağlantısı, kalıcı kullanıcı verisi ve video oynatma bu M1 kapsamına dahil değildir."
    ),
    createElement("p", "runtime-detail", "Runtime: " + platform.name)
  );

  const capabilitySection = createElement("section", "capability-section");
  const sectionHeading = createElement("div", "section-heading");
  const sectionHeadingCopy = createElement("div");
  sectionHeadingCopy.append(
    createElement("p", "eyebrow", "M1 TEMEL BİLEŞENLERİ"),
    createElement("h2", undefined, "Üç mühendislik ilkesi")
  );
  sectionHeading.append(
    sectionHeadingCopy,
    createElement("span", "section-index", "01 — 03")
  );

  const capabilityGrid = createElement("div", "capability-grid");
  capabilityGrid.append(
    createCapabilityCard(
      "01",
      "Öngörülebilir focus",
      "D-pad hareketleri, görünür odak ve view geçişlerinde focus restoration.",
      "REMOTE FIRST"
    ),
    createCapabilityCard(
      "02",
      "Platform adaptörü",
      "Runtime ve API varlığı tespiti; donanım uyumluluğu iddiası olmadan.",
      "PLATFORM BOUNDARY"
    ),
    createCapabilityCard(
      "03",
      "Güvenli diagnostics",
      "Hata kodları ve sabit mesajlar. Ham exception, URL veya kimlik bilgisi loglanmaz.",
      "PRIVACY AWARE"
    )
  );

  capabilitySection.append(sectionHeading, capabilityGrid);
  heroPanel.append(heroCopy, statusPanel);
  homeView.append(heroPanel, capabilitySection);

  const liveView = createPlaceholderView(
    "live",
    "Canlı TV henüz etkin değil.",
    "M3",
    "Canlı yayın, kanal listesi ve oynatıcı M0 cihaz doğrulaması ile M2 veri katmanından sonra geliştirilecek."
  );

  const libraryView = createPlaceholderView(
    "library",
    "Film ve dizi kataloğu henüz etkin değil.",
    "M4",
    "Katalog, sezon/bölüm gruplandırma ve arama özellikleri sonraki geliştirme aşamalarında eklenecek."
  );

  const interactionStatus = createElement("div", "interaction-status");
  interactionStatus.setAttribute("role", "status");
  interactionStatus.setAttribute("aria-live", "polite");
  interactionStatus.setAttribute("aria-atomic", "true");
  interactionStatus.append(
    createElement("span", "status-pulse"),
    createElement(
      "p",
      undefined,
      "Yön tuşlarıyla ilerle · OK / Enter ile seç · Back / Esc ile önceki görünüme dön."
    )
  );

  const statusMessage = interactionStatus.querySelector("p");
  if (statusMessage) statusMessage.id = "app-status";

  main.append(homeView, liveView, libraryView, interactionStatus);

  const footer = createElement("footer", "app-footer");
  footer.append(
    createElement("span", undefined, "MAREN TV"),
    createElement("span", undefined, "M1 FOUNDATION · DEVELOPMENT BUILD")
  );

  shell.append(header, main, footer);
  return shell;
}
