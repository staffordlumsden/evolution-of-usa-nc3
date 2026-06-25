const source1970s = `
  R. Finkler,
  <a href="http://www.dod.mil/pubs/foi/Science_and_Technology/WSEG/503.pdf" target="_blank" rel="noreferrer">
    <cite>Command, Control, and Communication Problems</cite>
  </a>,
  Weapons Systems Evaluation Group WSEG 159, IDA, 1971.
`;

const source1980s = `
  C. Zraket, presentation in <cite>C3 Systems for President and Military Commanders</cite>,
  session 3, <cite>National Security Issues Symposium 1981: Strategic Nuclear Policies,
  Weapons and the C3 Connection</cite>, Electronic Systems Division USAF, MITRE Corporation,
  MITRE Document M82-30, pp. 87–92,
  <a href="https://apps.dtic.mil/sti/tr/pdf/ADA122147.pdf" target="_blank" rel="noreferrer">DTIC PDF</a>.
`;

const source2026 = `
  Alex Wellerstein, “NC3 Decision Making: Individual Versus Group Process,”
  <cite>NAPSNet Special Reports</cite>, August 8, 2019,
  <a href="https://nautilus.org/napsnet/napsnet-special-reports/nc3-decision-making-individual-versus-group-process/" target="_blank" rel="noreferrer">
    Nautilus Institute
  </a>.
`;

const slides = [
  {
    image: "./assets/slides/01-1955.png",
    era: "1955",
    eraClass: "era-1950s",
    chapter: "Air Force worldwide communications",
    title: "Air Force World Wide Communications System, 1955",
    source: null,
  },
  {
    image: "./assets/slides/02-1960s.png",
    era: "1960s",
    eraClass: "era-1960s",
    chapter: "Worldwide Military Command and Control System",
    title: "Early U.S. Triad and WWMCCS in the 1960s",
    source: null,
  },
  {
    image: "./assets/slides/03-1970s.png",
    era: "1970s",
    eraClass: "era-1970s",
    chapter: "NC3 across federal bureaucracies",
    title: "U.S. NC3 embedded in and spanning federal bureaucracies",
    source: source1970s,
  },
  {
    image: "./assets/slides/04-1980s-command.png",
    era: "1980s · I",
    eraClass: "era-1980s",
    chapter: "Strategic command structure",
    title: "Strategic command structure in the 1980s",
    source: source1980s,
  },
  {
    image: "./assets/slides/05-1980s-warning.png",
    era: "1980s · II",
    eraClass: "era-1980s",
    chapter: "Ballistic missile detection",
    title: "Warning sensors and ballistic missile attack detection",
    source: source1980s,
  },
  {
    image: "./assets/slides/06-1980s-bombers.png",
    era: "1980s · III",
    eraClass: "era-1980s",
    chapter: "Connectivity to bombers",
    title: "Connectivity to strategic bombers",
    source: source1980s,
  },
  {
    image: "./assets/slides/07-1980s-missiles.png",
    era: "1980s · IV",
    eraClass: "era-1980s",
    chapter: "Connectivity to missile fields",
    title: "Connectivity to missile fields",
    source: source1980s,
  },
  {
    image: "./assets/slides/08-1980s-submarines.png",
    era: "1980s · V",
    eraClass: "era-1980s",
    chapter: "Connectivity to missile submarines",
    title: "Connectivity to missile submarines",
    source: source1980s,
  },
  {
    image: "./assets/slides/09-2000s.png",
    era: "2001–2010",
    eraClass: "era-2000s",
    chapter: "The new nuclear triad",
    title: "The New Triad",
    source: null,
  },
  {
    image: "./assets/slides/10-2026.png",
    era: "2026",
    eraClass: "era-2020s",
    chapter: "Presidential authority and group process",
    title: "U.S. NC3 and nuclear decision-making",
    source: source2026,
  },
];

const AUTOPLAY_DELAY = 7000;

const slideshow = document.querySelector(".slideshow");
const image = document.querySelector("#slide-image");
const eraHeading = document.querySelector("#era-heading");
const chapterHeading = document.querySelector("#chapter-heading");
const counter = document.querySelector("#slide-counter");
const previousButton = document.querySelector("#previous-button");
const playButton = document.querySelector("#play-button");
const nextButton = document.querySelector("#next-button");
const timeline = document.querySelector("#timeline");
const sourcePanel = document.querySelector("#source-panel");
const sourceContent = document.querySelector("#source-content");
const sourceToggle = document.querySelector("#source-toggle");
const sourceToggleLabel = document.querySelector("#source-toggle-label");

let currentIndex = 0;
let isPlaying = false;
let autoplayTimer = null;
let transitionTimer = null;
let hideUiTimer = null;
let touchStartX = null;
let sourceExpanded = false;

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function preloadAdjacentSlides() {
  const indexes = [
    (currentIndex + 1) % slides.length,
    (currentIndex - 1 + slides.length) % slides.length,
  ];

  indexes.forEach((index) => {
    const preloadImage = new Image();
    preloadImage.src = slides[index].image;
  });
}

function setSourceExpanded(expanded) {
  sourceExpanded = expanded;
  sourcePanel.classList.toggle("is-expanded", expanded);
  sourceToggle.setAttribute("aria-expanded", String(expanded));
  sourceToggle.setAttribute("aria-label", expanded ? "Collapse source details" : "Expand source details");
  sourceToggleLabel.textContent = expanded ? "Less" : "More";
}

function updateTimeline() {
  [...timeline.children].forEach((dot, index) => {
    const isActive = index === currentIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function renderSlide({ animate = true } = {}) {
  const slide = slides[currentIndex];

  clearTimeout(transitionTimer);
  setSourceExpanded(false);

  if (animate) {
    image.classList.add("is-changing");
  }

  const updateContent = () => {
    image.src = slide.image;
    image.alt = slide.title;
    eraHeading.textContent = slide.era;
    eraHeading.className = `era-heading ${slide.eraClass}`;
    chapterHeading.textContent = slide.chapter;
    counter.textContent = `${padNumber(currentIndex + 1)} / ${padNumber(slides.length)}`;
    counter.setAttribute("aria-label", `Slide ${currentIndex + 1} of ${slides.length}`);

    if (slide.source) {
      sourceContent.innerHTML = slide.source;
      sourcePanel.hidden = false;
    } else {
      sourceContent.innerHTML = "";
      sourcePanel.hidden = true;
    }

    updateTimeline();
    preloadAdjacentSlides();

    requestAnimationFrame(() => {
      image.classList.remove("is-changing");
    });
  };

  if (animate) {
    transitionTimer = window.setTimeout(updateContent, 130);
  } else {
    updateContent();
  }
}

function showSlide(index, options) {
  currentIndex = (index + slides.length) % slides.length;
  renderSlide(options);

  if (isPlaying) {
    restartAutoplay();
  }
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function previousSlide() {
  showSlide(currentIndex - 1);
}

function restartAutoplay() {
  window.clearInterval(autoplayTimer);
  autoplayTimer = window.setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide();
  }, AUTOPLAY_DELAY);
}

function setPlaying(playing) {
  isPlaying = playing;
  playButton.classList.toggle("is-playing", playing);
  playButton.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");

  if (playing) {
    restartAutoplay();
    scheduleUiHide();
  } else {
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
    window.clearTimeout(hideUiTimer);
    slideshow.classList.remove("ui-is-hidden");
  }
}

function scheduleUiHide() {
  window.clearTimeout(hideUiTimer);
  slideshow.classList.remove("ui-is-hidden");

  if (!isPlaying || sourceExpanded) {
    return;
  }

  hideUiTimer = window.setTimeout(() => {
    slideshow.classList.add("ui-is-hidden");
  }, 2600);
}

function buildTimeline() {
  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = "timeline-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to ${slide.era}: ${slide.chapter}`);
    dot.addEventListener("click", () => showSlide(index));
    timeline.append(dot);
  });
}

previousButton.addEventListener("click", previousSlide);
nextButton.addEventListener("click", nextSlide);
playButton.addEventListener("click", () => setPlaying(!isPlaying));

sourceToggle.addEventListener("click", () => {
  setSourceExpanded(!sourceExpanded);
  scheduleUiHide();
});

window.addEventListener("keydown", (event) => {
  const activeElement = document.activeElement;
  const isLinkFocused = activeElement?.tagName === "A";

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    previousSlide();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    nextSlide();
  } else if (event.key === " " && !isLinkFocused) {
    event.preventDefault();
    setPlaying(!isPlaying);
  } else if (event.key === "Home") {
    event.preventDefault();
    showSlide(0);
  } else if (event.key === "End") {
    event.preventDefault();
    showSlide(slides.length - 1);
  }

  scheduleUiHide();
});

window.addEventListener("pointermove", scheduleUiHide, { passive: true });
window.addEventListener("pointerdown", scheduleUiHide, { passive: true });

window.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0]?.clientX ?? null;
  },
  { passive: true },
);

window.addEventListener(
  "touchend",
  (event) => {
    if (touchStartX === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
    const distance = touchEndX - touchStartX;
    touchStartX = null;

    if (Math.abs(distance) < 55) {
      return;
    }

    if (distance > 0) {
      previousSlide();
    } else {
      nextSlide();
    }
  },
  { passive: true },
);

document.addEventListener("visibilitychange", () => {
  if (document.hidden && isPlaying) {
    window.clearInterval(autoplayTimer);
  } else if (!document.hidden && isPlaying) {
    restartAutoplay();
  }
});

buildTimeline();
renderSlide({ animate: false });
