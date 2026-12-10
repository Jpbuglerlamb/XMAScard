const stage = document.getElementById("stage");
const flipper = document.getElementById("flipper");
const hint = document.getElementById("hint");
const bookWrap = document.getElementById("bookWrap");
const book = document.getElementById("book");
const cover = document.getElementById("cover");
const bookHint = document.getElementById("bookHint");
const againButton = document.getElementById("again");
const burst = document.getElementById("burst");

// 0 = front showing, 1 = flipping, 2 = back showing, 3 = opening / opened
let step = 0;


// ---------- Snow ----------

const snow = document.getElementById("snow");

for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = Math.random() < 0.3 ? "❄" : "•";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 6 + Math.random() * 12 + "px";
    flake.style.animationDuration = 7 + Math.random() * 9 + "s";
    flake.style.animationDelay = -Math.random() * 16 + "s";
    flake.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    snow.appendChild(flake);
}


// ---------- Envelope ----------

flipper.addEventListener("click", () => {
    if (step === 0) {
        step = 1;
        hint.textContent = "";
        flipper.classList.add("flipped");

        setTimeout(() => {
            flipper.classList.add("flat");
            flipper.setAttribute("aria-label", "Open the envelope");
            hint.textContent = "tap to open 💌";
            step = 2;
        }, 1050);

    } else if (step === 2) {
        step = 3;
        hint.textContent = "";
        stage.classList.add("opened");

        setTimeout(() => stage.classList.add("out"), 700);

        setTimeout(() => {
            stage.classList.add("away");
            bookWrap.classList.add("show");
            bookWrap.inert = false;
        }, 2000);
    }
});


// ---------- The card opens like a book ----------

cover.addEventListener("click", () => {
    if (book.classList.contains("open")) return;

    book.classList.add("open");
    bookHint.textContent = "";
    cover.setAttribute("aria-label", "Card is open");

    setTimeout(() => {
        celebrate();
        againButton.hidden = false;
    }, 1100);
});


// ---------- Little burst when the card comes out ----------

function celebrate() {
    const bits = ["☀️", "💚", "✨", "🎄", "⭐"];

    for (let i = 0; i < 28; i++) {
        const bit = document.createElement("span");
        const angle = Math.random() * Math.PI * 2;
        const distance = 140 + Math.random() * 220;

        bit.textContent = bits[i % bits.length];
        bit.style.setProperty("--x", Math.cos(angle) * distance + "px");
        bit.style.setProperty("--y", Math.sin(angle) * distance + "px");
        bit.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
        burst.appendChild(bit);

        setTimeout(() => bit.remove(), 1700);
    }
}


// ---------- Start over ----------

againButton.addEventListener("click", () => {
    bookWrap.classList.remove("show");
    bookWrap.inert = true;
    book.classList.remove("open");
    bookHint.textContent = "tap to open the card";
    cover.setAttribute("aria-label", "Open the card");
    againButton.hidden = true;
    stage.classList.remove("opened", "out", "away");
    flipper.classList.remove("flipped", "flat");
    flipper.setAttribute("aria-label", "Flip the envelope");
    hint.textContent = "tap to flip";
    step = 0;
});
