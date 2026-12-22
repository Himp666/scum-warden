/* Scum Warden: цели Яндекс.Метрики на внешние ссылки.
   ID счётчика должен совпадать с кодом Метрики в <head> страниц. */
(function () {
    "use strict";

    var METRIKA_ID = 115285780;

    function reachGoal(name) {
        if (typeof window.ym === "function") {
            window.ym(METRIKA_ID, "reachGoal", name);
        }
    }

    document.addEventListener("click", function (event) {
        var element = event.target;
        if (!element || typeof element.closest !== "function") return;

        var link = element.closest("a[href]");
        if (!link) return;

        var href = link.getAttribute("href") || "";

        if (href.indexOf("github.com/Himp666/scum-warden/releases") !== -1) {
            reachGoal("download_click");
        } else if (href.indexOf("github.com/Himp666/scum-warden") !== -1) {
            reachGoal("github_click");
        } else if (href.indexOf("discord.gg/E4aD5sduza") !== -1 ||
                   href.indexOf("lolka.gg/19FuuUKIO") !== -1) {
            reachGoal("community_click");
        }
    }, true);
})();
