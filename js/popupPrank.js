let chillPopupShown = false;
let chillTimerId = null;

const hackedPopup = document.getElementById("popup-hacked");
const chillPopup = document.getElementById("popup-chill");
const overlay = document.getElementById("popup-overlay");
const popupText = document.getElementById("popup-text");
const countdownEl = document.getElementById("countdown");
const closeBtn = document.getElementById("close-btn");

const isMobile = window.innerWidth <= 768;
const hackedMessage = isMobile
  ? "Your Device Has Been Hacked<br><br>Immediate Action Is Required!"
  : "Your Computer Has Been Hacked<br><br>Immediate Action Is Required!";

function revealGif() {
  const gifWrapper = document.getElementById("mobile-gif");
  const gif = document.getElementById("troll-img");
  if (!gifWrapper || !gif) return;
  gif.src = "assets/troll.gif";
  gifWrapper.style.display = "flex";
}

function finishChillPopup() {
  if (chillPopup.style.display === "none") return;

  clearTimeout(chillTimerId);
  chillTimerId = null;

  chillPopup.style.display = "none";
  overlay.style.display = "none";
  pauseTypewriter = false;

  document.removeEventListener("click", handleChillOutsideTap);
  document.removeEventListener("touchstart", handleChillOutsideTap);

  revealGif();
}

function handleChillOutsideTap(event) {
  // Ignore taps on the chill box itself so tapping the card doesn't dismiss it
  if (chillPopup.contains(event.target)) return;
  finishChillPopup();
}

function showPopup() {
  if (sessionStorage.getItem("popupShown")) return;
  sessionStorage.setItem("popupShown", "true");

  pauseTypewriter = true;
  overlay.style.display = "block";
  popupText.innerHTML = hackedMessage;
  hackedPopup.style.display = "block";

  let countdown = 3;
  countdownEl.textContent = countdown;

  const countdownTimer = setInterval(() => {
    countdown--;
    if (countdown === 0) {
      clearInterval(countdownTimer);
      countdownEl.classList.add("hidden");
      closeBtn.classList.remove("hidden");
    } else {
      countdownEl.textContent = countdown;
    }
  }, 1000);

  closeBtn.onclick = (event) => {
    event.stopPropagation();
    hidePopupAndShowChill(true);
  };
}

function hidePopupAndShowChill(clicked = false) {
  if (chillPopupShown) return;
  chillPopupShown = true;

  hackedPopup.style.display = "none";
  chillPopup.style.display = "block";

  // Delay listener attachment slightly so the Close click doesn't immediately dismiss it
  setTimeout(() => {
    document.addEventListener("click", handleChillOutsideTap);
    document.addEventListener("touchstart", handleChillOutsideTap, { passive: true });
  }, 50);

  chillTimerId = setTimeout(() => {
    finishChillPopup();
  }, 5000);
}

if (sessionStorage.getItem("popupShown")) {
  revealGif();
} else {
  setTimeout(showPopup, 7000);
}