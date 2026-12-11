
/* ==========================================================
   RIHA FATIMA — BIRTHDAY UNIVERSE
   JAVASCRIPT PART 1
   CORE SYSTEM, NAVIGATION & VISUAL EFFECTS
========================================================== */

window.RIHA = window.RIHA || {};

/* ==============================
   1. GLOBAL CONFIGURATION
============================== */

RIHA.config = {
    name: "RIHA FATIMA",
    version: "1.0.0",
    confettiCount: 100,
    toastDuration: 3000,
    scrollOffset: 80
};

/* ==============================
   2. HELPER FUNCTIONS
============================== */

RIHA.get = function(selector) {
    return document.querySelector(selector);
};

RIHA.getAll = function(selector) {
    return document.querySelectorAll(selector);
};

RIHA.show = function(element) {
    if (element) {
        element.hidden = false;
    }
};

RIHA.hide = function(element) {
    if (element) {
        element.hidden = true;
    }
};

RIHA.on = function(element, event, callback) {
    if (element) {
        element.addEventListener(event, callback);
    }
};

/* ==============================
   3. TOAST NOTIFICATION SYSTEM
============================== */

RIHA.toast = function(message) {

    let container = RIHA.get("#toast-container");

    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");

    toast.className = "toast-message";
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(function() {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-10px)";

        setTimeout(function() {
            toast.remove();
        }, 400);

    }, RIHA.config.toastDuration);
};
RIHA.showToast = RIHA.toast;
/* ==============================
   4. MOBILE NAVIGATION
============================== */

RIHA.initNavigation = function() {

    const menuButton = RIHA.get("#menu-toggle");
    const navLinks = RIHA.get("#nav-links");

    if (!menuButton || !navLinks) return;

    menuButton.setAttribute("aria-expanded", "false");

    RIHA.on(menuButton, "click", function() {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    RIHA.getAll("#nav-links a").forEach(function(link) {

        RIHA.on(link, "click", function() {

            navLinks.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    document.addEventListener("click", function(event) {

        if (
            !navLinks.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            navLinks.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });
};

/* ==============================
   5. SMOOTH SECTION NAVIGATION
============================== */

RIHA.initSmoothNavigation = function() {

    RIHA.getAll('a[href^="#"]').forEach(function(link) {

        RIHA.on(link, "click", function(event) {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });
};

/* ==============================
   6. BACK TO TOP BUTTON
============================== */

RIHA.initBackToTop = function() {

    const button = RIHA.get("#back-to-top");

    if (!button) return;

    function updateButton() {

        if (window.scrollY > 450) {
            button.classList.add("visible");
        } else {
            button.classList.remove("visible");
        }

    }

    window.addEventListener(
        "scroll",
        updateButton,
        { passive: true }
    );

    RIHA.on(button, "click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    updateButton();
};

/* ==============================
   7. SCROLL REVEAL ANIMATIONS
============================== */

RIHA.initRevealAnimations = function() {

    const elements = RIHA.getAll(".reveal");

    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {

        elements.forEach(function(element) {
            element.classList.add("visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    elements.forEach(function(element) {
        observer.observe(element);
    });
};

/* ==============================
   8. CONFETTI CELEBRATION
============================== */

RIHA.launchConfetti = function(amount) {

    let container = RIHA.get("#confetti-container");

    if (!container) {

        container = document.createElement("div");

        container.id = "confetti-container";

        document.body.appendChild(container);

    }

    const colors = [
        "#e8c98b",
        "#e8a9c7",
        "#f8dce9",
        "#b99be8",
        "#ffffff",
        "#d6a6a6"
    ];

    const total = Math.min(
        Math.max(Number(amount) || RIHA.config.confettiCount, 1),
        200
    );

    for (let i = 0; i < total; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        piece.style.animationDelay =
            (Math.random() * 2) + "s";

        piece.style.width =
            (5 + Math.random() * 8) + "px";

        piece.style.height =
            (8 + Math.random() * 12) + "px";

        container.appendChild(piece);

        setTimeout(function() {
            piece.remove();
        }, 8000);

    }

};
RIHA.confetti = RIHA.launchConfetti;
/* ==============================
   9. INITIALIZE CORE SYSTEM
============================== */

RIHA.initCore = function() {

    RIHA.initNavigation();

    RIHA.initSmoothNavigation();

    RIHA.initBackToTop();

    RIHA.initRevealAnimations();

    console.log(
        "RIHA FATIMA Birthday Universe — Core System Ready ❤️"
    );

};

/* ==============================
   10. START APPLICATION
============================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        RIHA.initCore
    );

} else {

    RIHA.initCore();

}

/* ==============================
   JAVASCRIPT PART 1 END
============================== */

/* ==========================================================
   RIHA FATIMA — JAVASCRIPT PART 2
   PASSWORD PROTECTION & ENTRY SYSTEM
========================================================== */

/* ==============================
   11. PASSWORD CONFIGURATION
============================== */

RIHA.password = {

    // Birthday website ka secret code
    secretCode: "FATIMA2026",

    // Successful unlock ke baad session remember karein
    rememberSession: true,

    storageKey: "riha_fatima_unlocked",

    isUnlocked: false

};


/* ==============================
   12. PASSWORD ELEMENTS
============================== */

RIHA.getPasswordElements = function() {

    return {

        screen: RIHA.get("#entry-screen"),

        main: RIHA.get("#main-content"),

        input: RIHA.get("#password-input"),

        button: RIHA.get("#unlock-button"),

        error: RIHA.get("#password-error"),

        toggle: RIHA.get("#toggle-password")

    };

};


/* ==============================
   13. PASSWORD ERROR MESSAGE
============================== */

RIHA.passwordError = function(message) {

    const elements = RIHA.getPasswordElements();

    if (!elements.error) return;

    elements.error.textContent = message;

    elements.error.hidden = false;

    elements.error.classList.remove("success-message");

    elements.error.classList.add("password-error");

};


/* ==============================
   14. PASSWORD SUCCESS MESSAGE
============================== */

RIHA.passwordSuccess = function(message) {

    const elements = RIHA.getPasswordElements();

    if (!elements.error) return;

    elements.error.textContent = message;

    elements.error.hidden = false;

    elements.error.classList.remove("password-error");

    elements.error.classList.add("success-message");

};


/* ==============================
   15. UNLOCK WEBSITE
============================== */

RIHA.unlockWebsite = function() {

    const elements = RIHA.getPasswordElements();

    if (!elements.screen || !elements.main) {

        console.error(
            "Password system: Required HTML elements are missing."
        );

        RIHA.toast(
            "Website entry system is not configured yet."
        );

        return false;

    }

    elements.screen.hidden = true;

    elements.main.hidden = false;

    RIHA.password.isUnlocked = true;

    document.body.classList.add("website-unlocked");

    if (RIHA.password.rememberSession) {

        try {

            sessionStorage.setItem(
                RIHA.password.storageKey,
                "true"
            );

        } catch (error) {

            console.warn(
                "Session storage is unavailable."
            );

        }

    }

    RIHA.launchConfetti(60);

    RIHA.toast(
        "Welcome to your birthday universe, RIHA FATIMA ❤️"
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    return true;

};


/* ==============================
   16. VERIFY SECRET CODE
============================== */

RIHA.verifyPassword = function() {

    const elements = RIHA.getPasswordElements();

    if (!elements.input) return false;

    const enteredCode = elements.input.value.trim();

    if (!enteredCode) {

        RIHA.passwordError(
            "Please enter your secret birthday code ❤️"
        );

        elements.input.focus();

        return false;

    }

    if (enteredCode === RIHA.password.secretCode) {

        RIHA.passwordSuccess(
            "Correct! Opening your special surprise..."
        );

        const unlocked = RIHA.unlockWebsite();

        if (!unlocked) {

            RIHA.passwordError(
                "Entry system could not open. Please try again."
            );

            return false;

        }

        elements.input.value = "";

        return true;

    }

    RIHA.passwordError(
        "Oops! That is not the correct secret code. Try again ❤️"
    );

    elements.input.value = "";

    elements.input.focus();

    return false;

};


/* ==============================
   17. PASSWORD VISIBILITY
============================== */

RIHA.initPasswordVisibility = function() {

    const elements = RIHA.getPasswordElements();

    if (!elements.input || !elements.toggle) return;

    RIHA.on(elements.toggle, "click", function() {

        const isHidden =
            elements.input.type === "password";

        elements.input.type =
            isHidden ? "text" : "password";

        elements.toggle.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );

        elements.toggle.textContent =
            isHidden ? "Hide" : "Show";

    });

};


/* ==============================
   18. PASSWORD ENTER KEY
============================== */

RIHA.initPasswordKeyboard = function() {

    const elements = RIHA.getPasswordElements();

    if (!elements.input) return;

    RIHA.on(elements.input, "keydown", function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            RIHA.verifyPassword();

        }

    });

};


/* ==============================
   19. PASSWORD BUTTON
============================== */

RIHA.initPasswordButton = function() {

    const elements = RIHA.getPasswordElements();

    if (!elements.button) return;

    RIHA.on(elements.button, "click", function(event) {

        event.preventDefault();

        RIHA.verifyPassword();

    });

};


/* ==============================
   20. RESTORE UNLOCKED SESSION
============================== */

RIHA.restorePasswordSession = function() {

    if (!RIHA.password.rememberSession) return false;

    try {

        const savedSession = sessionStorage.getItem(
            RIHA.password.storageKey
        );

        if (savedSession === "true") {

            return RIHA.unlockWebsite();

        }

    } catch (error) {

        console.warn(
            "Could not restore password session."
        );

    }

    return false;

};


/* ==============================
   21. INITIALIZE PASSWORD SYSTEM
============================== */

RIHA.initPassword = function() {

    const elements = RIHA.getPasswordElements();

    if (!elements.screen || !elements.main) {

        console.warn(
            "Password HTML structure will be connected later."
        );

        return;

    }

    // Website initially locked rahegi
    elements.screen.hidden = false;

    elements.main.hidden = true;

    // Existing session check
    if (RIHA.restorePasswordSession()) {

        return;

    }

    // Input and button events
    RIHA.initPasswordButton();

    RIHA.initPasswordKeyboard();

    RIHA.initPasswordVisibility();

};


/* ==============================
   JAVASCRIPT PART 2 END
============================== */

/* =========================================
   PART 3 — BACKGROUND MUSIC PLAYER
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initMusic = function () {

    const music = document.querySelector("#background-music");

    const musicWidget = document.querySelector("#music-widget");

    const playButton = document.querySelector("#music-toggle");

    const volumeControl = document.querySelector("#music-volume");

    const musicStatus = document.querySelector("#music-status");

    if (!music) {
        console.warn("Background music audio element not found.");
        return;
    }

    let isPlaying = false;

    // Default volume
    music.volume = 0.45;

    // Update music status
    function updateStatus(message) {
        if (musicStatus) {
            musicStatus.textContent = message;
        }
    }

    // Update play button
    function updateButton() {

        if (!playButton) return;

        if (isPlaying) {
            playButton.innerHTML = "❚❚";
            playButton.setAttribute("aria-label", "Pause music");
            updateStatus("Now Playing");
        } else {
            playButton.innerHTML = "▶";
            playButton.setAttribute("aria-label", "Play music");
            updateStatus("Music Paused");
        }
    }

    // Play music
    async function playMusic() {

        try {

            await music.play();

            isPlaying = true;

            updateButton();

            if (musicWidget) {
                musicWidget.classList.add("playing");
            }

        } catch (error) {

            isPlaying = false;

            updateButton();

            updateStatus("Tap to Play");

            console.warn("Music could not start:", error);

        }
    }

    // Pause music
    function pauseMusic() {

        music.pause();

        isPlaying = false;

        updateButton();

        if (musicWidget) {
            musicWidget.classList.remove("playing");
        }
    }

    // Play / Pause button
    if (playButton) {

        playButton.addEventListener("click", function () {

            if (music.paused) {
                playMusic();
            } else {
                pauseMusic();
            }

        });

    }

    // Volume control
    if (volumeControl) {

        volumeControl.addEventListener("input", function () {

            const volume = Number(this.value);

            music.volume = Math.max(0, Math.min(1, volume));

        });

    }

    // When music ends
    music.addEventListener("ended", function () {

        isPlaying = false;

        updateButton();

        if (musicWidget) {
            musicWidget.classList.remove("playing");
        }

    });

    // Music error
    music.addEventListener("error", function () {

        isPlaying = false;

        updateButton();

        updateStatus("Music Unavailable");

    });

    // Initial state
    updateButton();

    updateStatus("Ready to Play");

    // Make music controls available to other modules
    RIHA.music = {
        play: playMusic,
        pause: pauseMusic,
        toggle: function () {
            if (music.paused) {
                playMusic();
            } else {
                pauseMusic();
            }
        },
        get isPlaying() {
            return isPlaying;
        }
    };

};

/* =========================================
   PART 4 — LIVE BIRTHDAY COUNTDOWN
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initCountdown = function () {

    // Birthday date
    // Change this date when the actual birthday is confirmed.
    const birthdayDate = new Date("2027-02-26T00:00:00");

    const daysElement = document.querySelector("#countdown-days");
    const hoursElement = document.querySelector("#countdown-hours");
    const minutesElement = document.querySelector("#countdown-minutes");
    const secondsElement = document.querySelector("#countdown-seconds");

    const countdownElement = document.querySelector("#countdown");
    const headingElement = document.querySelector("#countdown-heading");

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {
        console.warn("Countdown elements not found.");
        return;
    }

    function updateCountdown() {

        const now = new Date();

        const difference = birthdayDate.getTime() - now.getTime();

        // Birthday has arrived
        if (difference <= 0) {

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            if (headingElement) {
                headingElement.textContent = "HAPPY BIRTHDAY RIHA FATIMA!";
            }

            if (countdownElement) {
                countdownElement.classList.add("birthday-arrived");
            }

            clearInterval(countdownInterval);

            return;
        }

        // Calculate remaining time
        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        // Display values
        daysElement.textContent = String(days).padStart(2, "0");

        hoursElement.textContent = String(hours).padStart(2, "0");

        minutesElement.textContent = String(minutes).padStart(2, "0");

        secondsElement.textContent = String(seconds).padStart(2, "0");

    }

    // Update immediately
    updateCountdown();

    // Update every second
    const countdownInterval = setInterval(
        updateCountdown,
        1000
    );

    // Save interval reference
    RIHA.countdownInterval = countdownInterval;

};

/* =========================================
   PART 5 — PHOTO GALLERY & LIGHTBOX
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initGallery = function () {

    const gallery = document.querySelector("#gallery-grid");
    const lightbox = document.querySelector(".lightbox");

    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxCaption = document.querySelector("#lightbox-caption");

    const closeButton = document.querySelector("#lightbox-close");
    const previousButton = document.querySelector("#lightbox-prev");
    const nextButton = document.querySelector("#lightbox-next");

    if (!gallery || !lightbox || !lightboxImage) {
        console.warn("Gallery elements not found.");
        return;
    }

    const galleryItems = Array.from(
        gallery.querySelectorAll(".gallery-item")
    );

    let currentIndex = 0;

    function getImage(item) {
        return item.querySelector("img");
    }

    function openLightbox(index) {

        if (!galleryItems.length) return;

        currentIndex =
            (index + galleryItems.length) % galleryItems.length;

        const item = galleryItems[currentIndex];
        const image = getImage(item);

        if (!image) return;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt || "RIHA FATIMA memory";

        if (lightboxCaption) {

            const caption =
                item.querySelector(".gallery-caption");

            lightboxCaption.textContent =
                caption ? caption.textContent : image.alt;

        }

        lightbox.classList.add("active");
        document.body.classList.add("lightbox-open");

        lightbox.setAttribute("aria-hidden", "false");

    }

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.classList.remove("lightbox-open");

        lightbox.setAttribute("aria-hidden", "true");

    }

    function showNext() {
        openLightbox(currentIndex + 1);
    }

    function showPrevious() {
        openLightbox(currentIndex - 1);
    }

    // Open selected photo
    galleryItems.forEach(function (item, index) {

        item.addEventListener("click", function () {
            openLightbox(index);
        });

    });

    // Close button
    if (closeButton) {
        closeButton.addEventListener("click", closeLightbox);
    }

    // Navigation buttons
    if (nextButton) {
        nextButton.addEventListener("click", showNext);
    }

    if (previousButton) {
        previousButton.addEventListener("click", showPrevious);
    }

    // Close when clicking outside the image
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    // Keyboard controls
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showNext();
        }

        if (event.key === "ArrowLeft") {
            showPrevious();
        }

    });

    // Public gallery controls
    RIHA.gallery = {
        open: openLightbox,
        close: closeLightbox,
        next: showNext,
        previous: showPrevious
    };

};

/* =========================================
   PART 6 — INTERACTIVE SURPRISE GIFTS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initGifts = function () {

    const giftGrid = document.querySelector("#gift-grid");

    const revealBox = document.querySelector("#gift-reveal");

    const closeButton = document.querySelector("#gift-reveal-close");

    const revealIcon = document.querySelector("#gift-reveal-icon");

    const revealTitle = document.querySelector("#gift-reveal-title");

    const revealMessage = document.querySelector("#gift-reveal-message");

    if (!giftGrid || !revealBox) {
        console.warn("Gift elements not found.");
        return;
    }

    // Individual surprise messages
    const surprises = [

        {
            icon: "💌",
            title: "A Letter From My Heart",
            message: "RIHA FATIMA ❤️ You are a beautiful part of this world. May your birthday bring you endless happiness, peace and countless reasons to smile."
        },

        {
            icon: "🌹",
            title: "A Thousand Roses",
            message: "Every rose in this world could never express how special you are. May your life always bloom with happiness and beautiful moments."
        },

        {
            icon: "✨",
            title: "A Wish For You",
            message: "May every beautiful dream you carry find its way to reality. May every new morning bring you hope, success and happiness."
        },

        {
            icon: "🎀",
            title: "A Little Reminder",
            message: "Never forget how valuable and special you are. You deserve kindness, respect, happiness and all the beautiful things life has to offer."
        },

        {
            icon: "🦋",
            title: "Your Beautiful Future",
            message: "May your future be brighter than your dreams and may every chapter of your life be filled with beautiful surprises."
        },

        {
            icon: "💎",
            title: "The Final Treasure",
            message: "The greatest gift is not something wrapped in a box. It is the happiness of celebrating another beautiful year of your life. Happy Birthday RIHA FATIMA! 🎂"
        }

    ];

    function openGift(index) {

        const surprise = surprises[index];

        if (!surprise) return;

        if (revealIcon) {
            revealIcon.textContent = surprise.icon;
        }

        if (revealTitle) {
            revealTitle.textContent = surprise.title;
        }

        if (revealMessage) {
            revealMessage.textContent = surprise.message;
        }

        revealBox.classList.add("active");

        revealBox.setAttribute("aria-hidden", "false");

        document.body.classList.add("gift-open");

    }

    function closeGift() {

        revealBox.classList.remove("active");

        revealBox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("gift-open");

    }

    // Attach click events to gift boxes
    const giftBoxes = giftGrid.querySelectorAll(".gift-box");

    giftBoxes.forEach(function (gift, index) {

        gift.setAttribute("role", "button");

        gift.setAttribute("tabindex", "0");

        gift.addEventListener("click", function () {
            openGift(index);
        });

        gift.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openGift(index);

            }

        });

    });

    // Close surprise
    if (closeButton) {
        closeButton.addEventListener("click", closeGift);
    }

    // Click outside reveal box to close
    revealBox.addEventListener("click", function (event) {

        if (event.target === revealBox) {
            closeGift();
        }

    });

    // Escape key
    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            revealBox.classList.contains("active")
        ) {
            closeGift();
        }

    });

    // Public controls
    RIHA.gifts = {
        open: openGift,
        close: closeGift
    };

};

/* =========================================
   PART 7 — BIRTHDAY CAKE & CANDLES
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initCake = function () {

    const cake = document.querySelector("#cake-visual");

    const cakeMessage = document.querySelector("#cake-message");

    if (!cake) {
        console.warn("Birthday cake element not found.");
        return;
    }

    const candles = Array.from(
        cake.querySelectorAll(".candle")
    );

    const flames = Array.from(
        cake.querySelectorAll(".flame")
    );

    let candlesBlown = false;

    function blowCandles() {

        if (candlesBlown) {

            // Allow the candles to be lit again
            candles.forEach(function (candle) {
                candle.classList.remove("blown");
            });

            flames.forEach(function (flame) {
                flame.style.display = "";
            });

            candlesBlown = false;

            if (cakeMessage) {
                cakeMessage.textContent = "Make a wish and blow the candles! 🕯️";
            }

            return;
        }

        // Turn off every candle
        candles.forEach(function (candle) {
            candle.classList.add("blown");
        });

        flames.forEach(function (flame) {
            flame.style.display = "none";
        });

        candlesBlown = true;

        if (cakeMessage) {
            cakeMessage.textContent =
                "HAPPY BIRTHDAY RIHA FATIMA! 🎉 May all your beautiful wishes come true! ❤️";
        }

        // Celebration effect
        if (typeof RIHA.confetti === "function") {
            RIHA.confetti(100);
        }

        // Birthday music
        if (
            RIHA.music &&
            !RIHA.music.isPlaying
        ) {
            RIHA.music.play();
        }

    }

    // Cake click interaction
    cake.addEventListener("click", blowCandles);

    // Keyboard accessibility
    cake.setAttribute("role", "button");

    cake.setAttribute("tabindex", "0");

    cake.setAttribute(
        "aria-label",
        "Click to blow out the birthday candles"
    );

    cake.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            blowCandles();

        }

    });

    // Public cake controls
    RIHA.cake = {
        blow: blowCandles,

        get candlesBlown() {
            return candlesBlown;
        }

    };

};

/* =========================================
   PART 8 — BIRTHDAY WISH GENERATOR
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initWishes = function () {

    const wishSection = document.querySelector(".wish-reveal");

    const wishButton = document.querySelector("#generate-wish");

    const wishText = document.querySelector("#wish-text");

    if (!wishSection || !wishText) {
        console.warn("Birthday wish elements not found.");
        return;
    }

    const wishes = [

        "May your life always be filled with happiness, peace and endless beautiful moments. ❤️",

        "May every dream in your heart find its way into reality. Keep shining, RIHA FATIMA! ✨",

        "May this new chapter bring you success, laughter and unforgettable memories. 🌹",

        "May you always find a reason to smile and strength to achieve everything you dream of. 🦋",

        "May your days be as beautiful as the wishes people make for you today. 🎀",

        "Wishing you a future full of opportunities, wonderful surprises and countless blessings. 💎",

        "May every sunrise bring you new hope and every sunset leave you with beautiful memories. 🌅",

        "May happiness follow you wherever life takes you. You deserve all the good things in this world. ❤️",

        "May your birthday be the beginning of your most wonderful year yet. 🎂",

        "May your heart always stay hopeful, your dreams stay alive and your journey stay beautiful. 🌷"

    ];

    let lastWishIndex = -1;

    function generateWish() {

        let randomIndex;

        // Avoid showing the same wish twice in a row
        do {

            randomIndex = Math.floor(
                Math.random() * wishes.length
            );

        } while (
            wishes.length > 1 &&
            randomIndex === lastWishIndex
        );

        lastWishIndex = randomIndex;

        // Restart animation
        wishText.classList.remove("wish-animation");

        void wishText.offsetWidth;

        wishText.textContent = wishes[randomIndex];

        wishText.classList.add("wish-animation");

        wishSection.classList.add("active");

    }

    // Button interaction
    if (wishButton) {

        wishButton.addEventListener("click", generateWish);

    }

    // Initial message
    wishText.textContent =
        "A beautiful wish is waiting for you... ✨";

    // Public controls
    RIHA.wishes = {
        generate: generateWish
    };

};

/* =========================================
   PART 9 — SECRET ENVELOPE SURPRISE
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initEnvelope = function () {

    const envelope = document.querySelector(".surprise-envelope");

    const envelopeIcon = envelope
        ? envelope.querySelector(".envelope-icon")
        : null;

    const envelopeMessage = envelope
        ? envelope.querySelector(".envelope-message")
        : null;

    const messageText = document.querySelector("#envelope-message-text");

    if (!envelope || !envelopeMessage || !messageText) {
        console.warn("Secret envelope elements not found.");
        return;
    }

    let isOpen = false;

    const secretMessage = `
RIHA FATIMA ❤️

Some moments become memories
Some memories become treasures

And some people make ordinary days
feel incredibly special

Today is your day
A new chapter of your beautiful journey

May your life always be filled with
happiness peace success and countless smiles

Never stop believing in your dreams
Never stop being the wonderful person you are

HAPPY BIRTHDAY 🌹🎂
    `;

    function openEnvelope() {

        if (isOpen) return;

        isOpen = true;

        envelope.classList.add("open");

        envelopeMessage.classList.add("active");

        envelope.setAttribute("aria-expanded", "true");

        messageText.textContent = secretMessage.trim();

        if (envelopeIcon) {
            envelopeIcon.textContent = "💌";
        }

        if (typeof RIHA.confetti === "function") {
            RIHA.confetti(35);
        }

    }

    function closeEnvelope() {

        isOpen = false;

        envelope.classList.remove("open");

        envelopeMessage.classList.remove("active");

        envelope.setAttribute("aria-expanded", "false");

        if (envelopeIcon) {
            envelopeIcon.textContent = "✉️";
        }

    }

    // Envelope click
    envelope.addEventListener("click", function (event) {

        if (event.target.closest(".envelope-message")) return;

        if (isOpen) {
            closeEnvelope();
        } else {
            openEnvelope();
        }

    });

    // Keyboard support
    envelope.setAttribute("role", "button");

    envelope.setAttribute("tabindex", "0");

    envelope.setAttribute("aria-expanded", "false");

    envelope.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            if (isOpen) {
                closeEnvelope();
            } else {
                openEnvelope();
            }

        }

    });

    // Public controls
    RIHA.envelope = {
        open: openEnvelope,
        close: closeEnvelope,

        get isOpen() {
            return isOpen;
        }

    };

};

/* =========================================
   PART 10 — FINAL BIRTHDAY CELEBRATION
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initFinalCelebration = function () {

    const finalSection = document.querySelector(".final-section");

    const finalHeading = document.querySelector("#final-heading");

    const finalMessage = document.querySelector("#final-message");

    const celebrateButton = document.querySelector("#final-celebrate");

    if (!finalSection) {
        console.warn("Final celebration section not found.");
        return;
    }

    let celebrationStarted = false;

    function celebrate() {

        celebrationStarted = true;

        // Reveal final section
        finalSection.classList.add("active");

        // Update heading
        if (finalHeading) {
            finalHeading.textContent =
                "HAPPY BIRTHDAY RIHA FATIMA! ❤️";
        }

        // Special message
        if (finalMessage) {

            finalMessage.textContent =
                "May your new year of life be filled with beautiful beginnings endless happiness and dreams coming true. Keep shining and keep smiling! 🌹✨";
        }

        // Confetti celebration
        if (typeof RIHA.confetti === "function") {
            RIHA.confetti(180);
        }

        // Start music if available
        if (RIHA.music && !RIHA.music.isPlaying) {
            RIHA.music.play();
        }

        // Scroll to celebration
        finalSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

    if (celebrateButton) {

        celebrateButton.addEventListener("click", celebrate);

    }

    // Public controls
    RIHA.finalCelebration = {
        celebrate: celebrate,

        get started() {
            return celebrationStarted;
        }

    };

};

/* =========================================
   PART 11 — DYNAMIC FOOTER & DETAILS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initFooter = function () {

    const footerYear = document.querySelector("#footer-year");

    const footer = document.querySelector("#website-footer");

    const footerName = document.querySelector("#footer-name");

    const birthdayName = "RIHA FATIMA";

    // Automatically update year
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    // Update footer name
    if (footerName) {
        footerName.textContent = birthdayName;
    }

    // Update footer accessibility label
    if (footer) {
        footer.setAttribute(
            "aria-label",
            "Birthday website dedicated to " + birthdayName
        );
    }

    // Update document title
    document.title = "Happy Birthday " + birthdayName + " 🌹";

    // Add a finished loading class
    document.body.classList.add("website-ready");

    // Public footer details
    RIHA.footer = {
        name: birthdayName,
        year: new Date().getFullYear()
    };

};

/* =========================================
   PART 12 — PREMIUM LOADING SCREEN
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initLoading = function () {

    const loadingScreen = document.querySelector("#loading-screen");

    if (!loadingScreen) {
        console.warn("Loading screen element not found.");
        return;
    }

    let loadingFinished = false;

    function finishLoading() {

        if (loadingFinished) return;

        loadingFinished = true;

        loadingScreen.classList.add("loaded");

        // Remove loading screen after transition
        loadingScreen.addEventListener("transitionend", function () {

            loadingScreen.style.display = "none";

        }, { once: true });

        // Fallback if transition event does not fire
        setTimeout(function () {

            loadingScreen.style.display = "none";

        }, 1500);

    }

    // Wait until the page is completely loaded
    if (document.readyState === "complete") {

        finishLoading();

    } else {

        window.addEventListener("load", finishLoading, {
            once: true
        });

    }

    // Public controls
    RIHA.loading = {
        finish: finishLoading,

        get finished() {
            return loadingFinished;
        }

    };

};

/* =========================================
   PART 13 — PREMIUM MOBILE NAVIGATION
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initPremiumNavigation = function () {

    const menuToggle = document.querySelector("#menu-toggle");

    const navLinks = document.querySelector("#nav-links");

    const navigation = document.querySelector("#main-navigation");

    if (!navLinks) {
        console.warn("Navigation links not found.");
        return;
    }

    const links = Array.from(
        navLinks.querySelectorAll("a[href^='#']")
    );

    function closeMenu() {

        navLinks.classList.remove("active");

        if (menuToggle) {

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    }

    function toggleMenu() {

        const isOpen = navLinks.classList.toggle("active");

        if (menuToggle) {

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        }

    }

    // Mobile menu button
    if (menuToggle) {

        menuToggle.addEventListener("click", toggleMenu);

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Toggle navigation");

    }

    // Close menu after selecting a link
    links.forEach(function (link) {

        link.addEventListener("click", function () {

            closeMenu();

        });

    });

    // Close menu on outside click
    document.addEventListener("click", function (event) {

        if (
            navigation &&
            !navigation.contains(event.target)
        ) {

            closeMenu();

        }

    });

    // Close menu with Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // Highlight active navigation section
    const sections = links
        .map(function (link) {

            const id = link.getAttribute("href");

            return id ? document.querySelector(id) : null;

        })
        .filter(Boolean);

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                links.forEach(function (link) {

                    const isActive =
                        link.getAttribute("href") === "#" + entry.target.id;

                    link.classList.toggle("active", isActive);

                    if (isActive) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }

                });

            });

        }, {
            rootMargin: "-30% 0px -60% 0px"
        });

        sections.forEach(function (section) {
            observer.observe(section);
        });

    }

    // Public navigation controls
    RIHA.navigation = {
        open: function () {

            navLinks.classList.add("active");

            if (menuToggle) {
                menuToggle.setAttribute("aria-expanded", "true");
            }

        },

        close: closeMenu,

        toggle: toggleMenu

    };

};

/* =========================================
   PART 14 — PREMIUM SCROLL REVEAL
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initScrollAnimations = function () {

    const revealElements = document.querySelectorAll(".reveal");

    if (!revealElements.length) {
        console.warn("No reveal elements found.");
        return;
    }

    // Fallback for browsers without IntersectionObserver
    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

        return;
    }

    const observer = new IntersectionObserver(

        function (entries, currentObserver) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Stop observing once revealed
                    currentObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }

    );

    revealElements.forEach(function (element, index) {

        // Small staggered delay
        element.style.transitionDelay =
            Math.min(index % 5, 4) * 80 + "ms";

        observer.observe(element);

    });

    // Public animation controls
    RIHA.scrollAnimations = {

        revealAll: function () {

            revealElements.forEach(function (element) {

                element.classList.add("visible");

                observer.unobserve(element);

            });

        },

        refresh: function () {

            revealElements.forEach(function (element) {

                if (!element.classList.contains("visible")) {
                    observer.observe(element);
                }

            });

        }

    };

};

/* =========================================
   PART 15 — SCROLL PROGRESS & BACK TO TOP
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initScrollTools = function () {

    const backToTop = document.querySelector("#back-to-top");

    const progressBar = document.querySelector("#scroll-progress");

    let ticking = false;

    function updateScroll() {

        const scrollTop =
            window.scrollY || document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        // Update progress bar
        if (progressBar) {

            progressBar.style.width = progress + "%";

            progressBar.setAttribute(
                "aria-valuenow",
                String(Math.round(progress))
            );

        }

        // Show or hide back-to-top button
        if (backToTop) {

            backToTop.classList.toggle(
                "visible",
                scrollTop > 450
            );

        }

        ticking = false;

    }

    function requestScrollUpdate() {

        if (!ticking) {

            ticking = true;

            window.requestAnimationFrame(updateScroll);

        }

    }

    // Scroll listener
    window.addEventListener(
        "scroll",
        requestScrollUpdate,
        { passive: true }
    );

    // Back to top
    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        backToTop.setAttribute(
            "aria-label",
            "Back to top"
        );

    }

    // Initial update
    updateScroll();

    // Public controls
    RIHA.scrollTools = {
        update: updateScroll,

        top: function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    };

};

/* =========================================
   PART 16 — PREMIUM SOUND EFFECTS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initSoundEffects = function () {

    let soundEnabled = true;

    let audioContext = null;

    function getAudioContext() {

        if (!audioContext) {

            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) return null;

            audioContext = new AudioContextClass();

        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        return audioContext;

    }

    // Generate a soft original sound
    function playTone(frequency, duration, volume) {

        if (!soundEnabled) return;

        const context = getAudioContext();

        if (!context) return;

        const oscillator = context.createOscillator();

        const gain = context.createGain();

        const now = context.currentTime;

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            frequency,
            now
        );

        gain.gain.setValueAtTime(
            0.0001,
            now
        );

        gain.gain.exponentialRampToValueAtTime(
            volume,
            now + 0.02
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + duration
        );

        oscillator.connect(gain);

        gain.connect(context.destination);

        oscillator.start(now);

        oscillator.stop(now + duration + 0.03);

    }

    // Different sound effects
    const sounds = {

        click: function () {
            playTone(520, 0.12, 0.035);
        },

        success: function () {
            playTone(660, 0.16, 0.045);

            setTimeout(function () {
                playTone(880, 0.22, 0.045);
            }, 120);
        },

        gift: function () {
            playTone(523, 0.18, 0.045);

            setTimeout(function () {
                playTone(784, 0.25, 0.045);
            }, 150);
        },

        celebration: function () {
            playTone(523, 0.25, 0.05);

            setTimeout(function () {
                playTone(659, 0.25, 0.05);
            }, 130);

            setTimeout(function () {
                playTone(784, 0.35, 0.05);
            }, 260);
        }

    };

    // Sound toggle button
    const soundToggle = document.querySelector("#sound-toggle");

    function updateSoundButton() {

        if (!soundToggle) return;

        soundToggle.textContent = soundEnabled ? "🔊" : "🔇";

        soundToggle.setAttribute(
            "aria-label",
            soundEnabled ? "Turn sounds off" : "Turn sounds on"
        );

        soundToggle.setAttribute(
            "aria-pressed",
            String(soundEnabled)
        );

    }

    if (soundToggle) {

        soundToggle.addEventListener("click", function () {

            soundEnabled = !soundEnabled;

            updateSoundButton();

            if (soundEnabled) {
                sounds.success();
            }

        });

    }

    // Initial state
    updateSoundButton();

    // Public sound controls
    RIHA.sounds = {

        play: function (name) {

            if (sounds[name]) {
                sounds[name]();
            }

        },

        enable: function () {
            soundEnabled = true;
            updateSoundButton();
        },

        disable: function () {
            soundEnabled = false;
            updateSoundButton();
        },

        get enabled() {
            return soundEnabled;
        }

    };

};

/* =========================================
   PART 17 — TYPEWRITER TEXT ANIMATION
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initTypewriter = function () {

    const typewriter = document.querySelector("#typewriter-text");

    if (!typewriter) {
        console.warn("Typewriter element not found.");
        return;
    }

    const messages = [
        "A Beautiful Day For A Beautiful Soul",
        "Today The World Celebrates You",
        "Happy Birthday RIHA FATIMA",
        "Your New Chapter Begins Today"
    ];

    let messageIndex = 0;

    let characterIndex = 0;

    let deleting = false;

    let timer = null;

    const typingSpeed = 85;

    const deletingSpeed = 45;

    const pauseAfterTyping = 1600;

    const pauseAfterDeleting = 350;

    function type() {

        const currentMessage = messages[messageIndex];

        if (!deleting) {

            typewriter.textContent =
                currentMessage.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentMessage.length) {

                deleting = true;

                timer = setTimeout(type, pauseAfterTyping);

                return;

            }

            timer = setTimeout(type, typingSpeed);

        } else {

            typewriter.textContent =
                currentMessage.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {

                deleting = false;

                messageIndex =
                    (messageIndex + 1) % messages.length;

                timer = setTimeout(type, pauseAfterDeleting);

                return;

            }

            timer = setTimeout(type, deletingSpeed);

        }

    }

    // Respect reduced-motion preferences
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reduceMotion.matches) {

        typewriter.textContent = messages[0];

        return;

    }

    // Start animation
    type();

    // Public controls
    RIHA.typewriter = {

        stop: function () {

            clearTimeout(timer);

        },

        restart: function () {

            clearTimeout(timer);

            messageIndex = 0;

            characterIndex = 0;

            deleting = false;

            type();

        }

    };

};

/* =========================================
   PART 18 — FLOATING HEART ANIMATION
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initHearts = function () {

    const heartContainer =
        document.querySelector("#heart-container");

    if (!heartContainer) {
        console.warn("Heart container not found.");
        return;
    }

    const heartSymbols = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💝",
        "💓",
        "💞"
    ];

    const MAX_HEARTS = 35;

    let activeHearts = 0;

    function createHeart(x, y) {

        if (activeHearts >= MAX_HEARTS) return;

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent =
            heartSymbols[
                Math.floor(Math.random() * heartSymbols.length)
            ];

        const size = 14 + Math.random() * 24;

        const horizontalDrift =
            (Math.random() - 0.5) * 120;

        const duration =
            2.5 + Math.random() * 2;

        heart.style.left = x + "px";

        heart.style.top = y + "px";

        heart.style.fontSize = size + "px";

        heart.style.setProperty(
            "--heart-drift",
            horizontalDrift + "px"
        );

        heart.style.animationDuration = duration + "s";

        heartContainer.appendChild(heart);

        activeHearts++;

        heart.addEventListener("animationend", function () {

            heart.remove();

            activeHearts--;

        }, { once: true });

    }

    function createHeartBurst(x, y, amount = 5) {

        for (let i = 0; i < amount; i++) {

            const offsetX = (Math.random() - 0.5) * 80;

            const offsetY = (Math.random() - 0.5) * 50;

            createHeart(
                x + offsetX,
                y + offsetY
            );

        }

    }

    // Desktop and mobile interaction
    document.addEventListener("click", function (event) {

        // Ignore clicks on controls and interactive elements
        if (
            event.target.closest(
                "button, a, input, textarea, select, .lightbox, .gift-reveal"
            )
        ) {
            return;
        }

        createHeartBurst(
            event.clientX,
            event.clientY,
            3
        );

    });

    // Public heart controls
    RIHA.hearts = {

        create: createHeart,

        burst: createHeartBurst,

        clear: function () {

            heartContainer.innerHTML = "";

            activeHearts = 0;

        }

    };

};

/* =========================================
   PART 19 — PREMIUM PHOTO SLIDESHOW
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initSlideshow = function () {

    const slideshow = document.querySelector("#birthday-slideshow");

    if (!slideshow) {
        console.warn("Slideshow element not found.");
        return;
    }

    const slides = Array.from(
        slideshow.querySelectorAll(".slide")
    );

    const previousButton =
        document.querySelector("#slide-prev");

    const nextButton =
        document.querySelector("#slide-next");

    const playButton =
        document.querySelector("#slide-play");

    const counter =
        document.querySelector("#slide-counter");

    if (!slides.length) return;

    let currentSlide = 0;

    let slideshowTimer = null;

    let isPlaying = false;

    const intervalTime = 4000;

    function showSlide(index) {

        currentSlide =
            (index + slides.length) % slides.length;

        slides.forEach(function (slide, i) {

            const active = i === currentSlide;

            slide.classList.toggle("active", active);

            slide.setAttribute(
                "aria-hidden",
                String(!active)
            );

        });

        if (counter) {

            counter.textContent =
                (currentSlide + 1) + " / " + slides.length;

        }

    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function stopSlideshow() {

        clearInterval(slideshowTimer);

        slideshowTimer = null;

        isPlaying = false;

        updatePlayButton();

    }

    function startSlideshow() {

        if (slides.length < 2 || isPlaying) return;

        slideshowTimer = setInterval(
            nextSlide,
            intervalTime
        );

        isPlaying = true;

        updatePlayButton();

    }

    function updatePlayButton() {

        if (!playButton) return;

        playButton.textContent =
            isPlaying ? "❚❚" : "▶";

        playButton.setAttribute(
            "aria-label",
            isPlaying ? "Pause slideshow" : "Play slideshow"
        );

    }

    // Navigation buttons
    if (nextButton) {

        nextButton.addEventListener("click", function () {

            nextSlide();

            if (isPlaying) {
                stopSlideshow();
            }

        });

    }

    if (previousButton) {

        previousButton.addEventListener("click", function () {

            previousSlide();

            if (isPlaying) {
                stopSlideshow();
            }

        });

    }

    // Play and pause
    if (playButton) {

        playButton.addEventListener("click", function () {

            if (isPlaying) {
                stopSlideshow();
            } else {
                startSlideshow();
            }

        });

    }

    // Initial slide
    showSlide(0);

    updatePlayButton();

    // Public slideshow controls
    RIHA.slideshow = {

        next: nextSlide,

        previous: previousSlide,

        play: startSlideshow,

        pause: stopSlideshow,

        show: showSlide,

        get current() {
            return currentSlide;
        }

    };

};

/* =========================================
   PART 20 — BIRTHDAY MEMORY TIMELINE
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initTimeline = function () {

    const timeline = document.querySelector("#memory-timeline");

    if (!timeline) {
        console.warn("Memory timeline not found.");
        return;
    }

    const memoryCards = Array.from(
        timeline.querySelectorAll(".memory-card")
    );

    const memories = [

        {
            title: "A Beautiful Beginning",
            description: "Every beautiful journey begins with a special moment. This is a reminder of the beginning of wonderful memories."
        },

        {
            title: "Little Moments",
            description: "Sometimes the smallest moments become the most unforgettable memories. May your life always be full of them."
        },

        {
            title: "Beautiful Smiles",
            description: "A smile can make an ordinary day feel extraordinary. May you always have countless reasons to smile."
        },

        {
            title: "Dreams & Adventures",
            description: "Every new year brings new possibilities. May your next chapter be full of exciting adventures and beautiful achievements."
        },

        {
            title: "A New Chapter",
            description: "Today is another beginning. May the road ahead be filled with peace, success and happiness."
        }

    ];

    // Add keyboard support and interaction
    memoryCards.forEach(function (card, index) {

        const memory = memories[index];

        if (!memory) return;

        card.setAttribute("tabindex", "0");

        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            "Open memory: " + memory.title
        );

        function toggleMemory() {

            const isOpen = card.classList.toggle("expanded");

            card.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        }

        card.addEventListener("click", toggleMemory);

        card.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                toggleMemory();

            }

        });

    });

    // Public timeline controls
    RIHA.timeline = {

        expandAll: function () {

            memoryCards.forEach(function (card) {

                card.classList.add("expanded");

                card.setAttribute("aria-expanded", "true");

            });

        },

        collapseAll: function () {

            memoryCards.forEach(function (card) {

                card.classList.remove("expanded");

                card.setAttribute("aria-expanded", "false");

            });

        },

        get totalMemories() {
            return memoryCards.length;
        }

    };

};

/* =========================================
   PART 21 — COPY BIRTHDAY MESSAGE
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initCopyMessage = function () {

    const copyButton =
        document.querySelector("#copy-birthday-message");

    const messageElement =
        document.querySelector("#copy-message-text");

    if (!copyButton || !messageElement) {
        console.warn("Copy message elements not found.");
        return;
    }

    const birthdayMessage = `
HAPPY BIRTHDAY RIHA FATIMA! 🌹❤️

May your life always be filled with happiness,
peace, beautiful memories and endless blessings.

May every dream become a beautiful reality
and every new day bring you another reason to smile.

Keep shining and keep believing in yourself.

Wishing you the most beautiful birthday ever! 🎂✨
    `.trim();

    async function copyMessage() {

        try {

            await navigator.clipboard.writeText(
                birthdayMessage
            );

            copyButton.textContent = "✓ Copied!";

            if (typeof RIHA.showToast === "function") {
                RIHA.showToast("Birthday message copied successfully!");
            }

        } catch (error) {

            // Fallback for unsupported clipboard access
            messageElement.value = birthdayMessage;

            messageElement.removeAttribute("readonly");

            messageElement.focus();

            messageElement.select();

            const copied = document.execCommand("copy");

            messageElement.setAttribute("readonly", "");

            if (copied) {

                copyButton.textContent = "✓ Copied!";

            } else {

                copyButton.textContent = "Select & Copy";

            }

        }

        setTimeout(function () {

            copyButton.textContent = "Copy Message";

        }, 2500);

    }

    copyButton.addEventListener("click", copyMessage);

    // Public controls
    RIHA.copyMessage = {
        copy: copyMessage,
        text: birthdayMessage
    };

};

/* =========================================
   PART 22 — BIRTHDAY THEME SWITCHER
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initThemeSwitcher = function () {

    const themeButtons = document.querySelectorAll("[data-theme]");

    if (!themeButtons.length) {
        console.warn("Theme buttons not found.");
        return;
    }

    const availableThemes = [
        "rose",
        "lavender",
        "midnight",
        "gold"
    ];

    function applyTheme(theme) {

        if (!availableThemes.includes(theme)) {
            return;
        }

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        themeButtons.forEach(function (button) {

            const active =
                button.getAttribute("data-theme") === theme;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        RIHA.currentTheme = theme;

    }

    // Theme button events
    themeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedTheme =
                button.getAttribute("data-theme");

            applyTheme(selectedTheme);

            if (RIHA.sounds) {
                RIHA.sounds.play("click");
            }

            if (typeof RIHA.showToast === "function") {

                RIHA.showToast(
                    selectedTheme.toUpperCase() + " theme activated!"
                );

            }

        });

    });

    // Default theme
    applyTheme("rose");

    // Public theme controls
    RIHA.theme = {
        set: applyTheme,

        get current() {
            return RIHA.currentTheme;
        },

        available: availableThemes
    };

};

/* =========================================
   PART 23 — PHOTO UPLOAD & PREVIEW
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initPhotoUpload = function () {

    const fileInput =
        document.querySelector("#photo-upload");

    const previewContainer =
        document.querySelector("#photo-upload-preview");

    const clearButton =
        document.querySelector("#clear-uploaded-photos");

    if (!fileInput || !previewContainer) {
        console.warn("Photo upload elements not found.");
        return;
    }

    const MAX_FILES = 10;

    const MAX_FILE_SIZE = 8 * 1024 * 1024;

    let uploadedPhotos = [];

    function showToast(message) {

        if (typeof RIHA.showToast === "function") {
            RIHA.showToast(message);
        } else {
            alert(message);
        }

    }

    function displayPhotos() {

        previewContainer.innerHTML = "";

        uploadedPhotos.forEach(function (photo, index) {

            const card = document.createElement("div");

            card.className = "uploaded-photo-card";

            const image = document.createElement("img");

            image.src = photo.url;

            image.alt = "Uploaded birthday memory " + (index + 1);

            const removeButton = document.createElement("button");

            removeButton.type = "button";

            removeButton.textContent = "×";

            removeButton.setAttribute(
                "aria-label",
                "Remove uploaded photo " + (index + 1)
            );

            removeButton.addEventListener("click", function () {

                URL.revokeObjectURL(photo.url);

                uploadedPhotos.splice(index, 1);

                displayPhotos();

            });

            card.appendChild(image);

            card.appendChild(removeButton);

            previewContainer.appendChild(card);

        });

    }

    // Handle photo selection
    fileInput.addEventListener("change", function () {

        const selectedFiles = Array.from(fileInput.files || []);

        if (uploadedPhotos.length + selectedFiles.length > MAX_FILES) {

            showToast("You can select up to 10 photos.");

            fileInput.value = "";

            return;

        }

        selectedFiles.forEach(function (file) {

            if (!file.type.startsWith("image/")) {
                showToast("Please select image files only.");
                return;
            }

            if (file.size > MAX_FILE_SIZE) {

                showToast("Each photo must be smaller than 8 MB.");

                return;

            }

            const imageURL = URL.createObjectURL(file);

            uploadedPhotos.push({
                file: file,
                url: imageURL
            });

        });

        displayPhotos();

        fileInput.value = "";

    });

    // Clear all uploaded previews
    if (clearButton) {

        clearButton.addEventListener("click", function () {

            uploadedPhotos.forEach(function (photo) {

                URL.revokeObjectURL(photo.url);

            });

            uploadedPhotos = [];

            displayPhotos();

            showToast("Uploaded previews cleared.");

        });

    }

    // Public photo controls
    RIHA.photoUpload = {

        clear: function () {

            uploadedPhotos.forEach(function (photo) {

                URL.revokeObjectURL(photo.url);

            });

            uploadedPhotos = [];

            displayPhotos();

        },

        get count() {
            return uploadedPhotos.length;
        }

    };

};

/* =========================================
   PART 24 — BIRTHDAY AGE & MESSAGE GENERATOR
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initBirthdayMessages = function () {

    const messageButton =
        document.querySelector("#generate-birthday-message");

    const messageOutput =
        document.querySelector("#birthday-message-output");

    const ageOutput =
        document.querySelector("#birthday-age");

    if (!messageButton && !messageOutput && !ageOutput) {
        console.warn("Birthday message elements not found.");
        return;
    }

    const birthdayMessages = [

        "May your birthday bring you endless happiness and beautiful memories. 🌸",

        "A new chapter begins today. May it be filled with peace, joy and countless blessings. ✨",

        "You deserve a day as wonderful as the happiness you bring into the world. 💗",

        "May every little wish in your heart find its way towards becoming reality. 🌷",

        "Another year of beautiful memories, new dreams and countless reasons to smile. 🎀",

        "May your journey ahead be filled with love, laughter and unforgettable moments. 💫",

        "Today is all about celebrating the wonderful person you are. Happy Birthday! ❤️"

    ];

    let previousMessage = -1;

    function generateMessage() {

        if (!messageOutput) return;

        let randomIndex;

        do {

            randomIndex = Math.floor(
                Math.random() * birthdayMessages.length
            );

        } while (
            birthdayMessages.length > 1 &&
            randomIndex === previousMessage
        );

        previousMessage = randomIndex;

        messageOutput.style.opacity = "0";

        setTimeout(function () {

            messageOutput.textContent =
                birthdayMessages[randomIndex];

            messageOutput.style.opacity = "1";

        }, 250);

    }

    function calculateAge(day, month, year) {

        const today = new Date();

        let age = today.getFullYear() - year;

        const birthdayThisYear = new Date(
            today.getFullYear(),
            month - 1,
            day
        );

        if (today < birthdayThisYear) {
            age--;
        }

        return age;

    }

    // Birthday details will be added later.
    // Example: day = 15, month = 6, year = 2005

    const birthdayDetails = {
        day: null,
        month: null,
        year: null
    };

    if (
        ageOutput &&
        birthdayDetails.day &&
        birthdayDetails.month &&
        birthdayDetails.year
    ) {

        ageOutput.textContent = calculateAge(
            birthdayDetails.day,
            birthdayDetails.month,
            birthdayDetails.year
        );

    }

    if (messageButton) {

        messageButton.addEventListener(
            "click",
            generateMessage
        );

    }

    RIHA.birthdayMessages = {
        generate: generateMessage,
        calculateAge: calculateAge
    };

};

/* =========================================
   PART 25 — SPECIAL BIRTHDAY GREETING
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initGreetingAnimation = function () {

    const greeting =
        document.querySelector("#special-birthday-greeting");

    const replayButton =
        document.querySelector("#replay-greeting");

    if (!greeting) {
        console.warn("Birthday greeting element not found.");
        return;
    }

    const greetingLines = [
        "A beautiful day...",
        "A beautiful soul...",
        "A thousand reasons to celebrate...",
        "And one very special name...",
        "RIHA FATIMA 🌹"
    ];

    let currentLine = 0;
    let animationTimer = null;

    function playGreeting() {

        clearTimeout(animationTimer);

        currentLine = 0;

        greeting.innerHTML = "";

        greeting.classList.remove("greeting-active");

        function showNextLine() {

            if (currentLine >= greetingLines.length) {
                greeting.classList.add("greeting-active");
                return;
            }

            const line = document.createElement("div");

            line.className = "greeting-line";

            line.textContent = greetingLines[currentLine];

            greeting.appendChild(line);

            requestAnimationFrame(function () {
                line.classList.add("visible");
            });

            currentLine++;

            animationTimer = setTimeout(
                showNextLine,
                1300
            );

        }

        showNextLine();

    }

    if (replayButton) {

        replayButton.addEventListener(
            "click",
            playGreeting
        );

    }

    RIHA.greeting = {
        play: playGreeting,
        stop: function () {
            clearTimeout(animationTimer);
        }
    };

};

/* =========================================
   PART 26 — SPECIAL BIRTHDAY QUIZ
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initBirthdayQuiz = function () {

    const quizContainer =
        document.querySelector("#birthday-quiz");

    const questionElement =
        document.querySelector("#quiz-question");

    const optionsContainer =
        document.querySelector("#quiz-options");

    const resultElement =
        document.querySelector("#quiz-result");

    const nextButton =
        document.querySelector("#quiz-next");

    if (
        !quizContainer ||
        !questionElement ||
        !optionsContainer ||
        !resultElement
    ) {
        console.warn("Birthday quiz elements not found.");
        return;
    }

    const questions = [

        {
            question: "What makes a birthday truly special?",
            options: [
                "Beautiful gifts 🎁",
                "Lovely memories 💗",
                "A day full of happiness 🌸"
            ],
            answer: 2,
            message: "Exactly! Happiness makes every moment special. ✨"
        },

        {
            question: "What should every new year bring?",
            options: [
                "More dreams 🌙",
                "More blessings 🤍",
                "More beautiful memories 🌷"
            ],
            answer: 1,
            message: "May every new year bring countless blessings! 💫"
        },

        {
            question: "What is the best birthday surprise?",
            options: [
                "A magical celebration 🎀",
                "A heartfelt message 💌",
                "A surprise full of love ❤️"
            ],
            answer: 2,
            message: "A little love can make a day unforgettable! 🌹"
        }

    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {

        answered = false;

        const question = questions[currentQuestion];

        questionElement.textContent = question.question;

        optionsContainer.innerHTML = "";

        resultElement.textContent = "";

        nextButton.hidden = true;

        question.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "quiz-option";

            button.textContent = option;

            button.addEventListener("click", function () {

                if (answered) return;

                answered = true;

                const correct = index === question.answer;

                if (correct) score++;

                resultElement.textContent = correct
                    ? question.message
                    : "Beautiful choice! Every answer deserves a smile. 💗";

                Array.from(optionsContainer.children).forEach(
                    function (item) {
                        item.disabled = true;
                    }
                );

                nextButton.hidden = false;

            });

            optionsContainer.appendChild(button);

        });

    }

    function showFinalResult() {

        questionElement.textContent =
            "You completed the birthday quiz! 🎉";

        optionsContainer.innerHTML = "";

        resultElement.textContent =
            "Your score: " + score + " / " + questions.length +
            " — May your birthday be filled with happiness! 🌹";

        nextButton.textContent = "Play Again";

    }

    nextButton.addEventListener("click", function () {

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            showQuestion();

        } else {

            currentQuestion = 0;

            showFinalResult();

        }

    });

    showQuestion();

    RIHA.birthdayQuiz = {
        restart: function () {
            currentQuestion = 0;
            score = 0;
            showQuestion();
            nextButton.textContent = "Next Question";
        }
    };

};

/* =========================================
   PART 27 — SURPRISE COUNTDOWN REVEAL
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initSurpriseCountdown = function () {

    const countdownElement =
        document.querySelector("#surprise-countdown");

    const revealButton =
        document.querySelector("#reveal-surprise");

    const surpriseContent =
        document.querySelector("#surprise-countdown-content");

    if (!countdownElement || !revealButton || !surpriseContent) {
        console.warn("Surprise countdown elements not found.");
        return;
    }

    let countdownTimer = null;

    let remainingSeconds = 10;

    function updateDisplay() {

        const seconds = String(
            remainingSeconds
        ).padStart(2, "0");

        countdownElement.textContent = seconds;

    }

    function reveal() {

        clearInterval(countdownTimer);

        countdownElement.textContent = "🎉";

        surpriseContent.hidden = false;

        revealButton.hidden = true;

        surpriseContent.classList.add("surprise-revealed");

        if (typeof RIHA.confetti === "function") {
            RIHA.confetti(80);
        }

        if (
            RIHA.music &&
            typeof RIHA.music.play === "function"
        ) {
            RIHA.music.play();
        }

    }

    function startCountdown() {

        clearInterval(countdownTimer);

        remainingSeconds = 10;

        surpriseContent.hidden = true;

        revealButton.hidden = false;

        revealButton.disabled = true;

        updateDisplay();

        countdownTimer = setInterval(function () {

            remainingSeconds--;

            updateDisplay();

            if (remainingSeconds <= 0) {

                clearInterval(countdownTimer);

                revealButton.disabled = false;

                reveal();

            }

        }, 1000);

    }

    revealButton.addEventListener("click", function () {

        if (revealButton.disabled) return;

        startCountdown();

    });

    RIHA.surpriseCountdown = {
        start: startCountdown,
        reveal: reveal
    };

};

/* =========================================
   PART 28 — BIRTHDAY FIREWORKS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initFireworks = function () {

    const canvas = document.querySelector("#fireworks-canvas");

    const launchButton =
        document.querySelector("#launch-fireworks");

    if (!canvas || !launchButton) {
        console.warn("Fireworks elements not found.");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let particles = [];

    let animationFrame = null;

    let running = false;

    function resizeCanvas() {

        const ratio = window.devicePixelRatio || 1;

        canvas.width = window.innerWidth * ratio;

        canvas.height = window.innerHeight * ratio;

        canvas.style.width = window.innerWidth + "px";

        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    }

    function createFirework(x, y) {

        const colors = [
            "#ffb6c1",
            "#ffd700",
            "#e6b8ff",
            "#ffffff",
            "#ff8fab"
        ];

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        const particleCount = 55;

        for (let i = 0; i < particleCount; i++) {

            const angle =
                (Math.PI * 2 * i) / particleCount;

            const speed = 1.5 + Math.random() * 4;

            particles.push({

                x: x,

                y: y,

                vx: Math.cos(angle) * speed,

                vy: Math.sin(angle) * speed,

                alpha: 1,

                radius: 1.5 + Math.random() * 2,

                color: color

            });

        }

    }

    function animate() {

        if (!running) return;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles = particles.filter(function (particle) {

            particle.x += particle.vx;

            particle.y += particle.vy;

            particle.vy += 0.025;

            particle.vx *= 0.99;

            particle.vy *= 0.99;

            particle.alpha -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.alpha);

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = particle.color;

            ctx.fill();

            return particle.alpha > 0;

        });

        ctx.globalAlpha = 1;

        if (particles.length > 0) {

            animationFrame = requestAnimationFrame(animate);

        } else {

            running = false;

            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

        }

    }

    function launch() {

        resizeCanvas();

        const positions = [
            [window.innerWidth * 0.25, window.innerHeight * 0.3],
            [window.innerWidth * 0.5, window.innerHeight * 0.2],
            [window.innerWidth * 0.75, window.innerHeight * 0.35]
        ];

        positions.forEach(function (position) {

            createFirework(position[0], position[1]);

        });

        if (!running) {

            running = true;

            animate();

        }

    }

    launchButton.addEventListener("click", launch);

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    RIHA.fireworks = {
        launch: launch,
        stop: function () {

            running = false;

            cancelAnimationFrame(animationFrame);

            particles = [];

            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

        }
    };

};

/* =========================================
   PART 29 — BIRTHDAY LOVE METER
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initLoveMeter = function () {

    const startButton =
        document.querySelector("#love-meter-start");

    const progressBar =
        document.querySelector("#love-meter-progress");

    const percentage =
        document.querySelector("#love-meter-percentage");

    const result =
        document.querySelector("#love-meter-result");

    if (!startButton || !progressBar || !percentage || !result) {
        console.warn("Love meter elements not found.");
        return;
    }

    let animationTimer = null;

    function startMeter() {

        clearInterval(animationTimer);

        let value = 0;

        startButton.disabled = true;

        result.textContent = "";

        progressBar.style.width = "0%";

        percentage.textContent = "0%";

        animationTimer = setInterval(function () {

            value += 2;

            if (value >= 100) {

                value = 100;

                clearInterval(animationTimer);

                startButton.disabled = false;

                result.textContent =
                    "A little meter cannot measure how special you are, RIHA FATIMA! 🌹";

            }

            progressBar.style.width = value + "%";

            percentage.textContent = value + "%";

        }, 35);

    }

    startButton.addEventListener("click", startMeter);

    RIHA.loveMeter = {
        start: startMeter,
        reset: function () {

            clearInterval(animationTimer);

            progressBar.style.width = "0%";

            percentage.textContent = "0%";

            result.textContent = "";

            startButton.disabled = false;

        }
    };

};

/* =========================================
   PART 30 — INTERACTIVE BIRTHDAY CALENDAR
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initBirthdayCalendar = function () {

    const calendar =
        document.querySelector("#birthday-calendar");

    const monthTitle =
        document.querySelector("#calendar-month");

    const previousButton =
        document.querySelector("#calendar-previous");

    const nextButton =
        document.querySelector("#calendar-next");

    if (!calendar || !monthTitle) {
        console.warn("Birthday calendar elements not found.");
        return;
    }

    // Actual birthday details will be added later.
    const birthday = {
        day: 26,
        month: 2,
        year: 2027
    };

    let displayedYear = birthday.year;

    let displayedMonth = birthday.month - 1;

    const monthNames = [
        "January", "February", "March",
        "April", "May", "June",
        "July", "August", "September",
        "October", "November", "December"
    ];

    function renderCalendar() {

        calendar.innerHTML = "";

        monthTitle.textContent =
            monthNames[displayedMonth] + " " + displayedYear;

        const weekdays = [
            "Sun", "Mon", "Tue", "Wed",
            "Thu", "Fri", "Sat"
        ];

        weekdays.forEach(function (day) {

            const heading = document.createElement("div");

            heading.className = "calendar-weekday";

            heading.textContent = day;

            calendar.appendChild(heading);

        });

        const firstDay = new Date(
            displayedYear,
            displayedMonth,
            1
        ).getDay();

        const totalDays = new Date(
            displayedYear,
            displayedMonth + 1,
            0
        ).getDate();

        for (let i = 0; i < firstDay; i++) {

            const emptyCell = document.createElement("div");

            emptyCell.className = "calendar-empty";

            calendar.appendChild(emptyCell);

        }

        for (let day = 1; day <= totalDays; day++) {

            const cell = document.createElement("button");

            cell.type = "button";

            cell.className = "calendar-day";

            cell.textContent = day;

            if (
                day === birthday.day &&
                displayedMonth === birthday.month - 1 &&
                displayedYear === birthday.year
            ) {

                cell.classList.add("birthday-highlight");

                cell.setAttribute(
                    "aria-label",
                    "RIHA FATIMA birthday"
                );

                cell.title = "RIHA FATIMA's Birthday 🌹";

            }

            calendar.appendChild(cell);

        }

    }

    if (previousButton) {

        previousButton.addEventListener("click", function () {

            displayedMonth--;

            if (displayedMonth < 0) {

                displayedMonth = 11;

                displayedYear--;

            }

            renderCalendar();

        });

    }

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            displayedMonth++;

            if (displayedMonth > 11) {

                displayedMonth = 0;

                displayedYear++;

            }

            renderCalendar();

        });

    }

    renderCalendar();

    RIHA.birthdayCalendar = {
        render: renderCalendar
    };

};

/* =========================================
   PART 31 — FLOATING BIRTHDAY BALLOONS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initBalloons = function () {

    const container =
        document.querySelector("#balloon-container");

    const launchButton =
        document.querySelector("#release-balloons");

    if (!container || !launchButton) {
        console.warn("Balloon elements not found.");
        return;
    }

    const balloonColors = [
        "#ff8fab",
        "#cdb4db",
        "#ffc8dd",
        "#ffd166",
        "#a2d2ff",
        "#ffffff"
    ];

    let balloonCount = 0;

    const MAX_BALLOONS = 25;

    function createBalloon() {

        if (balloonCount >= MAX_BALLOONS) return;

        const balloon = document.createElement("div");

        balloon.className = "birthday-balloon";

        balloon.textContent = "";

        const color = balloonColors[
            Math.floor(Math.random() * balloonColors.length)
        ];

        const leftPosition = Math.random() * 90 + 5;

        const duration = 7 + Math.random() * 7;

        const size = 35 + Math.random() * 25;

        balloon.style.left = leftPosition + "%";

        balloon.style.backgroundColor = color;

        balloon.style.width = size + "px";

        balloon.style.height = size * 1.25 + "px";

        balloon.style.animationDuration = duration + "s";

        balloon.style.animationDelay =
            Math.random() * 1.5 + "s";

        container.appendChild(balloon);

        balloonCount++;

        balloon.addEventListener("animationend", function () {

            balloon.remove();

            balloonCount--;

        });

    }

    function releaseBalloons() {

        for (let i = 0; i < 6; i++) {

            createBalloon();

        }

    }

    launchButton.addEventListener(
        "click",
        releaseBalloons
    );

    RIHA.balloons = {
        release: releaseBalloons,
        clear: function () {

            container.innerHTML = "";

            balloonCount = 0;

        }
    };

};

/* =========================================
   PART 32 — INTERACTIVE MEMORY CARDS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initMemoryCards = function () {

    const container =
        document.querySelector("#special-memory-cards");

    if (!container) {
        console.warn("Memory cards container not found.");
        return;
    }

    const memories = [

        {
            icon: "🌸",
            title: "A Beautiful Beginning",
            message: "Some moments become precious memories without us even realizing it."
        },

        {
            icon: "✨",
            title: "Little Happiness",
            message: "The smallest moments can sometimes bring the biggest happiness."
        },

        {
            icon: "💗",
            title: "A Special Memory",
            message: "Every beautiful memory deserves a special place in our hearts."
        },

        {
            icon: "🌙",
            title: "Dreams & Wishes",
            message: "May every new dream bring another beautiful reason to celebrate."
        },

        {
            icon: "🎀",
            title: "A New Chapter",
            message: "May the next chapter be filled with wonderful surprises and blessings."
        },

        {
            icon: "💌",
            title: "One More Surprise",
            message: "There are still countless beautiful moments waiting to be created."
        }

    ];

    memories.forEach(function (memory) {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "special-memory-card";

        card.setAttribute("aria-expanded", "false");

        const icon = document.createElement("span");

        icon.className = "memory-card-icon";

        icon.textContent = memory.icon;

        const title = document.createElement("h3");

        title.textContent = memory.title;

        const message = document.createElement("p");

        message.textContent = memory.message;

        message.hidden = true;

        card.appendChild(icon);

        card.appendChild(title);

        card.appendChild(message);

        card.addEventListener("click", function () {

            const isOpen = !message.hidden;

            message.hidden = isOpen;

            card.classList.toggle("memory-card-open", !isOpen);

            card.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        });

        container.appendChild(card);

    });

    RIHA.memoryCards = {
        closeAll: function () {

            container.querySelectorAll(
                ".special-memory-card"
            ).forEach(function (card) {

                const message = card.querySelector("p");

                message.hidden = true;

                card.classList.remove("memory-card-open");

                card.setAttribute("aria-expanded", "false");

            });

        }
    };

};

/* =========================================
   PART 33 — BIRTHDAY WISH WALL
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initWishWall = function () {

    const input =
        document.querySelector("#wish-wall-input");

    const addButton =
        document.querySelector("#add-wish");

    const container =
        document.querySelector("#wish-wall-container");

    if (!input || !addButton || !container) {
        console.warn("Wish wall elements not found.");
        return;
    }

    const defaultWishes = [
        "May your life always be filled with happiness 🌸",
        "May all your beautiful dreams come true ✨",
        "Wishing you endless blessings and peaceful days 💗"
    ];

    function createWish(text) {

        const card = document.createElement("div");

        card.className = "wish-wall-card";

        const message = document.createElement("p");

        message.textContent = text;

        const heart = document.createElement("span");

        heart.textContent = "💗";

        card.appendChild(message);

        card.appendChild(heart);

        container.prepend(card);

    }

    defaultWishes.forEach(createWish);

    function addWish() {

        const wish = input.value.trim();

        if (!wish) return;

        if (wish.length > 200) {

            if (typeof RIHA.showToast === "function") {
                RIHA.showToast("Please keep your wish under 200 characters.");
            }

            return;

        }

        createWish(wish);

        input.value = "";

        if (typeof RIHA.showToast === "function") {
            RIHA.showToast("Your birthday wish was added! 💗");
        }

    }

    addButton.addEventListener("click", addWish);

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            addWish();
        }

    });

    RIHA.wishWall = {
        add: createWish,
        clear: function () {
            container.innerHTML = "";
        }
    };

};

/* =========================================
   PART 34 — PREMIUM GIFT BOX COLLECTION
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initGiftCollection = function () {

    const container =
        document.querySelector("#premium-gift-collection");

    const reveal =
        document.querySelector("#premium-gift-reveal");

    const revealTitle =
        document.querySelector("#premium-gift-title");

    const revealMessage =
        document.querySelector("#premium-gift-message");

    const closeButton =
        document.querySelector("#premium-gift-close");

    if (
        !container ||
        !reveal ||
        !revealTitle ||
        !revealMessage
    ) {
        console.warn("Premium gift elements not found.");
        return;
    }

    const gifts = [
        {
            icon: "🌹",
            title: "A Garden of Wishes",
            message: "May every day ahead bloom with happiness, peace and beautiful surprises."
        },
        {
            icon: "💎",
            title: "A Precious Blessing",
            message: "May life always bring you precious moments and countless reasons to smile."
        },
        {
            icon: "💌",
            title: "A Little Love Note",
            message: "You deserve all the beautiful things this world has to offer."
        },
        {
            icon: "✨",
            title: "A Wish for Your Future",
            message: "May your future shine brighter than every star in the sky."
        }
    ];

    gifts.forEach(function (gift, index) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "premium-gift-box";

        button.innerHTML =
            '<span class="premium-gift-icon"></span>' +
            '<span class="premium-gift-label"></span>';

        button.querySelector(".premium-gift-icon")
            .textContent = gift.icon;

        button.querySelector(".premium-gift-label")
            .textContent = "Open Surprise " + (index + 1);

        button.addEventListener("click", function () {

            revealTitle.textContent = gift.title;

            revealMessage.textContent = gift.message;

            reveal.hidden = false;

            reveal.classList.add("gift-reveal-active");

            if (typeof RIHA.confetti === "function") {
                RIHA.confetti(30);
            }

        });

        container.appendChild(button);

    });

    function closeReveal() {

        reveal.hidden = true;

        reveal.classList.remove("gift-reveal-active");

    }

    if (closeButton) {
        closeButton.addEventListener("click", closeReveal);
    }

    RIHA.giftCollection = {
        close: closeReveal
    };

};

/* =========================================
   PART 35 — MAGICAL STARRY NIGHT
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initStarryNight = function () {

    const canvas =
        document.querySelector("#starry-night-canvas");

    const toggleButton =
        document.querySelector("#starry-night-toggle");

    if (!canvas) {
        console.warn("Starry night canvas not found.");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let stars = [];

    let animationFrame = null;

    let active = true;

    const STAR_COUNT = 100;

    function resizeCanvas() {

        const ratio = window.devicePixelRatio || 1;

        canvas.width = window.innerWidth * ratio;

        canvas.height = window.innerHeight * ratio;

        canvas.style.width = window.innerWidth + "px";

        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        createStars();

    }

    function createStars() {

        stars = [];

        for (let i = 0; i < STAR_COUNT; i++) {

            stars.push({

                x: Math.random() * window.innerWidth,

                y: Math.random() * window.innerHeight,

                radius: 0.5 + Math.random() * 1.5,

                opacity: 0.2 + Math.random() * 0.8,

                speed: 0.005 + Math.random() * 0.015,

                direction: Math.random() > 0.5 ? 1 : -1

            });

        }

    }

    function animate() {

        if (!active) return;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        stars.forEach(function (star) {

            star.opacity += star.speed * star.direction;

            if (star.opacity >= 1 || star.opacity <= 0.2) {
                star.direction *= -1;
            }

            ctx.beginPath();

            ctx.arc(
                star.x,
                star.y,
                star.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                "rgba(255, 255, 255, " + star.opacity + ")";

            ctx.shadowBlur = 8;

            ctx.shadowColor = "#ffffff";

            ctx.fill();

        });

        ctx.shadowBlur = 0;

        animationFrame = requestAnimationFrame(animate);

    }

    function start() {

        if (active) return;

        active = true;

        animate();

    }

    function stop() {

        active = false;

        cancelAnimationFrame(animationFrame);

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }

    if (toggleButton) {

        toggleButton.addEventListener("click", function () {

            if (active) {

                stop();

                toggleButton.textContent = "Show Stars ✨";

            } else {

                start();

                toggleButton.textContent = "Hide Stars 🌙";

            }

        });

    }

    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    animate();

    RIHA.starryNight = {
        start: start,
        stop: stop
    };

};

/* =========================================
   PART 36 — BIRTHDAY MUSIC PLAYLIST
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initPlaylist = function () {

    const audio = document.querySelector("#playlist-audio");
    const playButton = document.querySelector("#playlist-play");
    const nextButton = document.querySelector("#playlist-next");
    const previousButton = document.querySelector("#playlist-previous");
    const titleElement = document.querySelector("#playlist-title");
    const artistElement = document.querySelector("#playlist-artist");

    if (
        !audio ||
        !playButton ||
        !nextButton ||
        !previousButton ||
        !titleElement
    ) {
        console.warn("Playlist elements not found.");
        return;
    }

    // Song files will be added later.
    const playlist = [
        {
            title: "Birthday Melody",
            artist: "Special Celebration",
            src: "music/song-1.mp3"
        },
        {
            title: "A Beautiful Moment",
            artist: "Birthday Collection",
            src: "music/song-2.mp3"
        },
        {
            title: "Dreams & Wishes",
            artist: "Special Collection",
            src: "music/song-3.mp3"
        }
    ];

    let currentTrack = 0;

    function loadTrack(index) {

        currentTrack =
            (index + playlist.length) % playlist.length;

        const track = playlist[currentTrack];

        audio.src = track.src;

        titleElement.textContent = track.title;

        if (artistElement) {
            artistElement.textContent = track.artist;
        }

        playButton.textContent = "Play ▶";

    }

    async function playTrack() {

        try {

            await audio.play();

            playButton.textContent = "Pause ❚❚";

        } catch (error) {

            console.warn("Music could not be played:", error);

            playButton.textContent = "Play ▶";

        }

    }

    function togglePlayback() {

        if (audio.paused) {
            playTrack();
        } else {
            audio.pause();
            playButton.textContent = "Play ▶";
        }

    }

    function nextTrack() {

        loadTrack(currentTrack + 1);

        playTrack();

    }

    function previousTrack() {

        loadTrack(currentTrack - 1);

        playTrack();

    }

    playButton.addEventListener("click", togglePlayback);

    nextButton.addEventListener("click", nextTrack);

    previousButton.addEventListener("click", previousTrack);

    audio.addEventListener("ended", nextTrack);

    audio.addEventListener("pause", function () {
        playButton.textContent = "Play ▶";
    });

    audio.addEventListener("play", function () {
        playButton.textContent = "Pause ❚❚";
    });

    loadTrack(0);

    RIHA.playlist = {
        play: playTrack,
        pause: function () {
            audio.pause();
        },
        next: nextTrack,
        previous: previousTrack,
        get currentTrack() {
            return currentTrack;
        }
    };

};

/* =========================================
   PART 37 — SECRET MESSAGE GENERATOR
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initSecretMessages = function () {

    const revealButton =
        document.querySelector("#secret-message-button");

    const messageBox =
        document.querySelector("#secret-message-box");

    const messageText =
        document.querySelector("#secret-message-text");

    if (!revealButton || !messageBox || !messageText) {
        console.warn("Secret message elements not found.");
        return;
    }

    const secretMessages = [

        "May your heart always find reasons to smile. 🌸",

        "You deserve beautiful days and peaceful nights. 🌙",

        "May every new chapter bring you closer to your dreams. ✨",

        "Your birthday is another opportunity to celebrate all the wonderful things ahead. 🎀",

        "May happiness find you in the smallest and simplest moments. 💗",

        "Wishing you a future full of hope, blessings and beautiful memories. 🌹",

        "Some surprises are small, but the happiness they bring can be enormous. 💌",

        "May this special day become one of your favourite memories. 🤍"

    ];

    let previousIndex = -1;

    function revealMessage() {

        let randomIndex;

        do {

            randomIndex = Math.floor(
                Math.random() * secretMessages.length
            );

        } while (
            secretMessages.length > 1 &&
            randomIndex === previousIndex
        );

        previousIndex = randomIndex;

        messageBox.classList.remove("secret-message-visible");

        setTimeout(function () {

            messageText.textContent =
                secretMessages[randomIndex];

            messageBox.hidden = false;

            messageBox.classList.add("secret-message-visible");

        }, 200);

        if (typeof RIHA.confetti === "function") {
            RIHA.confetti(20);
        }

    }

    revealButton.addEventListener("click", revealMessage);

    RIHA.secretMessages = {
        reveal: revealMessage
    };

};

/* =========================================
   PART 38 — PREMIUM PHOTO SLIDESHOW
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initPremiumSlideshow = function () {

    const container =
        document.querySelector("#premium-slideshow");

    const slides =
        document.querySelectorAll("#premium-slideshow .premium-slide");

    const previousButton =
        document.querySelector("#premium-slide-previous");

    const nextButton =
        document.querySelector("#premium-slide-next");

    const playButton =
        document.querySelector("#premium-slide-play");

    const counter =
        document.querySelector("#premium-slide-counter");

    if (!container || slides.length === 0) {
        console.warn("Premium slideshow elements not found.");
        return;
    }

    let currentIndex = 0;

    let timer = null;

    let isPlaying = false;

    function showSlide(index) {

        currentIndex =
            (index + slides.length) % slides.length;

        slides.forEach(function (slide, i) {

            const active = i === currentIndex;

            slide.classList.toggle("active", active);

            slide.hidden = !active;

            slide.setAttribute(
                "aria-hidden",
                String(!active)
            );

        });

        if (counter) {

            counter.textContent =
                (currentIndex + 1) + " / " + slides.length;

        }

    }

    function nextSlide() {

        showSlide(currentIndex + 1);

    }

    function previousSlide() {

        showSlide(currentIndex - 1);

    }

    function stopSlideshow() {

        clearInterval(timer);

        timer = null;

        isPlaying = false;

        if (playButton) {
            playButton.textContent = "Play ▶";
        }

    }

    function startSlideshow() {

        if (isPlaying) return;

        isPlaying = true;

        if (playButton) {
            playButton.textContent = "Pause ❚❚";
        }

        timer = setInterval(nextSlide, 3500);

    }

    function toggleSlideshow() {

        if (isPlaying) {
            stopSlideshow();
        } else {
            startSlideshow();
        }

    }

    if (nextButton) {
        nextButton.addEventListener("click", nextSlide);
    }

    if (previousButton) {
        previousButton.addEventListener("click", previousSlide);
    }

    if (playButton) {
        playButton.addEventListener("click", toggleSlideshow);
    }

    container.addEventListener("mouseenter", stopSlideshow);

    container.addEventListener("mouseleave", function () {

        if (playButton && !isPlaying) return;

    });

    showSlide(0);

    RIHA.premiumSlideshow = {
        next: nextSlide,
        previous: previousSlide,
        play: startSlideshow,
        pause: stopSlideshow,
        show: showSlide
    };

};

/* =========================================
   PART 39 — ACCESSIBILITY CONTROLS
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initAccessibility = function () {

    const increaseButton =
        document.querySelector("#font-increase");

    const decreaseButton =
        document.querySelector("#font-decrease");

    const resetButton =
        document.querySelector("#font-reset");

    const motionButton =
        document.querySelector("#reduce-motion");

    let fontSize = 100;

    let reducedMotion = false;

    const MIN_SIZE = 85;
    const MAX_SIZE = 125;
    const STEP = 5;

    function applyFontSize() {

        document.documentElement.style.setProperty(
            "--accessibility-font-scale",
            (fontSize / 100)
        );

    }

    function updateMotion() {

        document.documentElement.classList.toggle(
            "reduce-motion",
            reducedMotion
        );

        if (motionButton) {

            motionButton.setAttribute(
                "aria-pressed",
                String(reducedMotion)
            );

            motionButton.textContent = reducedMotion
                ? "Enable Animations"
                : "Reduce Animations";

        }

    }

    if (increaseButton) {

        increaseButton.addEventListener("click", function () {

            fontSize = Math.min(
                MAX_SIZE,
                fontSize + STEP
            );

            applyFontSize();

        });

    }

    if (decreaseButton) {

        decreaseButton.addEventListener("click", function () {

            fontSize = Math.max(
                MIN_SIZE,
                fontSize - STEP
            );

            applyFontSize();

        });

    }

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            fontSize = 100;

            applyFontSize();

        });

    }

    if (motionButton) {

        motionButton.addEventListener("click", function () {

            reducedMotion = !reducedMotion;

            updateMotion();

        });

    }

    applyFontSize();

    updateMotion();

    RIHA.accessibility = {

        increase: function () {
            fontSize = Math.min(MAX_SIZE, fontSize + STEP);
            applyFontSize();
        },

        decrease: function () {
            fontSize = Math.max(MIN_SIZE, fontSize - STEP);
            applyFontSize();
        },

        reset: function () {
            fontSize = 100;
            applyFontSize();
        },

        reduceMotion: function (enabled) {
            reducedMotion = Boolean(enabled);
            updateMotion();
        }

    };

};

/* =========================================
   PART 40 — MASTER WEBSITE CONTROLLER
   RIHA FATIMA BIRTHDAY WEBSITE
========================================= */

RIHA.initAll = function () {

    if (RIHA._initialized) return;

    RIHA._initialized = true;

    console.log(
        "RIHA FATIMA Birthday Website Initializing..."
    );

    const modules = [

        "initLoading",
        "initPassword",
        "initMusic",
        "initCountdown",
        "initGallery",
        "initGifts",
        "initCake",
        "initWishes",
        "initEnvelope",
        "initFinalCelebration",
        "initFooter",
        "initPremiumNavigation",
        "initScrollAnimations",
        "initScrollTools",
        "initSoundEffects",
        "initTypewriter",
        "initHearts",
        "initSlideshow",
        "initTimeline",
        "initCopyMessage",
        "initThemeSwitcher",
        "initPhotoUpload",
        "initBirthdayMessages",
        "initGreetingAnimation",
        "initBirthdayQuiz",
        "initSurpriseCountdown",
        "initFireworks",
        "initLoveMeter",
        "initBirthdayCalendar",
        "initBalloons",
        "initMemoryCards",
        "initWishWall",
        "initGiftCollection",
        "initStarryNight",
        "initPlaylist",
        "initSecretMessages",
        "initPremiumSlideshow",
        "initAccessibility"

    ];

    const results = {
        successful: [],
        skipped: [],
        failed: []
    };

    modules.forEach(function (moduleName) {

        const moduleFunction = RIHA[moduleName];

        if (typeof moduleFunction !== "function") {

            results.skipped.push(moduleName);

            console.warn(
                "Module not available:",
                moduleName
            );

            return;

        }

        try {

            moduleFunction();

            results.successful.push(moduleName);

        } catch (error) {

            results.failed.push({
                module: moduleName,
                error: error.message
            });

            console.error(
                "Module initialization failed:",
                moduleName,
                error
            );

        }

    });

    console.log(
        "RIHA FATIMA WEBSITE INITIALIZATION REPORT:",
        results
    );

    RIHA.initializationReport = results;

};

(function () {

    function startWebsite() {

        RIHA.initAll();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            startWebsite,
            { once: true }
        );

    } else {

        startWebsite();

    }

})();
