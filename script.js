
/* ==========================================
   JABIN SAMUEL JAMES — PORTFOLIO SCRIPT
========================================== */


/* ==========================================
   1. MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* ==========================================
   2. DESIGN GALLERY FILTERS
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const designCards = [
    ...document.querySelectorAll(".depth-stage .design-card")
];

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        designCards.forEach(card => {

            const matches =
                selectedFilter === "all" ||
                card.dataset.category === selectedFilter;

            card.classList.toggle("hidden", !matches);

        });

    });

});


/* ==========================================
   3. POSTER FULLSCREEN PREVIEW
========================================== */

const posterDialog = document.getElementById("posterDialog");

const dialogImage = document.getElementById("dialogImage");

const posterTitle = document.getElementById("posterTitle");

const closePoster = document.getElementById("closePoster");


document.querySelectorAll(".poster-preview").forEach(button => {

    button.addEventListener("click", () => {

        if (!posterDialog || !dialogImage || !posterTitle) return;

        const image = button.dataset.image;

        const title = button.dataset.title;

        dialogImage.src = image;

        dialogImage.alt = title || "Poster preview";

        posterTitle.textContent = title || "POSTER PREVIEW";

        posterDialog.showModal();

    });

});


/* CLOSE POSTER PREVIEW */

if (closePoster && posterDialog) {

    closePoster.addEventListener("click", () => {

        posterDialog.close();

    });

    posterDialog.addEventListener("click", event => {

        if (event.target === posterDialog) {

            posterDialog.close();

        }

    });

}


/* ==========================================
   4. RUBBER NAVIGATION
   CLICK + SCROLL SYNCHRONIZATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const nav = document.querySelector(".rubber-nav");

    if (!nav) return;

    const links = [...nav.querySelectorAll("a")];

    const thumb = nav.querySelector(".rubber-thumb");

    if (!links.length || !thumb) return;

    let navigatingTo = null;

    let scrollTicking = false;


    function moveThumb(link) {

        const navRect = nav.getBoundingClientRect();

        const linkRect = link.getBoundingClientRect();

        thumb.style.left =
            `${linkRect.left - navRect.left}px`;

        thumb.style.width =
            `${linkRect.width}px`;

        links.forEach(item => {

            item.classList.toggle("active", item === link);

        });

    }


    function updateOnScroll() {

        scrollTicking = false;

        const threshold = window.innerHeight * 0.35;

        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;


        if (navigatingTo) {

            const target = document.querySelector(navigatingTo);

            if (
                target &&
                target.getBoundingClientRect().top > threshold &&
                !atBottom
            ) {

                return;

            }

            navigatingTo = null;

        }


        let currentLink = links[0];

        links.forEach(link => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (
                target &&
                target.getBoundingClientRect().top <= threshold
            ) {

                currentLink = link;

            }

        });


        if (atBottom) {

            currentLink = links[links.length - 1];

        }


        if (!currentLink.classList.contains("active")) {

            moveThumb(currentLink);

        }

    }


    /* CLICK HANDLING */

    links.forEach(link => {

        link.addEventListener("click", () => {

            navigatingTo = link.getAttribute("href");

            moveThumb(link);

        });

    });


    /* SCROLL HANDLING */

    window.addEventListener("scroll", () => {

        if (!scrollTicking) {

            window.requestAnimationFrame(updateOnScroll);

            scrollTicking = true;

        }

    }, { passive: true });


    /* RESIZE HANDLING */

    window.addEventListener("resize", () => {

        const active = nav.querySelector(".active") || links[0];

        moveThumb(active);

    });


    /* INITIAL POSITION */

    const initial = nav.querySelector(".active") || links[0];

    window.requestAnimationFrame(() => {

        moveThumb(initial);

        updateOnScroll();

    });

});


/* ==========================================
   5. 3D DEPTH POSTER CAROUSEL
========================================== */

(() => {

    const carousel = document.getElementById("depthCarousel");

    const stage = document.getElementById("depthStage");

    const prevButton = document.getElementById("depthPrev");

    const nextButton = document.getElementById("depthNext");

    const dotsContainer = document.getElementById("depthDots");


    if (
        !carousel ||
        !stage ||
        !prevButton ||
        !nextButton ||
        !dotsContainer
    ) return;


    const allCards = [
        ...stage.querySelectorAll(".design-card")
    ];

    let visibleCards = [];

    let activeIndex = 0;

    let touchStartX = 0;


    /* GET VISIBLE POSTERS */

    function getVisibleCards() {

        return allCards.filter(card => {

            return !card.classList.contains("hidden");

        });

    }


    /* CREATE NAVIGATION DOTS */

    function buildDots() {

        dotsContainer.innerHTML = "";

        visibleCards.forEach((card, index) => {

            const dot = document.createElement("button");

            dot.type = "button";

            dot.className = "depth-dot";

            dot.setAttribute(
                "aria-label",
                `Show poster ${index + 1}`
            );

            dot.addEventListener("click", () => {

                activeIndex = index;

                updateCarousel();

            });

            dotsContainer.appendChild(dot);

        });

    }


    /* UPDATE CAROUSEL POSITION */

    function updateCarousel() {

        visibleCards = getVisibleCards();


        allCards.forEach(card => {

            if (card.classList.contains("hidden")) {

                card.style.display = "none";

                card.style.opacity = "0";

                card.style.pointerEvents = "none";

            } else {

                card.style.display = "block";

            }

        });


        if (!visibleCards.length) {

            dotsContainer.innerHTML = "";

            return;

        }


        activeIndex =
            (activeIndex + visibleCards.length) % visibleCards.length;


        const mobile = window.innerWidth <= 700;

        const spacing = mobile
            ? Math.min(145, window.innerWidth * 0.38)
            : 305;

        const depth = mobile ? 105 : 145;

        const tilt = mobile ? 13 : 16;


        visibleCards.forEach((card, index) => {

            let offset = index - activeIndex;

            const count = visibleCards.length;


            if (offset > count / 2) {

                offset -= count;

            }

            if (offset < -count / 2) {

                offset += count;

            }


            const distance = Math.abs(offset);

            const scale = Math.max(
                mobile ? 0.70 : 0.74,
                1 - distance * 0.13
            );


            card.style.zIndex = String(100 - distance);

            card.style.transform = `
                translate(-50%, -50%)
                translateX(${offset * spacing}px)
                translateZ(${-distance * depth}px)
                rotateY(${-offset * tilt}deg)
                scale(${scale})
            `;

            card.style.opacity =
                distance > 2
                    ? "0"
                    : String(1 - distance * 0.20);

            card.style.filter =
                distance > 1
                    ? `blur(${Math.min(distance * 1.1, 2)}px)`
                    : "blur(0)";

            card.style.pointerEvents =
                distance > 1 ? "none" : "auto";

        });


        [...dotsContainer.children].forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === activeIndex
            );

        });

    }


    /* NEXT POSTER */

    function next() {

        activeIndex =
            (activeIndex + 1) % Math.max(visibleCards.length, 1);

        updateCarousel();

    }


    /* PREVIOUS POSTER */

    function previous() {

        activeIndex =
            (activeIndex - 1 + Math.max(visibleCards.length, 1)) %
            Math.max(visibleCards.length, 1);

        updateCarousel();

    }


    /* ARROW BUTTONS */

    nextButton.addEventListener("click", next);

    prevButton.addEventListener("click", previous);


    /* CLICK ON POSTER */

    stage.addEventListener("click", event => {

        const card = event.target.closest(".design-card");

        if (!card || card.classList.contains("hidden")) return;

        const index = visibleCards.indexOf(card);

        if (index !== -1 && index !== activeIndex) {

            activeIndex = index;

            updateCarousel();

        }

    });


    /* KEYBOARD NAVIGATION */

    carousel.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            next();

        }

        if (event.key === "ArrowLeft") {

            previous();

        }

    });


    /* MOBILE SWIPE */

    carousel.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    carousel.addEventListener("touchend", event => {

        const delta =
            event.changedTouches[0].screenX - touchStartX;

        if (Math.abs(delta) > 45) {

            delta < 0 ? next() : previous();

        }

    }, { passive: true });


    /* FILTER CHANGE OBSERVER */

    const observer = new MutationObserver(() => {

        const previousCard = visibleCards[activeIndex];

        visibleCards = getVisibleCards();

        const preservedIndex =
            visibleCards.indexOf(previousCard);

        activeIndex =
            preservedIndex >= 0 ? preservedIndex : 0;

        buildDots();

        updateCarousel();

    });


    observer.observe(stage, {

        subtree: true,

        attributes: true,

        attributeFilter: ["class"]

    });


    /* RESIZE */

    window.addEventListener("resize", updateCarousel);


    /* INITIALIZE */

    visibleCards = getVisibleCards();

    buildDots();

    updateCarousel();

})();


/* ==========================================
   PROJECT CARD HOVER GLOW
   Keeps the carousel's 3D transform intact
========================================== */

(() => {
    const cards = document.querySelectorAll("#projectDepthStage .project-card");

    if (!cards.length) return;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    cards.forEach(card => {
        const moveGlow = event => {
            const rect = card.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;

            card.style.setProperty("--glare-x", `${x.toFixed(1)}%`);
            card.style.setProperty("--glare-y", `${y.toFixed(1)}%`);
            card.style.setProperty("--glare-opacity", "1");
            card.classList.add("is-tilting");
        };

        const resetGlow = () => {
            card.style.setProperty("--glare-opacity", "0");
            card.classList.remove("is-tilting");
        };

        card.addEventListener("pointermove", moveGlow);
        card.addEventListener("pointerleave", resetGlow);
        card.addEventListener("pointercancel", resetGlow);
    });
})();

/* =================================
   BRANCHED TOOLKIT ANIMATIONS
================================= */

document.querySelectorAll(".toolkit-menu").forEach(menu => {
    const groups = [...menu.querySelectorAll(".toolkit-group")];
    const marker = menu.querySelector(".toolkit-marker");

    let activeGroup = groups.findIndex(group =>
        group.hasAttribute("data-open")
    );

    function updateMarker(animate = true) {
        const heading = groups[activeGroup]?.querySelector(".toolkit-heading");

        if (!heading || !groups[activeGroup].hasAttribute("data-open")) {
            marker.removeAttribute("data-on");
            return;
        }

        if (!animate) marker.style.transition = "none";

        marker.style.top =
            `${heading.offsetTop + (heading.offsetHeight - 16) / 2}px`;

        marker.setAttribute("data-on", "");

        if (!animate) {
            marker.offsetHeight;
            marker.style.transition = "";
        }
    }

    function drawBranches(group) {
        const tree = group.querySelector(".toolkit-tree");
        const svg = group.querySelector(".toolkit-lines");
        const base = svg.querySelector(".toolkit-base");
        const branches = svg.querySelector(".toolkit-branches");
        const reaches = svg.querySelector(".toolkit-reaches");
        const items = [...group.querySelectorAll(".toolkit-item")];

        const row = 54;
        const pad = 6;
        const trunk = 14;
        const indent = 40;
        const radius = 10;
        const endX = indent - 8;
        const rowY = k => pad + k * row + row / 2;
        const length = k =>
            rowY(k) - radius + (Math.PI * radius) / 2 +
            (endX - trunk - radius);

        svg.setAttribute("height", tree.scrollHeight);
        base.setAttribute("d",
            `M ${trunk} 0 V ${rowY(items.length - 1) - radius}`
        );

        branches.innerHTML = "";
        reaches.innerHTML = "";

        items.forEach((item, k) => {
            const y = rowY(k);

            const branch = document.createElementNS(
                "http://www.w3.org/2000/svg", "path"
            );

            branch.setAttribute("class", "toolkit-branch");
            branch.setAttribute("d",
                `M ${trunk} ${y - radius} A ${radius} ${radius} 0 0 0 ${trunk + radius} ${y} H ${endX}`
            );

            branches.appendChild(branch);

            const reach = document.createElementNS(
                "http://www.w3.org/2000/svg", "path"
            );

            reach.setAttribute("class", "toolkit-reach");
            reach.setAttribute("d",
                `M ${trunk} 0 V ${y - radius} A ${radius} ${radius} 0 0 0 ${trunk + radius} ${y} H ${endX}`
            );

            const pathLength = length(k);
            reach.style.strokeDasharray = pathLength;
            reach.style.strokeDashoffset = pathLength;

            if (item.hasAttribute("data-active")) {
                requestAnimationFrame(() => {
                    reach.style.strokeDashoffset = "0";
                });
            }

            reaches.appendChild(reach);
        });
    }

    groups.forEach((group, index) => {
        const heading = group.querySelector(".toolkit-heading");

        heading.addEventListener("click", () => {
            const isOpen = group.hasAttribute("data-open");

            groups.forEach(other => {
                other.removeAttribute("data-open");
                other.querySelector(".toolkit-heading")
                    .setAttribute("aria-expanded", "false");
            });

            if (!isOpen) {
                group.setAttribute("data-open", "");
                heading.setAttribute("aria-expanded", "true");
                activeGroup = index;

                requestAnimationFrame(() => {
                    drawBranches(group);
                    updateMarker();
                });
            } else {
                marker.removeAttribute("data-on");
            }
        });

        group.querySelectorAll(".toolkit-item").forEach(item => {
            item.addEventListener("click", () => {
                menu.querySelectorAll(".toolkit-item").forEach(tool => {
                    tool.removeAttribute("data-active");
                });

                item.setAttribute("data-active", "");

                drawBranches(group);
                updateMarker();

                console.log("Selected tool:", item.dataset.value);
            });
        });
    });

    const resizeObserver = new ResizeObserver(() => {
        const openGroup = groups.find(group =>
            group.hasAttribute("data-open")
        );

        if (openGroup) {
            drawBranches(openGroup);
            updateMarker(false);
        }
    });

    resizeObserver.observe(menu);

    const initialGroup = groups[activeGroup];

    if (initialGroup) {
        const firstItem = initialGroup.querySelector(".toolkit-item");

        if (firstItem) firstItem.setAttribute("data-active", "");

        requestAnimationFrame(() => {
            drawBranches(initialGroup);
            updateMarker(false);
        });
    }
});

/* ==========================================
   PROJECTS — 3D DEPTH CAROUSEL
========================================== */

(() => {
    const carousel = document.getElementById("projectDepthCarousel");
    const stage = document.getElementById("projectDepthStage");
    const prevButton = document.getElementById("projectDepthPrev");
    const nextButton = document.getElementById("projectDepthNext");
    const dotsContainer = document.getElementById("projectDepthDots");

    if (!carousel || !stage || !prevButton || !nextButton || !dotsContainer) {
        return;
    }

    const cards = [...stage.querySelectorAll(".project-card")];

    if (!cards.length) return;

    const depth = 180;
    const spread = 210;
    const tilt = 18;
    const duration = 700;

    let activeIndex = 0;
    let isAnimating = false;
    let startX = 0;
    let dragDistance = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const ease = "cubic-bezier(0.23, 1, 0.32, 1)";

    /* CREATE INDICATOR DOTS */

    cards.forEach((card, index) => {
        const dot = document.createElement("button");

        dot.className = "project-depth-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `Go to project ${index + 1}`);

        dot.addEventListener("click", () => {
            goTo(index);
        });

        dotsContainer.appendChild(dot);
    });

    const dots = [...dotsContainer.querySelectorAll(".project-depth-dot")];


    /* UPDATE CARDS */

    function updateCarousel(animate = true) {
        cards.forEach((card, index) => {
            let offset = index - activeIndex;

            // Loop around the carousel
            if (offset > cards.length / 2) {
                offset -= cards.length;
            }

            if (offset < -cards.length / 2) {
                offset += cards.length;
            }

            const absOffset = Math.abs(offset);
            const direction = Math.sign(offset);

            const x = offset * spread;
            const z = -absOffset * depth;
            const rotateY = direction * -tilt;
            const scale = Math.max(0.72, 1 - absOffset * 0.10);
            const opacity = Math.max(0, 1 - absOffset * 0.22);
            const blur = absOffset * 2.2;

            card.style.transition = animate && !reducedMotion
                ? `transform ${duration}ms ${ease},
                   opacity ${duration}ms ${ease},
                   filter ${duration}ms ${ease}`
                : "none";

            card.style.transform = `
                translate(-50%, -50%)
                translateX(${x}px)
                translateZ(${z}px)
                rotateY(${rotateY}deg)
                scale(${scale})
            `;

            card.style.opacity = opacity;
            card.style.filter = `blur(${blur}px)`;
            card.style.zIndex = 100 - absOffset;

            card.style.pointerEvents = offset === 0 ? "auto" : "none";
            card.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
        });

        dots.forEach((dot, index) => {
            dot.classList.toggle("is-active", index === activeIndex);
            dot.setAttribute(
                "aria-current",
                index === activeIndex ? "true" : "false"
            );
        });
    }


    /* NAVIGATION */

    function goTo(index) {
        if (isAnimating) return;

        activeIndex = (index + cards.length) % cards.length;

        isAnimating = true;
        updateCarousel();

        window.setTimeout(() => {
            isAnimating = false;
        }, reducedMotion ? 0 : duration);
    }

    function next() {
        goTo(activeIndex + 1);
    }

    function previous() {
        goTo(activeIndex - 1);
    }

    nextButton.addEventListener("click", next);
    prevButton.addEventListener("click", previous);


    /* DRAG / SWIPE */

    carousel.addEventListener("pointerdown", event => {
        if (event.target.closest("button")) return;

        startX = event.clientX;
        dragDistance = 0;
    });

    carousel.addEventListener("pointerup", event => {
        dragDistance = event.clientX - startX;

        if (Math.abs(dragDistance) > 45) {
            dragDistance < 0 ? next() : previous();
        }

        startX = 0;
    });

    carousel.addEventListener("pointercancel", () => {
        dragDistance = 0;
    });


    /* KEYBOARD */

    carousel.addEventListener("keydown", event => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            next();
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            previous();
        }
    });


    /* RESIZE */

    window.addEventListener("resize", () => {
        updateCarousel(false);
    });


    /* INITIALIZE */

    updateCarousel(false);

})();

/* ==========================================
   GLOBAL ANIMATED CONTENT — SCROLL REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const revealGroups = [
        ".about-copy",
        ".about-highlights",
        ".education-step",
        ".section-heading",
        ".project-depth-carousel",
        ".toolkit-menu",
        ".design-card",
        ".ieee-experience",
        ".skills-group",
        ".contact-section > *",
        ".site-footer > *"
    ];

    const elements = document.querySelectorAll(
        revealGroups.join(", ")
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    elements.forEach((element, index) => {

        // Avoid animating nested elements twice
        if (element.closest("[data-scroll-reveal]")) return;

        element.setAttribute("data-scroll-reveal", "");

        // Small stagger between nearby elements
        const delay = Math.min((index % 4) * 100, 300);

        element.style.setProperty(
            "--reveal-delay",
            `${delay}ms`
        );
    });

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    document
        .querySelectorAll("[data-scroll-reveal]")
        .forEach(element => observer.observe(element));

});
// HERO 3D MOUSE PARALLAX

const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-visual");
const portraitCard = document.querySelector(".portrait-card");
const heroGlow = document.querySelector(".hero-visual .glow");
const floatingTag = document.querySelector(".hero-visual .floating-tag");

if (hero && heroVisual && portraitCard && heroGlow && floatingTag) {

    const desktopPointer = window.matchMedia("(min-width: 851px) and (pointer: fine)");

    hero.addEventListener("pointermove", (event) => {
        if (!desktopPointer.matches) return;

        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const rotateX = -y * 10;
        const rotateY = x * 10;

        portraitCard.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        heroGlow.style.transform =
            `translate(${x * 35}px, ${y * 35}px)`;

        floatingTag.style.transform =
            `translate(${x * 18}px, ${y * 18}px)`;
    });

    hero.addEventListener("pointerleave", () => {
        portraitCard.style.transform = "";
        heroGlow.style.transform = "";
        floatingTag.style.transform = "";
    });
}

/* =========================================
   HERO CROSSHAIR EFFECT
========================================= */

(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    const canvas = document.createElement("canvas");
    canvas.className = "hero-crosshair-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hero.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const color = "#ffffff";
    const opacity = 0.85;
    const smoothing = 0.35;

    let width = 0;
    let height = 0;
    let animationFrame = null;
    let lastTime = 0;

    const state = {
        x: 0,
        y: 0,
        targetX: 0,
        targetY: 0,
        inside: false,
        presence: 0,
        target: null,
        lock: { x: 0, y: 0, w: 0, h: 0, alpha: 0 },
        pulses: []
    };

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = canvas.clientWidth;
        height = canvas.clientHeight;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        wake();
    };

    const clamp = (value, min, max) =>
        Math.min(max, Math.max(min, value));

    const drawTag = (text, x, y, align = "center") => {
        ctx.font = "500 10px monospace";

        const w = ctx.measureText(text).width + 10;
        const h = 16;

        let left = align === "center" ? x - w / 2 : x;
        let top = y;

        left = clamp(left, 4, width - w - 4);
        top = clamp(top, 4, height - h - 4);

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(left, top, w, h, 3);
        ctx.fill();

        ctx.fillStyle = "#111111";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, left + w / 2, top + h / 2);
    };

    const drawBrackets = (x, y, w, h) => {
        const arm = Math.min(14, w / 3, h / 3);

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([]);
        ctx.lineCap = "square";
        ctx.beginPath();

        ctx.moveTo(x, y + arm);
        ctx.lineTo(x, y);
        ctx.lineTo(x + arm, y);

        ctx.moveTo(x + w - arm, y);
        ctx.lineTo(x + w, y);
        ctx.lineTo(x + w, y + arm);

        ctx.moveTo(x + w, y + h - arm);
        ctx.lineTo(x + w, y + h);
        ctx.lineTo(x + w - arm, y + h);

        ctx.moveTo(x + arm, y + h);
        ctx.lineTo(x, y + h);
        ctx.lineTo(x, y + h - arm);

        ctx.stroke();
    };

    const draw = () => {
        ctx.clearRect(0, 0, width, height);

        if (state.presence > 0.001) {
            ctx.globalAlpha = state.presence * opacity *
                (1 - 0.6 * state.lock.alpha);

            ctx.strokeStyle = color;
            ctx.lineWidth = 1;
            ctx.setLineDash([]);

            // Horizontal and vertical crosshair
            ctx.beginPath();
            ctx.moveTo(0, state.y);
            ctx.lineTo(width, state.y);
            ctx.moveTo(state.x, 0);
            ctx.lineTo(state.x, height);
            ctx.stroke();

            // Coordinates
            if (state.lock.alpha < 0.99) {
                ctx.globalAlpha = state.presence * opacity;
                drawTag(Math.round(state.x), state.x, 8);
                drawTag(Math.round(state.y), 8, state.y, "left");
            }
        }

        // Target locking brackets
        if (state.lock.alpha > 0.001) {
            ctx.globalAlpha = state.lock.alpha * opacity;

            const { x, y, w, h } = state.lock;
            drawBrackets(x, y, w, h);

            if (state.target) {
                drawTag(
                    `${Math.round(w - 12)} × ${Math.round(h - 12)}`,
                    x + w / 2,
                    y + h + 8
                );
            }
        }

        // Click pulse
        state.pulses.forEach(pulse => {
            const t = pulse.age / 0.55;
            const eased = 1 - Math.pow(1 - t, 3);

            ctx.globalAlpha = Math.pow(1 - t, 2) * opacity;
            ctx.strokeStyle = color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(
                pulse.x,
                pulse.y,
                3 + 30 * eased,
                0,
                Math.PI * 2
            );
            ctx.stroke();
        });

        ctx.globalAlpha = 1;
    };

    const wake = () => {
        if (animationFrame === null) {
            animationFrame = requestAnimationFrame(tick);
        }
    };

    const tick = now => {
        animationFrame = null;

        const dt = Math.min(0.05, Math.max(0.001,
            (now - (lastTime || now)) / 1000
        ));
        lastTime = now;

        const follow = 1 - Math.exp(
            -dt / (0.008 + smoothing * 0.16)
        );

        state.x += (state.targetX - state.x) * follow;
        state.y += (state.targetY - state.y) * follow;

        const wanted = state.inside ? 1 : 0;
        state.presence += (wanted - state.presence) *
            (1 - Math.exp(-dt / (wanted ? 0.12 : 0.25)));

        // Find target position
        let goal = {
            x: state.x - 10,
            y: state.y - 10,
            w: 20,
            h: 20
        };

if (state.target && state.inside) {
    const box = state.target.getBoundingClientRect();
    const canvasBox = canvas.getBoundingClientRect();
    const scaleX = width / canvasBox.width;
    const scaleY = height / canvasBox.height;

    goal = {
        x: (box.left - canvasBox.left) * scaleX - 6,
        y: (box.top - canvasBox.top) * scaleY - 6,
        w: box.width * scaleX + 12,
        h: box.height * scaleY + 12
    };
}
        const lock = state.lock;
        const snap = 1 - Math.exp(-dt / 0.085);

        lock.x += (goal.x - lock.x) * snap;
        lock.y += (goal.y - lock.y) * snap;
        lock.w += (goal.w - lock.w) * snap;
        lock.h += (goal.h - lock.h) * snap;

        const wantedLock = state.target && state.inside ? 1 : 0;
        lock.alpha += (wantedLock - lock.alpha) *
            (1 - Math.exp(-dt / 0.1));

        state.pulses = state.pulses.filter(pulse => {
            pulse.age += dt;
            return pulse.age < 0.55;
        });

        draw();

        const stillMoving =
            Math.abs(state.targetX - state.x) > 0.05 ||
            Math.abs(state.targetY - state.y) > 0.05 ||
            Math.abs(state.presence - wanted) > 0.002 ||
            Math.abs(lock.alpha - wantedLock) > 0.002 ||
            state.pulses.length > 0;

        if (stillMoving) wake();
        else lastTime = 0;
    };

const getPosition = event => {
    const rect = canvas.getBoundingClientRect();

    state.targetX = (event.clientX - rect.left) * width / rect.width;
    state.targetY = (event.clientY - rect.top) * height / rect.height;
};

    hero.addEventListener("pointermove", event => {
        getPosition(event);
        state.inside = true;


const found = event.target.closest(
            ".hero .eyebrow, .hero h1, .hero .hero-description, .hero-actions a, .hero-footer span"
        );

        state.target = found && hero.contains(found) ? found : null;

        wake();
    });

    hero.addEventListener("pointerleave", () => {
        state.inside = false;
        state.target = null;
        wake();
    });

    hero.addEventListener("pointerdown", event => {
        getPosition(event);

        state.pulses.push({
            x: state.targetX,
            y: state.targetY,
            age: 0
        });

        wake();
    });

    hero.addEventListener("pointerup", event => {
        if (event.pointerType !== "mouse") {
            state.inside = false;
            state.target = null;
            wake();
        }
    });

    window.addEventListener("resize", resize);

    const observer = new ResizeObserver(resize);
    observer.observe(hero);

    resize();
})();

/* ==========================================
   CERTIFICATE CARD CAROUSEL
========================================== */

(() => {
    const carousel = document.querySelector("#certificateCarousel");
    if (!carousel) return;

    const stage = carousel.querySelector("#certificateStage");
    const track = carousel.querySelector("#certificateTrack");
    const pagination = carousel.querySelector("#certificatePagination");
    const previousButton = carousel.querySelector("#certificatePrevious");
    const nextButton = carousel.querySelector("#certificateNext");
    const slides = track
        ? [...track.querySelectorAll(".certificate-slide")]
        : [];

    if (!stage || !track || !pagination || !slides.length) return;

    const autoplayDelay = 5600;
    const interactionResumeDelay = 9000;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeIndex = 0;
    let autoplayDirection = 1;
    let autoplayTimer = null;
    let resumeTimer = null;
    let interactionPaused = false;
    let isHovered = false;
    let dragState = null;
    let suppressCardClick = false;

    const dots = slides.map((slide, index) => {
        const title = slide.querySelector("h3").textContent.trim();
        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "certificate-carousel__dot";
        dot.setAttribute(
            "aria-label",
            `Go to certificate ${String(index + 1).padStart(2, "0")}: ${title}`
        );
        dot.dataset.index = String(index);
        pagination.append(dot);

        return dot;
    });

    function clearAutoplay() {
        window.clearTimeout(autoplayTimer);
        autoplayTimer = null;
    }

    function scheduleAutoplay(delay = autoplayDelay) {
        clearAutoplay();

        if (
            reducedMotion.matches ||
            document.hidden ||
            isHovered ||
            interactionPaused ||
            dragState
        ) {
            return;
        }

        autoplayTimer = window.setTimeout(() => {
            if (activeIndex === slides.length - 1) {
                autoplayDirection = -1;
            } else if (activeIndex === 0) {
                autoplayDirection = 1;
            }

            setActiveSlide(activeIndex + autoplayDirection);
            scheduleAutoplay();
        }, delay);
    }

    function pauseAfterInteraction() {
        clearAutoplay();
        window.clearTimeout(resumeTimer);
        interactionPaused = true;
        resumeTimer = window.setTimeout(() => {
            interactionPaused = false;
            scheduleAutoplay();
        }, interactionResumeDelay);
    }

    function setActiveSlide(index) {
        activeIndex = Math.max(0, Math.min(index, slides.length - 1));
        track.style.transition = "";
        track.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;

        if (
            slides.some((slide, slideIndex) =>
                slideIndex !== activeIndex &&
                slide.contains(document.activeElement)
            )
        ) {
            carousel.focus({ preventScroll: true });
        }

        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            slide.inert = !isActive;
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        dots.forEach((dot, dotIndex) => {
            if (dotIndex === activeIndex) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (previousButton) {
            previousButton.disabled = activeIndex === 0;
        }

        if (nextButton) {
            nextButton.disabled = activeIndex === slides.length - 1;
        }
    }

    function navigateBy(offset) {
        const nextIndex = Math.max(
            0,
            Math.min(activeIndex + offset, slides.length - 1)
        );

        if (nextIndex !== activeIndex) {
            setActiveSlide(nextIndex);
        }
    }

    pagination.addEventListener("click", event => {
        const dot = event.target.closest(".certificate-carousel__dot");
        if (!dot) return;

        setActiveSlide(Number(dot.dataset.index));
    });

    if (previousButton) {
        previousButton.addEventListener("click", () => navigateBy(-1));
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => navigateBy(1));
    }

    carousel.addEventListener("click", event => {
        if (
            suppressCardClick &&
            event.target.closest(".certificate-card")
        ) {
            event.preventDefault();
            event.stopPropagation();
            suppressCardClick = false;
            return;
        }

        pauseAfterInteraction();
    }, true);

    carousel.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            pauseAfterInteraction();
            navigateBy(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            pauseAfterInteraction();
            navigateBy(1);
        }
    });

    carousel.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") {
            isHovered = true;
            clearAutoplay();
        }
    });

    carousel.addEventListener("pointerleave", event => {
        if (event.pointerType === "mouse") {
            isHovered = false;
            scheduleAutoplay();
        }
    });

    stage.addEventListener("pointerdown", event => {
        if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) {
            return;
        }

        pauseAfterInteraction();
        dragState = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            lastX: event.clientX,
            lastTime: performance.now(),
            deltaX: 0,
            velocity: 0,
            isDragging: false
        };
    });

    stage.addEventListener("pointermove", event => {
        if (!dragState || event.pointerId !== dragState.pointerId) return;

        const deltaX = event.clientX - dragState.startX;
        const deltaY = event.clientY - dragState.startY;

        if (
            !dragState.isDragging &&
            Math.abs(deltaX) > 8 &&
            Math.abs(deltaX) > Math.abs(deltaY)
        ) {
            dragState.isDragging = true;
            stage.classList.add("is-dragging");
            track.style.transition = "none";
            stage.setPointerCapture(event.pointerId);
        } else if (
            !dragState.isDragging &&
            Math.abs(deltaY) > 10 &&
            Math.abs(deltaY) > Math.abs(deltaX)
        ) {
            dragState = null;
            return;
        }

        if (!dragState.isDragging) return;

        event.preventDefault();

        const now = performance.now();
        const elapsed = Math.max(1, now - dragState.lastTime);
        const instantVelocity = (event.clientX - dragState.lastX) / elapsed;
        dragState.velocity =
            dragState.velocity * 0.35 + instantVelocity * 0.65;
        dragState.deltaX = deltaX;
        dragState.lastX = event.clientX;
        dragState.lastTime = now;

        const atEdge =
            (activeIndex === 0 && deltaX > 0) ||
            (activeIndex === slides.length - 1 && deltaX < 0);
        const resistedDelta = atEdge ? deltaX * 0.32 : deltaX;

        track.style.transform =
            `translate3d(calc(-${activeIndex * 100}% + ${resistedDelta}px), 0, 0)`;
    });

    function finishDrag(event, cancelled = false) {
        if (!dragState || event.pointerId !== dragState.pointerId) return;

        const finishedDrag = dragState;
        dragState = null;
        stage.classList.remove("is-dragging");

        if (finishedDrag.isDragging && !cancelled) {
            const projectedDistance =
                finishedDrag.deltaX + finishedDrag.velocity * 180;
            const distanceThreshold = stage.clientWidth * 0.18;
            let steps = Math.round(
                Math.abs(projectedDistance) / stage.clientWidth
            );

            if (
                Math.abs(projectedDistance) >= distanceThreshold ||
                Math.abs(finishedDrag.velocity) >= 0.55
            ) {
                steps = Math.max(1, steps);
            }

            steps = Math.min(2, steps);
            suppressCardClick = true;
            window.setTimeout(() => {
                suppressCardClick = false;
            }, 0);

            if (steps > 0) {
                const direction = projectedDistance < 0 ? 1 : -1;
                navigateBy(direction * steps);
            } else {
                setActiveSlide(activeIndex);
            }
        } else {
            setActiveSlide(activeIndex);
        }

        scheduleAutoplay(interactionResumeDelay);
    }

    stage.addEventListener("pointerup", event => finishDrag(event));
    stage.addEventListener("pointercancel", event => finishDrag(event, true));

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            clearAutoplay();
        } else {
            scheduleAutoplay();
        }
    });

    setActiveSlide(activeIndex);
    scheduleAutoplay();
})();
