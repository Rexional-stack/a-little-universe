
const enterButton = document.getElementById("enter-button");
const backButton = document.getElementById("back-button");
const galleryBackButton = document.getElementById("gallery-back-button");

const welcomeContent = document.querySelector(".welcome-content");
const letterScreen = document.getElementById("letter-screen");
const galleryScreen = document.getElementById("gallery-screen");

// OPEN LETTER
enterButton.addEventListener("click", function () {
  welcomeContent.hidden = true;
  letterScreen.hidden = false;
});

// BACK TO WELCOME
backButton.addEventListener("click", function () {
  letterScreen.hidden = true;
  welcomeContent.hidden = false;
});

// OPEN GALLERY
const nextButton = document.createElement("button");

nextButton.textContent = "Explore Our Memories ✦";
nextButton.id = "next-gallery-button";

letterScreen.appendChild(nextButton);

nextButton.addEventListener("click", function () {
  letterScreen.classList.add("page-exit");

  setTimeout(function () {
    letterScreen.hidden = true;
    letterScreen.classList.remove("page-exit");

    galleryScreen.hidden = false;
    galleryScreen.classList.add("page-enter");

    setTimeout(function () {
      galleryScreen.classList.remove("page-enter");
    }, 800);

  }, 500);
});

// BACK TO LETTER
galleryBackButton.addEventListener("click", function () {
  galleryScreen.classList.add("page-exit");

  setTimeout(function () {
    galleryScreen.hidden = true;
    galleryScreen.classList.remove("page-exit");

    letterScreen.hidden = false;
    letterScreen.classList.add("page-enter");

    setTimeout(function () {
      letterScreen.classList.remove("page-enter");
    }, 800);

  }, 500);
});

// MEMORY LIGHTBOX

const memoryLightbox = document.getElementById("memory-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeLightbox = document.getElementById("close-lightbox");
// SHOOTING STARS

const shootingContainer = document.querySelector(".shooting-stars");

function createShootingStar() {
  if (!shootingContainer) return;

  const star = document.createElement("span");
  star.classList.add("shooting-star");

  // Posisi awal di kanan atas
  const startTop = Math.random() * 35;
  const startLeft = 65 + Math.random() * 35;

  // Kecepatan bintang
  const duration = 1400 + Math.random() * 1000;

  star.style.top = startTop + "%";
  star.style.left = startLeft + "%";
  star.style.animationDuration = duration + "ms";

  shootingContainer.appendChild(star);

  setTimeout(function () {
    star.remove();
  }, duration);
}

// Kemunculan bintang secara berkala
setInterval(function () {
  if (!document.hidden) {
    createShootingStar();
  }
}, 3000);

const galleryPhotos = document.querySelectorAll(
  ".photo-card img, .memory-card img, .moment-row img"
)

/// OPEN PHOTOS AND SCREENSHOTS

galleryPhotos.forEach(function (photo) {
  photo.addEventListener("click", function () {
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;

    const lightboxCaption = memoryLightbox.querySelector("p");

    if (photo.closest(".moment-row")) {
      lightboxCaption.textContent =
        "Some little conversations are worth keeping. ✦";
    } else if (photo.closest(".memory-card")) {
      lightboxCaption.textContent =
        "Kenangan yang tercipta, meski tak pernah berada di tempat yang sama. ✦";
    } else {
      lightboxCaption.textContent =
        "Sama siapapun dia kedepannya, aku harap itu yang terbaik. ✦";
    }

    memoryLightbox.hidden = false;
  });
});


// Close with button
closeLightbox.addEventListener("click", function () {
  memoryLightbox.hidden = true;
  lightboxImage.src = "";
});

// Close by tapping background
memoryLightbox.addEventListener("click", function (event) {
  if (event.target === memoryLightbox) {
    memoryLightbox.hidden = true;
    lightboxImage.src = "";
  }
});

// Close with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    memoryLightbox.hidden = true;
    lightboxImage.src = "";
  }
});




/* =================================
   TIMELINE, MEMORIES & CLOSING
================================= */

const timelineScreen = document.getElementById("timeline-screen");
const timelineBackButton = document.getElementById("timeline-back-button");
const timelineNextButton = document.getElementById("timeline-next-button");

const memoriesScreen = document.getElementById("memories-screen");
const memoriesNextButton = document.getElementById("memories-next-button");

const momentsScreen = document.getElementById("moments-screen");
const momentsNextButton = document.getElementById("moments-next-button");
const momentsBackButton = document.getElementById("moments-back-button");
const confessionScreen = document.getElementById("confession-screen");
const confessionBackButton = document.getElementById("confession-back-button");
const confessionNextButton = document.getElementById("confession-next-button");

const closingStar = document.getElementById("closing-star");
const closingStarMessage = document.getElementById("closing-star-message");

const closingScreen = document.getElementById("closing-screen");
const closingBackButton = document.getElementById("closing-back-button");

// TRANSITION FUNCTION
function changePage(currentPage, nextPage) {
  currentPage.classList.add("page-exit");

  setTimeout(function () {
    currentPage.hidden = true;
    currentPage.classList.remove("page-exit");

    nextPage.hidden = false;
    nextPage.classList.add("page-enter");

    setTimeout(function () {
      nextPage.classList.remove("page-enter");
    }, 800);

  }, 500);
}

// GALLERY TO TIMELINE
const timelineOpenButton = document.createElement("button");

timelineOpenButton.textContent = "Our Timeline ✦";
timelineOpenButton.className = "timeline-nav-button";
timelineOpenButton.id = "timeline-open-button";

galleryScreen.appendChild(timelineOpenButton);

timelineOpenButton.addEventListener("click", function () {
  changePage(galleryScreen, timelineScreen);
});

// TIMELINE BACK TO GALLERY
timelineBackButton.addEventListener("click", function () {
  changePage(timelineScreen, galleryScreen);
});

// TIMELINE TO MEMORIES
timelineNextButton.addEventListener("click", function () {
  changePage(timelineScreen, memoriesScreen);
});

// MEMORIES BACK TO TIMELINE
const memoriesBackButton = document.createElement("button");

memoriesBackButton.textContent = "↶ Back to Timeline";
memoriesBackButton.className = "timeline-nav-button";
memoriesBackButton.id = "memories-back-button";

memoriesScreen.appendChild(memoriesBackButton);

memoriesBackButton.addEventListener("click", function () {
  changePage(memoriesScreen, timelineScreen);
});

// MEMORIES TO THE LITTLE THINGS I MISS
memoriesNextButton.textContent = "The Little Things I Miss ✦";

memoriesNextButton.addEventListener("click", function () {
  changePage(memoriesScreen, momentsScreen);
});


// THE LITTLE THINGS I MISS TO CLOSING

if (momentsNextButton && confessionScreen) {
  momentsNextButton.addEventListener("click", function () {
    changePage(momentsScreen, confessionScreen);
  });
}

if (confessionBackButton && momentsScreen) {
  confessionBackButton.addEventListener("click", function () {
    changePage(confessionScreen, momentsScreen);
  });
}

if (confessionNextButton && closingScreen) {
  confessionNextButton.addEventListener("click", function () {
    changePage(confessionScreen, closingScreen);
  });
}
// MOMENTS BACK TO MEMORIES

if (momentsBackButton && momentsScreen && memoriesScreen) {
  momentsBackButton.addEventListener("click", function () {
    changePage(momentsScreen, memoriesScreen);
  });
}
// CLOSING BACK TO CONFESSION

if (closingBackButton && confessionScreen) {
  closingBackButton.addEventListener("click", function () {
    changePage(closingScreen, confessionScreen);
  });
}

;// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");

let musicPlaying = false;

// Fungsi menyalakan musik
function playMusic() {
  backgroundMusic.play()
    .then(function () {
      musicPlaying = true;
      musicButton.textContent = "♫ Music On";
    })
    .catch(function () {
      musicPlaying = false;
      musicButton.textContent = "♫ Music Off";
    });
}

// Tombol musik
musicButton.addEventListener("click", function () {
  if (musicPlaying) {
    backgroundMusic.pause();
    musicPlaying = false;
    musicButton.textContent = "♫ Music Off";
  } else {
    playMusic();
  }
});

// Musik dimulai ketika masuk universe
enterButton.addEventListener("click", function () {
  playMusic();
});
// WHISPERS OF THE STARS

const interactiveStars = document.getElementById("interactive-stars");
const secretMessage = document.getElementById("secret-message");
const secretText = document.getElementById("secret-text");
const closeSecret = document.getElementById("close-secret");

const starMessages = [
  "Semoga langkahmu selalu ringan. Mimpimu satu per satu tercapai. Aku tetap di sini mendukungmu. Sampai jumpa di cerita baik berikutnya. ✦",
  "Teruslah tumbuh. Tetap jadi dirimu. Kamu selalu berarti. Bahagia selalu, Vin. ✦",
  "Jangan menyerah, ya. Banyak hal indah menunggumu. Aku selalu mendoakanmu. Jaga diri, Vin. ✦",
  "Tetap semangat, ya. Jangan pernah berhenti mengejar mimpi. Aku masih menyayangimu dan akan selalu mendukungmu. Take care, Vin. ✦"
];
let foundStars = new Set();
function createInteractiveStars() {
  if (!interactiveStars) return;

  interactiveStars.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const star = document.createElement("button");

    star.classList.add("interactive-star");

    const isSpecial = i === 4;

    star.textContent = isSpecial ? "★" : "✧";
    if (isSpecial) {
      star.classList.add("special");
    }

    star.style.left = (12 + Math.random() * 76) + "%";
    star.style.top = (15 + Math.random() * 65) + "%";

    star.setAttribute("aria-label", "Touch the star");

    star.addEventListener("click", function () {

  // Tandai bintang sebagai ditemukan
  star.classList.add("found");

  if (isSpecial) {
    secretText.textContent =
      "You are one of the little reasons this universe feels special. Thank you for being part of my year.";
  } else {
    secretText.textContent = starMessages[i];
  }

  secretMessage.hidden = false;
});

    interactiveStars.appendChild(star);
  }
}

createInteractiveStars();

// CLOSE SECRET MESSAGE

closeSecret.addEventListener("click", function () {
  secretMessage.hidden = true;
});

secretMessage.addEventListener("click", function (event) {
  if (event.target === secretMessage) {
    secretMessage.hidden = true;
  }
});
/* COUNTDOWN TO 2027 */

const countdownTarget = new Date("2026-12-31T17:00:00Z").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = countdownTarget - now;

  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");
  const label = document.querySelector(".countdown-label");

  if (!days || !hours || !minutes || !seconds) return;

  if (distance <= 0) {
    days.textContent = "00";
    hours.textContent = "00";
    minutes.textContent = "00";
    seconds.textContent = "00";

    if (label) {
      label.textContent = "HAPPY NEW YEAR 2027 ✦";
    }

    return;
  }

  days.textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
  hours.textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, "0");
  minutes.textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, "0");
  seconds.textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ONE LAST STAR

if (closingStar && closingStarMessage) {
  closingStar.addEventListener("click", function () {
    closingStarMessage.hidden = !closingStarMessage.hidden;

    closingStar.classList.toggle(
      "star-revealed",
      !closingStarMessage.hidden
    );
  });
}

// FINAL ENDING

const endJourneyButton = document.getElementById("end-journey-button");
const finalEnding = document.getElementById("final-ending");

if (endJourneyButton && finalEnding) {
  endJourneyButton.addEventListener("click", function () {

    // Tampilkan layar terakhir
    finalEnding.hidden = false;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        finalEnding.classList.add("show-ending");
      });
    });

    // Fade out musik selama kurang lebih 15 detik
    if (backgroundMusic && !backgroundMusic.paused) {
      const originalVolume = backgroundMusic.volume;
      let volume = originalVolume;

      const fadeAudio = setInterval(function () {
        volume -= 0.01;

        if (volume <= 0) {
          backgroundMusic.volume = 0;
          backgroundMusic.pause();
          backgroundMusic.volume = originalVolume;
          clearInterval(fadeAudio);
        } else {
          backgroundMusic.volume = volume;
        }

      }, 100);
    }

  });
}
