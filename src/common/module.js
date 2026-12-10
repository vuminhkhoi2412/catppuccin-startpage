// Loads font/base stylesheets based on CONFIG and registers startpage custom elements
// Components listed as disabled in the configuration are skipped

function loadDocumentStyles() {
  const head = document.head;
  const links = CONFIG.localFonts
    ? [
        "src/css/awoo-local.min.css",
        "src/fonts/roboto-local.css",
        "src/fonts/nunito-local.css",
        "src/fonts/raleway-local.css",
      ]
    : [
        "src/css/awoo.min.css",
        "https://fonts.googleapis.com/css?family=Nunito:200|Roboto:100,400,700|Raleway:600&display=swap",
      ];

  links.forEach((href) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    head.appendChild(link);
  });
}

loadDocumentStyles();

const components = {
  "search-bar": Search,
  "status-bar": Statusbar,
  "current-time": Clock,
  "weather-forecast": Weather,
  "tabs-list": Tabs,
};

Object.keys(components).forEach((componentName) => {
  if (!CONFIG.disabled.includes(componentName)) customElements.define(componentName, components[componentName]);
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
