(function () {
  var PROJECTS = {
    all: "",
    up8: "UP8 Shop & Studio — documented BC mineral specimens, handmade wire-wrapped jewelry, and Perspective Audits.",
    field_forge: "Field Forge — rockhounding app and community.",
    mining_claims: "Mining & Claims — BC Free Miner standing and small-scale prospecting in British Columbia."
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-support-filter]"));
  var panel = document.getElementById("support-panel");
  var projectNote = document.getElementById("support-project");
  if (!tabs.length || !panel) return;

  function setFilter(id) {
    tabs.forEach(function (tab) {
      var selected = tab.getAttribute("data-support-filter") === id;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      if (selected) panel.setAttribute("aria-labelledby", tab.id);
    });
    if (projectNote) {
      var summary = PROJECTS[id] || "";
      projectNote.textContent = summary;
      projectNote.hidden = !summary;
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      setFilter(tab.getAttribute("data-support-filter"));
    });
    tab.addEventListener("keydown", function (event) {
      var next = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next].focus();
      setFilter(tabs[next].getAttribute("data-support-filter"));
    });
  });
})();
