// Este archivo solo abre y cierra el menú de móvil cuando pulsas las tres rayas
(function () {
    "use strict";

    var toggle = document.getElementById("nav-icon");
    var nav = document.getElementById("primary-navigation");

    if (!toggle || !nav) return;

    var links = nav.querySelectorAll("a");
    var desktopQuery = window.matchMedia("(min-width: 901px)");

    function isOpen() {
        return document.body.classList.contains("menu-open");
    }

    // Pone o quita la clase menu-open en el body (el CSS se encarga de moverlo)
    function setOpen(open) {
        document.body.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    function closeMenu() {
        if (isOpen()) setOpen(false);
    }

    toggle.addEventListener("click", function () {
        setOpen(!isOpen());
    });

    // Al pulsar cualquier opción del menú, lo cerramos
    links.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // También se cierra si pulsas la tecla Esc
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    // Si agrandas la ventana a tamaño ordenador, se cierra solo
    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", function (event) {
            if (event.matches) closeMenu();
        });
    } else {
        desktopQuery.addListener(function (event) {
            if (event.matches) closeMenu();
        });
    }
})();
