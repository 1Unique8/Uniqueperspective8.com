(function () {
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-print]") : null;
    if (!btn) return;
    e.preventDefault();
    window.print();
  });
})();
