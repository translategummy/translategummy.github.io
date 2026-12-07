(function () {
  // Close language dropdown when clicking outside or pressing Escape
  var switchers = document.querySelectorAll(".lang-switcher");

  document.addEventListener("click", function (event) {
    switchers.forEach(function (details) {
      if (details.open && !details.contains(event.target)) {
        details.open = false;
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      switchers.forEach(function (details) {
        details.open = false;
      });
    }
  });
})();
