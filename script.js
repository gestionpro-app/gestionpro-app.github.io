
// ==========================================
// GESTIÓN PRO - WEB OFICIAL
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // MENÚ DE NAVEGACIÓN MÓVIL

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    function cerrarMenu() {
        if (navMenu && menuToggle) {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    }

    if (menuToggle && navMenu) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const abierto = navMenu.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(abierto)
            );

        });

        navMenu.querySelectorAll("a").forEach(enlace => {
            enlace.addEventListener("click", cerrarMenu);
        });

        document.addEventListener("click", evento => {

            if (
                !navMenu.contains(evento.target) &&
                !menuToggle.contains(evento.target)
            ) {
                cerrarMenu();
            }

        });

        document.addEventListener("keydown", evento => {

            if (evento.key === "Escape") {
                cerrarMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 760) {
                cerrarMenu();
            }

        });

    }

    // ACTUALIZACIÓN AUTOMÁTICA DEL AÑO

    const anio = new Date().getFullYear();

    document.querySelectorAll(
        "#year, #current-year, .current-year"
    ).forEach(elemento => {
        elemento.textContent = anio;
    });

    // FIN DE LA CONFIGURACIÓN

    console.info("Gestión Pro - Web inicializada");

});
