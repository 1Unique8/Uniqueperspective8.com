(function () {
  var activeCategory = "all";
  var activeSheet = "all";

  function filterCards() {
    var input = document.querySelector(".search-input");
    var q = input ? input.value.toLowerCase() : "";
    document.querySelectorAll(".specimen-card").forEach(function (card) {
      var matchCat = activeCategory === "all" || card.dataset.category === activeCategory;
      var matchSheet = activeSheet === "all" || card.dataset.sheet === activeSheet;
      var name = (card.dataset.name || "").toLowerCase();
      var id = (card.dataset.id || "").toLowerCase();
      var category = (card.dataset.category || "").toLowerCase();
      var sheet = (card.dataset.sheet || "").toLowerCase();
      var matchSearch = !q || name.indexOf(q) !== -1 || id.indexOf(q) !== -1 || category.indexOf(q) !== -1 || sheet.indexOf(q) !== -1;
      card.style.display = (matchCat && matchSheet && matchSearch) ? "" : "none";
    });
  }

  function showDetail(card) {
    var titleEl = card.querySelector(".card-title");
    var title = (titleEl ? titleEl.textContent : "") + " — " + card.dataset.id;
    var img = card.querySelector(".card-img");
    var detail = card.querySelector(".card-detail");
    var content = (img
      ? '<img src="' + img.src + '" class="gallery-main" style="max-width:100%;border-radius:8px" alt="' + img.alt.replace(/"/g, "&quot;") + '">'
      : "") + (detail ? detail.innerHTML : "");
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-content").innerHTML = content;
    document.getElementById("modal").classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeDetail() {
    var modal = document.getElementById("modal");
    if (modal) modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  document.addEventListener("input", function (e) {
    if (e.target && e.target.classList && e.target.classList.contains("search-input")) filterCards();
  });

  document.addEventListener("click", function (e) {
    var catBtn = e.target.closest ? e.target.closest("[data-filter-category]") : null;
    if (catBtn) {
      activeCategory = catBtn.getAttribute("data-filter-category");
      document.querySelectorAll(".cat-btn").forEach(function (b) { b.classList.remove("active"); });
      catBtn.classList.add("active");
      filterCards();
      return;
    }
    var sheetBtn = e.target.closest ? e.target.closest("[data-filter-sheet]") : null;
    if (sheetBtn) {
      activeSheet = sheetBtn.getAttribute("data-filter-sheet");
      document.querySelectorAll(".sheet-btn").forEach(function (b) { b.classList.remove("active"); });
      sheetBtn.classList.add("active");
      filterCards();
      return;
    }
    var closer = e.target.closest ? e.target.closest(".modal-close") : null;
    if (closer) {
      closeDetail();
      return;
    }
    var modal = document.getElementById("modal");
    if (e.target === modal) {
      closeDetail();
      return;
    }
    var card = e.target.closest ? e.target.closest(".specimen-card") : null;
    if (card) showDetail(card);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDetail();
  });

  // Only cards with a real photo are shown; recompute stats and hide empty filter chips.
  var shown = Array.prototype.filter.call(document.querySelectorAll(".specimen-card"), function (c) {
    return c.dataset.photo !== "no";
  });
  var cats = new Set(shown.map(function (c) { return c.dataset.category; }));
  var sheets = new Set(shown.map(function (c) { return c.dataset.sheet; }).filter(Boolean));
  var grams = 0;
  shown.forEach(function (c) {
    var w = c.querySelector(".card-weight");
    var g = w && parseFloat(w.dataset.grams);
    if (g) grams += g;
  });
  function setStat(id, v) {
    var el = document.getElementById(id);
    if (el) el.textContent = v;
  }
  setStat("stat-specimens", shown.length);
  setStat("stat-categories", shown.filter(function (c) { return c.dataset.category === "Named"; }).length);
  setStat("stat-locations", sheets.size);
  setStat("stat-weight", grams >= 1000 ? (grams / 1000).toFixed(2) + " kg" : Math.round(grams) + " g");
  document.querySelectorAll(".filter-btn").forEach(function (b) {
    var cat = b.getAttribute("data-filter-category");
    var sheet = b.getAttribute("data-filter-sheet");
    if (cat) {
      if (cat !== "all" && !cats.has(cat)) b.hidden = true;
      return;
    }
    if (sheet && sheet !== "all" && !sheets.has(sheet)) b.hidden = true;
  });

  // Open a specimen from a link like minerals.html#UP8-OLI-001
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var c = id && document.getElementById(id);
    if (c && c.classList.contains("specimen-card") && c.dataset.photo !== "no") showDetail(c);
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();
