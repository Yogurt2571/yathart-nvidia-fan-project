/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

const revealItems = document.querySelectorAll(".reveal");

function revealCards() {
    const trigger = window.innerHeight * 0.85;

    revealItems.forEach((item) => {
        if (item.getBoundingClientRect().top < trigger) {
            item.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealCards, { passive: true });
window.addEventListener("resize", revealCards);
revealCards();

/* ==========================
   LEARN MORE / SHOW LESS
========================== */

document.querySelectorAll(".learn-btn").forEach((button) => {
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", () => {
        const card = button.closest(
            ".product-card, .solution-card, .industry-card, .ai-card"
        );
        const info = card ? card.querySelector(".extra-info") : null;

        // Do nothing if the button has no matching information panel.
        if (!card || !info) return;

        const isExpanded = button.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            info.style.maxHeight = "0px";
            card.classList.remove("expanded");
            button.textContent = "Learn More";
            button.setAttribute("aria-expanded", "false");
        } else {
            info.style.maxHeight = `${info.scrollHeight}px`;
            card.classList.add("expanded");
            button.textContent = "Show Less";
            button.setAttribute("aria-expanded", "true");
        }
    });
});

/* ==========================
   AI STATISTICS COUNTERS
========================== */

const statsSection = document.querySelector(".stats");
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

function startCounters() {
    counters.forEach((counter) => {
        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) return;

        const duration = 1400;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const currentValue = Math.floor(target * progress);
            counter.textContent = currentValue.toLocaleString("en-US");

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString("en-US");
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

function checkStatsVisibility() {
    if (!statsSection || countersStarted) return;

    if (statsSection.getBoundingClientRect().top < window.innerHeight - 100) {
        countersStarted = true;
        startCounters();
    }
}

window.addEventListener("scroll", checkStatsVisibility, { passive: true });
window.addEventListener("resize", checkStatsVisibility);
checkStatsVisibility();
