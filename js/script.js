// ===== The five screens, in order =====
const opening = document.querySelector(".opening");
const surprise = document.querySelector(".surprise");
const moments = document.querySelector(".moments");
const finalSurprise = document.querySelector("#final-surprise");
const girlfriendQuestion = document.querySelector("#girlfriend-question");

// ===== Buttons and other pieces =====
const openButton = document.querySelector("#open-button");
const messageCards = document.querySelectorAll(".message-card");
const secretMessage = document.querySelector("#secret-message");
const littleHint = document.querySelector("#little-hint");
const oneMoreButton = document.querySelector("#one-more-button");
const momentsNextButton = document.querySelector("#moments-next-button");
const momentCards = document.querySelectorAll(".moments .moment-card");
const storyDots = document.querySelectorAll(".story-dot");
const questionButton = document.querySelector("#question-button");
const petals = document.querySelector("#petals");

// Some people turn animations down on their device
const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keeps track of which message buttons have been opened
const openedCards = new Set();

// Which moment card is showing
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
// BACKGROUND PETALS
// ==================================================

const petalShapes = ["🌸", "🌷", "💚", "♡", "🌸", "♡"];

for (let i = 0; i < 14; i++) {
    const petal = document.createElement("span");
    const time = random(16, 30);

    petal.classList.add("petal");
    petal.textContent = petalShapes[i % petalShapes.length];

    petal.style.left = random(0, 96) + "%";
    petal.style.fontSize = random(1, 1.9) + "rem";
    petal.style.opacity = random(0.25, 0.55);

    petal.style.setProperty("--sway", random(-60, 60) + "px");
    petal.style.setProperty("--spin", random(-200, 200) + "deg");

    petal.style.animationDuration = time + "s";

    // A negative delay starts each petal part-way through its
    // journey, so the screen is already full when the page loads
    petal.style.animationDelay = -random(0, time) + "s";

    petals.appendChild(petal);
}

// A burst of hearts and flowers for the very last screen
function heartBurst(count) {
    if (reducedMotion) {
        return;
    }

    const shapes = ["💚", "🌸", "🌷", "💚"];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement("span");

        heart.classList.add("burst-heart");
        heart.textContent = shapes[i % shapes.length];

        heart.style.left = random(2, 94) + "%";
        heart.style.fontSize = random(1.3, 2.6) + "rem";

        heart.style.setProperty("--spin", random(-90, 90) + "deg");

        heart.style.animationDuration = random(3.5, 6.5) + "s";
        heart.style.animationDelay = random(0, 2.5) + "s";

        // Tidy up once it has floated away
        heart.addEventListener("animationend", () => {
            heart.remove();
        });

        petals.appendChild(heart);
    }
}


// ==================================================
// 1. OPEN THE ENVELOPE
// ==================================================

openButton.addEventListener("click", () => {
    openButton.classList.add("envelope-open");

    // Give the envelope a moment to open before moving on
    setTimeout(() => {
        showScreen(opening, surprise);
    }, reducedMotion ? 0 : 1300);
});


// ==================================================
// 2. LITTLE MESSAGE BUTTONS
// ==================================================

messageCards.forEach((card) => {
    card.addEventListener("click", () => {

        // Remember this card has been opened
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

        // Update the little hint under the buttons
        const left = messageCards.length - openedCards.size;

        if (left > 0) {
            littleHint.textContent = left + " more to find";
        } else {
            littleHint.textContent = "you found them all ♡";

            // All three opened: unlock the next step
            oneMoreButton.hidden = false;
        }
    });
});

oneMoreButton.addEventListener("click", () => {
    showScreen(surprise, moments);
});


// ==================================================
// 3. MOMENTS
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
// 4 + 5. THE LETTER, THEN THE QUESTION
// ==================================================

questionButton.addEventListener("click", () => {
    showScreen(finalSurprise, girlfriendQuestion, 900);

    setTimeout(() => {
        heartBurst(36);
    }, 1200);
});
