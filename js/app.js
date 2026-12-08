(() => {
  document.querySelectorAll(".tab-demo").forEach(demo => {
    const mainTabs = [...demo.querySelectorAll(".main-tab")];
    const nestedWrap = demo.querySelector(".nested-tabs");
    const nestedTabs = [...demo.querySelectorAll(".nested-tab")];
    const panels = [...demo.querySelectorAll(".content-panel")];
    let currentMain = "basic";
    let currentNested = "solo";

    function render() {
      mainTabs.forEach(button => {
        const active = button.dataset.main === currentMain;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.setAttribute("tabindex", active ? "0" : "-1");
      });
      const isAdvanced = currentMain === "advanced";
      nestedWrap.hidden = !isAdvanced;
      nestedTabs.forEach(button => {
        const active = button.dataset.nested === currentNested;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.setAttribute("tabindex", active ? "0" : "-1");
      });
      const activePanel = isAdvanced ? currentNested : currentMain;
      panels.forEach(panel => panel.classList.toggle("active", panel.dataset.content === activePanel));
    }

    mainTabs.forEach((button, index) => {
      button.addEventListener("click", () => {
        currentMain = button.dataset.main;
        render();
      });
      button.addEventListener("keydown", event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 :
          event.key === "End" ? mainTabs.length - 1 :
          (index + (event.key === "ArrowRight" ? 1 : -1) + mainTabs.length) % mainTabs.length;
        mainTabs[next].focus();
        mainTabs[next].click();
      });
    });

    nestedTabs.forEach((button, index) => {
      button.addEventListener("click", () => {
        currentNested = button.dataset.nested;
        render();
      });
      button.addEventListener("keydown", event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 :
          event.key === "End" ? nestedTabs.length - 1 :
          (index + (event.key === "ArrowRight" ? 1 : -1) + nestedTabs.length) % nestedTabs.length;
        nestedTabs[next].focus();
        nestedTabs[next].click();
      });
    });
    render();
  });
})();