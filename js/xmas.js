// ===== The five screens, in order =====
const opening = document.querySelector(".opening");
const surprise = document.querySelector(".surprise");
const moments = document.querySelector(".moments");
const finalSurprise = document.querySelector("#final-surprise");
const girlfriendQuestion = document.querySelector("#girlfriend-question");

// ===== Buttons and other pieces =====
const openButton = document.querySelector("#open-button");
const countdown = document.querySelector("#countdown");
const messageCards = document.querySelectorAll(".message-card");
const secretMessage = document.querySelector("#secret-message");
const littleHint = document.querySelector("#little-hint");
const oneMoreButton = document.querySelector("#one-more-button");
const momentsNextButton = document.querySelector("#moments-next-button");
const momentCards = document.querySelectorAll(".moments .moment-card");
const storyDots = document.querySelectorAll(".story-dot");
const questionButton = document.querySelector("#question-button");
const lights = document.querySelector("#lights");
const snow = document.querySelector("#snow");

// Some people turn animations down on their device
const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keeps track of which ornaments have been opened
const openedCards = new Set();

// Which wish card is showing
let currentMoment = 0;


// ==================================================
// HELPERS
// ==================================================

// A random number between min and max
function random(min, max) {
    return min + Math.random() * (max - min);
}

// Fade one screen out, then fade the next one in.
// "inert" stops hidden screens from being clicked or tabbed into.
function showScreen(current, next, delay = 600) {
    current.classList.remove("screen-visible");
    current.inert = true;

    setTimeout(() => {
        next.inert = false;
        next.scrollTop = 0;
        next.classList.add("screen-visible");

        // Move keyboard focus to the new screen's heading
        const heading = next.querySelector("h2");

        if (heading) {
            heading.focus({ preventScroll: true });
        }
    }, delay);
}


// ==================================================
// COUNTDOWN TO CHRISTMAS
// ==================================================

function showCountdown() {
    const today = new Date();
    const christmas = new Date(today.getFullYear(), 11, 25);

    // Compare whole days, ignoring the time of day
    today.setHours(0, 0, 0, 0);

    const sleeps = Math.round((christmas - today) / 86400000);

    if (sleeps > 1) {
        countdown.textContent = sleeps + " sleeps until Christmas";
    } else if (sleeps === 1) {
        countdown.textContent = "1 sleep until Christmas";
    } else if (sleeps === 0) {
        countdown.textContent = "it's Christmas ♡";
    } else {
        // Boxing Day to New Year's Eve
        countdown.textContent = "merry Christmas ♡";
    }
}

showCountdown();


// ==================================================
// FAIRY LIGHTS + SNOW
// ==================================================

// One bulb for roughly every 46px of screen width
function hangLights() {
    const bulbCount = Math.max(6, Math.round(window.innerWidth / 46));

    // Start again from an empty string of lights
    lights.replaceChildren();

    for (let i = 0; i < bulbCount; i++) {
        const bulb = document.createElement("span");

        bulb.classList.add("bulb");

        lights.appendChild(bulb);
    }
}

hangLights();

// Re-hang them if the window changes size (or the phone is turned)
window.addEventListener("resize", hangLights);

for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");
    const size = random(3, 8);
    const time = random(9, 20);

    flake.classList.add("flake");

    flake.style.left = random(0, 100) + "%";
    flake.style.width = size + "px";
    flake.style.height = size + "px";
    flake.style.opacity = random(0.3, 0.85);

    flake.style.setProperty("--sway", random(-50, 50) + "px");

    flake.style.animationDuration = time + "s";

    // A negative delay starts each flake part-way through its
    // fall, so it is already snowing when the page loads
    flake.style.animationDelay = -random(0, time) + "s";

    snow.appendChild(flake);
}

// Hearts, stars and snowflakes falling on the very last screen
function heartBurst(count) {
    if (reducedMotion) {
        return;
    }

    const shapes = ["💚", "⭐", "❄️", "💚"];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement("span");

        heart.classList.add("burst-heart");
        heart.textContent = shapes[i % shapes.length];

        heart.style.left = random(2, 94) + "%";
        heart.style.fontSize = random(1.2, 2.4) + "rem";

        heart.style.setProperty("--spin", random(-120, 120) + "deg");

        heart.style.animationDuration = random(3.5, 6.5) + "s";
        heart.style.animationDelay = random(0, 2.5) + "s";

        // Tidy up once it has fallen away
        heart.addEventListener("animationend", () => {
            heart.remove();
        });

        snow.appendChild(heart);
    }
}


// ==================================================
// 1. UNWRAP THE PRESENT
// ==================================================

openButton.addEventListener("click", () => {
    openButton.classList.add("gift-open");

    // Give the present a moment to open before moving on
    setTimeout(() => {
        showScreen(opening, surprise);
    }, reducedMotion ? 0 : 1500);
});


// ==================================================
// 2. ORNAMENTS
// ==================================================

messageCards.forEach((card) => {
    card.addEventListener("click", () => {

        // Remember this ornament has been opened
        openedCards.add(card);
        card.classList.add("opened");

        // Create floating heart
        const floatingHeart = document.createElement("span");

        floatingHeart.classList.add("floating-heart");
        floatingHeart.textContent = "♡";

        card.appendChild(floatingHeart);

        // Remove heart after animation
        setTimeout(() => {
            floatingHeart.remove();
        }, 1000);

        // Fade old message out, swap it, fade back in
        secretMessage.classList.add("message-changing");

        setTimeout(() => {
            secretMessage.textContent = card.dataset.message;
            secretMessage.classList.remove("message-changing");
        }, 300);

        // Update the little hint under the ornaments
        const left = messageCards.length - openedCards.size;

        if (left > 0) {
            littleHint.textContent = left + " more to open";
        } else {
            littleHint.textContent = "you opened them all ♡";

            // All three opened: unlock the next step
            oneMoreButton.hidden = false;
        }
    });
});

oneMoreButton.addEventListener("click", () => {
    showScreen(surprise, moments);
});


// ==================================================
// 3. WISHES
// ==================================================

momentsNextButton.addEventListener("click", () => {

    // Still cards left? Show the next one
    if (currentMoment < momentCards.length - 1) {
        momentCards[currentMoment].classList.remove("active");
        momentCards[currentMoment].classList.add("past");
        storyDots[currentMoment].classList.remove("active");

        currentMoment++;

        momentCards[currentMoment].classList.add("active");
        storyDots[currentMoment].classList.add("active");

        if (currentMoment === momentCards.length - 1) {
            momentsNextButton.textContent = "Keep going ♡";
        }

        return;
    }

    // No cards left: on to the letter
    showScreen(moments, finalSurprise);
});


// ==================================================
// 4 + 5. THE LETTER, THEN MERRY CHRISTMAS
// ==================================================

questionButton.addEventListener("click", () => {
    showScreen(finalSurprise, girlfriendQuestion, 900);

    setTimeout(() => {
        heartBurst(36);
    }, 1200);
});
