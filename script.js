
/* =========================================
   GESTIÓN PRO - JAVASCRIPT OFICIAL
   Versión web 2.0
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       MENÚ DE NAVEGACIÓN
       ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    function cerrarMenu() {

        if (!menuToggle || !navMenu) return;

        navMenu.classList.remove("is-open");
        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");

        menuToggle.textContent = "☰";
    }

    function abrirMenu() {

        if (!menuToggle || !navMenu) return;

        navMenu.classList.add("is-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Cerrar menú");

        menuToggle.textContent = "×";
    }

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const abierto =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (abierto) {
                cerrarMenu();
            } else {
                abrirMenu();
            }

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

        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                cerrarMenu();
            }

        });

    }

    /* =====================================
       AÑO AUTOMÁTICO DEL COPYRIGHT
       ===================================== */

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    /* =====================================
       VISOR DE IMÁGENES
       ===================================== */

    const modal = document.getElementById("image-modal");
    const modalImage = document.getElementById("modal-image");
    const modalTitle = document.getElementById("modal-title");
    const modalClose = document.getElementById("modal-close");
    const modalPrev = document.getElementById("modal-prev");
    const modalNext = document.getElementById("modal-next");
    const modalCounter = document.getElementById("modal-counter");

    const screenshotTriggers = Array.from(
        document.querySelectorAll(".screenshot-trigger")
    );

    const imagenes = [];

    let imagenActual = 0;
    let ultimoBoton = null;

    /* =====================================
       RECOPILAR CAPTURAS DE LA GALERÍA
       ===================================== */

    screenshotTriggers.forEach(boton => {

        const ruta = boton.dataset.image;
        const titulo = boton.dataset.title || "Gestión Pro";

        if (!ruta) return;

        const existe = imagenes.some(imagen => {

            return imagen.ruta === ruta;

        });

        if (!existe) {

            imagenes.push({
                ruta: ruta,
                titulo: titulo
            });

        }

    });

    /* =====================================
       MOSTRAR IMAGEN
       ===================================== */

    function mostrarImagen(indice) {

        if (
            !modalImage ||
            !modalTitle ||
            imagenes.length === 0
        ) {
            return;
        }

        if (indice < 0) {

            indice = imagenes.length - 1;

        }

        if (indice >= imagenes.length) {

            indice = 0;

        }

        imagenActual = indice;

        const imagen = imagenes[imagenActual];

        modalImage.src = imagen.ruta;
        modalImage.alt = imagen.titulo;
        modalTitle.textContent = imagen.titulo;

        if (modalCounter) {

            modalCounter.textContent =
                `${imagenActual + 1} / ${imagenes.length}`;

        }

        if (modalPrev) {

            modalPrev.disabled = imagenes.length <= 1;

        }

        if (modalNext) {

            modalNext.disabled = imagenes.length <= 1;

        }

    }

    /* =====================================
       ABRIR VISOR
       ===================================== */

    function abrirVisor(ruta, boton) {

        if (!modal || imagenes.length === 0) return;

        const indice = imagenes.findIndex(imagen => {

            return imagen.ruta === ruta;

        });

        if (indice === -1) return;

        ultimoBoton = boton;

        cerrarMenu();

        mostrarImagen(indice);

        if (!modal.open) {

            modal.showModal();

        }

        document.body.classList.add("modal-open");

        if (modalClose) {

            modalClose.focus();

        }

    }

    /* =====================================
       CERRAR VISOR
       ===================================== */

    function cerrarVisor() {

        if (!modal) return;

        if (modal.open) {

            modal.close();

        }

    }

    /* =====================================
       EVENTOS DE LAS CAPTURAS
       ===================================== */

    if (modal && typeof modal.showModal === "function") {

        screenshotTriggers.forEach(boton => {

            boton.addEventListener("click", () => {

                abrirVisor(boton.dataset.image, boton);

            });

        });

    }

    /* =====================================
       BOTÓN CERRAR
       ===================================== */

    if (modalClose) {

        modalClose.addEventListener("click", cerrarVisor);

    }

    /* =====================================
       IMAGEN ANTERIOR
       ===================================== */

    if (modalPrev) {

        modalPrev.addEventListener("click", () => {

            mostrarImagen(imagenActual - 1);

        });

    }

    /* =====================================
       IMAGEN SIGUIENTE
       ===================================== */

    if (modalNext) {

        modalNext.addEventListener("click", () => {

            mostrarImagen(imagenActual + 1);

        });

    }

    /* =====================================
       CERRAR AL PULSAR FUERA DEL VISOR
       ===================================== */

    if (modal) {

        modal.addEventListener("click", evento => {

            if (evento.target !== modal) return;

            const rectangulo = modal.getBoundingClientRect();

            const fuera =
                evento.clientX < rectangulo.left ||
                evento.clientX > rectangulo.right ||
                evento.clientY < rectangulo.top ||
                evento.clientY > rectangulo.bottom;

            if (fuera) {

                cerrarVisor();

            }

        });

        /* RESTAURAR PÁGINA AL CERRAR */

        modal.addEventListener("close", () => {

            document.body.classList.remove("modal-open");

            if (ultimoBoton) {

                ultimoBoton.focus();
                ultimoBoton = null;

            }

        });

    }

    /* =====================================
       NAVEGACIÓN MEDIANTE EL TECLADO
       ===================================== */

    document.addEventListener("keydown", evento => {

        if (modal && modal.open) {

            switch (evento.key) {

                case "ArrowLeft":

                    evento.preventDefault();

                    mostrarImagen(imagenActual - 1);

                    break;

                case "ArrowRight":

                    evento.preventDefault();

                    mostrarImagen(imagenActual + 1);

                    break;

                case "Escape":

                    evento.preventDefault();

                    cerrarVisor();

                    break;

            }

        } else if (evento.key === "Escape") {

            cerrarMenu();

        }

    });

    /* =====================================
       GESTOS TÁCTILES EN MÓVILES
       ===================================== */

    let inicioX = 0;
    let inicioY = 0;

    if (modalImage) {

        modalImage.addEventListener("touchstart", evento => {

            inicioX = evento.changedTouches[0].screenX;
            inicioY = evento.changedTouches[0].screenY;

        }, { passive: true });

        modalImage.addEventListener("touchend", evento => {

            const finalX = evento.changedTouches[0].screenX;
            const finalY = evento.changedTouches[0].screenY;

            const distanciaX = finalX - inicioX;
            const distanciaY = finalY - inicioY;

            if (
                Math.abs(distanciaX) > 60 &&
                Math.abs(distanciaX) > Math.abs(distanciaY)
            ) {

                if (distanciaX < 0) {

                    mostrarImagen(imagenActual + 1);

                } else {

                    mostrarImagen(imagenActual - 1);

                }

            }

        }, { passive: true });

    }

    /* =====================================
       PREGUNTAS FRECUENTES
       ===================================== */

    const preguntas = document.querySelectorAll(".faq-item");

    preguntas.forEach(pregunta => {

        pregunta.addEventListener("toggle", () => {

            if (!pregunta.open) return;

            preguntas.forEach(otraPregunta => {

                if (otraPregunta !== pregunta) {

                    otraPregunta.open = false;

                }

            });

        });

    });

    /* =====================================
       INICIALIZACIÓN COMPLETADA
       ===================================== */

    console.info("Gestión Pro Web 2.0");
    console.info("Capturas disponibles:", imagenes.length);
    console.info("Inicialización completada.");

});

/* =========================================
   FIN DEL JAVASCRIPT DE GESTIÓN PRO
   ========================================= */
