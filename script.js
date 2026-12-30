// =====================================================
// EDIT YOUR PERSONAL CONTENT HERE
// Keep the text between the backticks (` `).
// You can add as many lines and paragraphs as you like.
// =====================================================

const content = {
  question: "Can we start this year's first moment together?",

  yesMessage: `You just made this moment beautiful! ❤️

Here's to a beautiful beginning,
countless smiles and unforgettable memories.

Happy New Year, my dearest one! 🥹❤️`,

  letterHeading: "My Dearest One",

  noLetter: `My Dearest One,

I don't know how to put all my feelings into words,
but I wanted to make this little moment special.

You are someone who brings a different kind
of happiness into my life.

There are so many things I wish to tell you,
so many moments I wish to share with you.

I don't know what the future holds,
but I genuinely hope it brings us
beautiful memories and countless smiles.

Thank you for being someone special.

With lots of love,
Someone who cares about you ❤️`,

  // Milliseconds between each typed character.
  // Smaller number = faster typing; larger number = slower typing.
  typingSpeed: 55
};

// =====================================================
// WEBSITE LOGIC - YOU CAN LEAVE THIS PART UNCHANGED
// =====================================================

const questionScreen = document.getElementById("questionScreen");
const letterScreen = document.getElementById("letterScreen");
const yesScreen = document.getElementById("yesScreen");
const letterHeading = document.getElementById("letterHeading");
const letterText = document.getElementById("letterText");
const cursor = document.getElementById("cursor");
const heartsContainer = document.getElementById("ambientHearts");

let typingTimer = null;
let heartTimer = null;
let currentIndex = 0;
const letterCharacters = Array.from(content.noLetter);

document.getElementById("question").textContent = content.question;
document.getElementById("yesMessage").textContent = content.yesMessage;
letterHeading.textContent = content.letterHeading;

document.getElementById("noBtn").addEventListener("click", () => {
  stopAnimations();
  showScreen(letterScreen);
  startLetter();
});

document.getElementById("yesBtn").addEventListener("click", () => {
  stopAnimations();
  showScreen(yesScreen);
  startHearts();
});

document.getElementById("restartBtn").addEventListener("click", restartWebsite);
document.getElementById("yesRestartBtn").addEventListener("click", restartWebsite);

function showScreen(screenToShow) {
  [questionScreen, letterScreen, yesScreen].forEach(screen => {
    screen.classList.add("hidden");
  });
  screenToShow.classList.remove("hidden");
}

function startLetter() {
  clearTimeout(typingTimer);
  typingTimer = null;
  currentIndex = 0;
  letterText.textContent = "";
  cursor.style.display = "inline-block";
  typeNextCharacter();
}

function typeNextCharacter() {
  if (currentIndex >= letterCharacters.length) {
    cursor.style.display = "none";
    typingTimer = null;
    return;
  }

  letterText.textContent += letterCharacters[currentIndex];
  currentIndex += 1;

  typingTimer = setTimeout(typeNextCharacter, content.typingSpeed);
}

function startHearts() {
  stopHeartTimer();
  const heartSymbols = ["❤️", "💗", "💕", "💖", "💓"];

  heartTimer = setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${15 + Math.random() * 20}px`;
    heart.style.animationDuration = `${4 + Math.random() * 4}s`;
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 8500);
  }, 280);
}

function stopAnimations() {
  if (typingTimer !== null) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
  stopHeartTimer();
}

function stopHeartTimer() {
  if (heartTimer !== null) {
    clearInterval(heartTimer);
    heartTimer = null;
  }
}

function restartWebsite() {
  stopAnimations();
  letterText.textContent = "";
  cursor.style.display = "inline-block";
  heartsContainer.innerHTML = "";
  currentIndex = 0;
  showScreen(questionScreen);
}
