const giftContainer = document.getElementById("gift-container");
const sparkleContainer = document.getElementById("sparkle-container");
const sleigh = document.querySelector(".sleigh");

const popSound = document.getElementById("popSound");
const jingleSound = document.getElementById("jingleSound");
const hohoSound = document.getElementById("hohoSound");
const hohoText = document.getElementById("hohoText");


const gifts = [
  "images/gift1.png",
  "images/gift2.png",
  "images/gift3.png",
  "images/gift4.png"
];

// =======================
// 🎵 MUSIC FIRST CLICK
// =======================
let musicStarted = false;
let hohoPlaying = false;

document.addEventListener("click", () => {
  if (!musicStarted) {
    jingleSound.volume = 0.3;
    jingleSound.play();

    hohoSound.volume=0.6;
    hohoSound.play();
    hohoSound.pause();
    hohoSound.currentTime = 0;
    
    musicStarted = true;
  }

  popSound.currentTime = 0;
  popSound.play();

  const sleighRect = sleigh.getBoundingClientRect();
  const startX = sleighRect.left + sleighRect.width / 2;
  const startY = sleighRect.top + sleighRect.height / 2;

  // 👉 CLICK PAR 3 GIFTS
  for (let i = 0; i < 4; i++) {
    dropGift(startX, startY);
    createSparkle(startX, startY);
  }
});

// =======================
// 🎅 SANTA SOUND LOGIC (NEW)
// =======================
function handleSantaSound() {
  const rect = sleigh.getBoundingClientRect();

  const isVisible =
    rect.right > 0 && rect.left < window.innerWidth;

  if (isVisible && !hohoPlaying) {
    hohoSound.currentTime = 0;
    hohoSound.volume = 0.6;
    hohoSound.play();
    hohoPlaying = true;

    hohoText.classList.add("hoho-show");
    hohoText.style.opacity = "1";
  }

  if (!isVisible && hohoPlaying) {
    hohoSound.pause();
    hohoPlaying = false;

    hohoText.classList.remove("hoho-show");
    hohoText.style.opacity = "0";
  }

  // 🔹 Update HO HO HO position to follow Santa
  if (hohoPlaying) {
    hohoText.style.left = rect.left + rect.width / 2 - hohoText.offsetWidth / 2 + "px";
    hohoText.style.top = rect.top - 40 + "px"; // above sleigh
  }

  requestAnimationFrame(handleSantaSound);
}

// 🔥 START SANTA SOUND CHECK
handleSantaSound();

// =======================
// 🎁 GIFT DROP LOGIC (SAME)
// =======================
function dropGift(x, y) {
  const gift = document.createElement("img");
  gift.src = gifts[Math.floor(Math.random() * gifts.length)];
  gift.className = "gift";

  let posX = x;
  let posY = y;

  gift.style.left = posX + "px";
  gift.style.top = posY + "px";
  gift.style.opacity = "0";
  gift.style.transform = "scale(0.3)";

  giftContainer.appendChild(gift);

  // BOOM EFFECT
  requestAnimationFrame(() => {
    gift.style.transition = "transform 0.3s ease, opacity 0.3s ease";
    gift.style.opacity = "1";
    gift.style.transform = "scale(1)";
  });

  let velocityY = 0;
  let swing = (Math.random() * 2 - 1) * 1.5;
  let rotation = (Math.random() * 2 - 1) * 2;

  const snowGround = document.getElementById("snow-ground");
  const groundY = snowGround.getBoundingClientRect().top + 20;

  function fall() {
    velocityY += 0.5;
    posY += velocityY;
    posX += swing;
    swing += (Math.random() - 0.5) * 0.2;

    gift.style.left = posX + "px";
    gift.style.top = posY + "px";
    gift.style.transform = `rotate(${rotation}deg)`;

    if (posY < groundY) {
      requestAnimationFrame(fall);
    } else {
      gift.style.top = groundY + "px";
      gift.style.transform = "rotate(0deg)";
    }
  }

  setTimeout(() => {
    fall();
  }, 250);
}

// =======================
// ✨ SPARKLES (SAME)
// =======================
function createSparkle(x, y) {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";

  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";

  const sx = (Math.random() - 0.5) * 150;
  const sy = (Math.random() - 0.5) * 150;

  sparkle.style.setProperty("--sx", sx + "px");
  sparkle.style.setProperty("--sy", sy + "px");

  sparkleContainer.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
}
