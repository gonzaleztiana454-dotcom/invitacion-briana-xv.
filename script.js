const eventDate = new Date('2027-01-16T22:00:00-03:00').getTime();
const fields = {days: document.getElementById('days'), hours: document.getElementById('hours'), minutes: document.getElementById('minutes'), seconds: document.getElementById('seconds')};

function updateCountdown() {
    // Comprobamos que existan todos los elementos del contador
    if (Object.values(fields).some(el => !el)) {
        console.warn("No se encontraron todos los elementos del contador.");
        return;
    }

    let distance = eventDate - Date.now();

    if (distance <= 0) {
        Object.values(fields).forEach(el => el.textContent = "0");
        return;
    }

    const day = 86400000;
    const hour = 3600000;
    const minute = 60000;

    fields.days.textContent = Math.floor(distance / day);

    distance %= day;
    fields.hours.textContent = Math.floor(distance / hour);

    distance %= hour;
    fields.minutes.textContent = Math.floor(distance / minute);

    fields.seconds.textContent = Math.floor((distance % minute) / 1000);
}

const countdownExists = Object.values(fields).every(el => el !== null);

if (countdownExists) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
} else {
    console.warn("El contador todavía no está agregado al HTML.");
}

   

// CONFIRMACIÓN POR WHATSAPP

const whatsappNumber = "5493795041055"; // Número de WhatsApp de la mamá

const rsvp = document.getElementById("rsvp");

if (rsvp) {
    const message = encodeURIComponent(
        "¡Hola! Quiero confirmar mi asistencia a los XV de Briana. ✨"
    );

    rsvp.href = `https://wa.me/${whatsappNumber}?text=${message}`;
    rsvp.target = "_blank";
    rsvp.rel = "noopener";
}


// GENERADOR DE POLVO MÁGICO

const dustContainer = document.querySelector(".magic-dust");

if (dustContainer) {
  const particleCount = 35;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.classList.add("magic-particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (8 + Math.random() * 10) + "s";
    particle.style.animationDelay = Math.random() * 10 + "s";

    dustContainer.appendChild(particle);
  }
}


// REPRODUCTOR MUSICAL

const music = document.querySelector("#background-music");
const musicButton = document.querySelector("#music-button");

if (music && musicButton) {

  music.volume = 0.45;

  musicButton.addEventListener("click", () => {

    if (music.paused) {
      music.play()
        .then(() => {
          musicButton.textContent = "♫ Pausar música";
        })
        .catch((error) => {
          console.error("No se pudo reproducir el audio:", error);
        });

    } else {
      music.pause();
      musicButton.textContent = "♫ Activar música";
    }

  });

}

music.addEventListener("error", () => {
    console.error("No se pudo cargar el archivo de música:", music.error);
});

music.addEventListener("canplay", () => {
    console.log("¡El audio está listo para reproducirse!");
});


// VISOR INTERACTIVO DE FOTOGRAFÍAS

const galleryImages = document.querySelectorAll(".gallery-photo img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCounter = document.getElementById("lightbox-counter");

const closeButton = document.getElementById("lightbox-close");
const prevButton = document.getElementById("lightbox-prev");
const nextButton = document.getElementById("lightbox-next");

let currentImage = 0;

// Abrir una fotografía
function openLightbox(index) {
    currentImage = index;

    showImage();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

// Mostrar la fotografía seleccionada
function showImage() {
    const selectedImage = galleryImages[currentImage];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    lightboxCounter.textContent =
        `${currentImage + 1} / ${galleryImages.length}`;
}

// Avanzar
function nextImage() {
    currentImage++;

    if (currentImage >= galleryImages.length) {
        currentImage = 0;
    }

    showImage();
}

// Retroceder
function prevImage() {
    currentImage--;

    if (currentImage < 0) {
        currentImage = galleryImages.length - 1;
    }

    showImage();
}

// Cerrar
function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

// Escuchar los clics de las fotografías
galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        openLightbox(index);
    });
});

// Botones
closeButton.addEventListener("click", closeLightbox);
nextButton.addEventListener("click", nextImage);
prevButton.addEventListener("click", prevImage);

// Cerrar al pulsar fuera de la fotografía
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Teclas del teclado
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        prevImage();
    }

});


// NAVEGACIÓN TÁCTIL

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
    touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    // Evitamos interpretar pequeños movimientos como deslizamientos
    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
        // Deslizar hacia la izquierda: siguiente foto
        nextImage();
    } else {
        // Deslizar hacia la derecha: foto anterior
        prevImage();
    }

}, { passive: true });

// PANTALLA DE BIENVENIDA

// PANTALLA DE BIENVENIDA

const welcomeScreen = document.getElementById("welcome-screen");
const openInvitationButton = document.getElementById("open-invitation");

if (welcomeScreen && openInvitationButton) {

    // Comenzar siempre desde la portada
    window.scrollTo(0, 0);

    openInvitationButton.addEventListener("click", () => {

        // Evitar que se pulse varias veces
        openInvitationButton.disabled = true;

        // Iniciar la animación del sobre
        welcomeScreen.classList.add("opening");

            
        const magicContainer = document.querySelector(".envelope-magic");

        if (magicContainer) {

            // Gran explosión de polvo dorado
            for (let i = 0; i < 120; i++) {
                const particle = document.createElement("span");
                particle.classList.add("envelope-spark");

                const size = 3 + Math.random() * 6;

                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;

                particle.style.setProperty(
                    "--dx",
                    `${(Math.random() - 0.5) * 380}px`
                );

                particle.style.setProperty(
                    "--dy",
                    `${-40 - Math.random() * 280}px`
                );

                particle.style.animationDelay = `${Math.random() * 0.9}s`;

                magicContainer.appendChild(particle);
            }

                // Humo mágico dorado más abundante
                for (let i = 0; i < 18; i++) {
                    const smoke = document.createElement("span");
                    smoke.classList.add("envelope-smoke");

                    smoke.style.setProperty(
                        "--dx",
                        `${(Math.random() - 0.5) * 220}px`
                    );

                    smoke.style.setProperty(
                        "--dy",
                        `${-40 - Math.random() * 180}px`
                    );

                    smoke.style.animationDelay = `${Math.random() * 0.7}s`;

                    magicContainer.appendChild(smoke);
                }
            }

        // Iniciar música
        const welcomeMusic = document.getElementById("background-music");

        if (welcomeMusic && welcomeMusic.paused) {
            welcomeMusic.play()
                .then(() => {
                    const musicButton = document.getElementById("music-button");

                    if (musicButton) {
                        musicButton.textContent = "♫ Pausar música";
                    }
                })
                .catch((error) => {
                    console.log("La música no pudo iniciarse:", error);
                });
        }

        // Mostrar la portada al terminar
        setTimeout(() => {
            welcomeScreen.classList.add("hidden");
            window.scrollTo(0, 0);
        }, 1800);

    });
}