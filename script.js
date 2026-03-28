let step = 0;

function startGame() {
  document.getElementById("loader").style.display = "block";
  document.getElementById("gameArea").innerHTML = "";

  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    step = 0;
    showStep();
  }, 1500);
}

function showStep() {
  const name = document.getElementById("name").value || "User";
  const area = document.getElementById("gameArea");

  if (step === 0) {
    area.innerHTML = `<p>🤔 Ready ${name}?</p><button onclick="next()">Start</button>`;
  }

  else if (step === 1) {
    area.innerHTML = `<p>🧠 Tap to reveal your personality</p><button onclick="next()">Reveal</button>`;
  }

  else if (step === 2) {
    const traits = ["Creative 🎨", "Ambitious 🚀", "Emotional ❤️", "Smart 🧠"];
    const t = traits[Math.floor(Math.random() * traits.length)];
    area.innerHTML = `<p class="emoji">🧠 You are ${t}</p><button onclick="next()">Next</button>`;
  }

  else if (step === 3) {
    area.innerHTML = `
      <p>🎯 Choose your path</p>
      <button onclick="choose()">Love 💘</button>
      <button onclick="choose()">Career 💼</button>
    `;
  }

  else if (step === 4) {
    area.innerHTML = `<p>🔮 Calculating your future...</p><button onclick="next()">Reveal</button>`;
  }

  else if (step === 5) {
    const futures = [
      "Big success coming 🚀",
      "Someone is thinking about you 💘",
      "Opportunity is near ✨"
    ];

    const result = futures[Math.floor(Math.random() * futures.length)];
    const score = Math.floor(Math.random() * 100);

    const daily = getDailyPrediction(name);

    area.innerHTML = `
      <p>${result}</p>
      <p>🏆 Luck Score: ${score}/100</p>
      <p>📅 Daily Prediction: ${daily}</p>
      <button onclick="spin()">🎡 Spin Luck</button>
    `;

    saveHistory(result);
    updateLeaderboard(score);
    speak(result);
  }

  else if (step === 6) {
    area.innerHTML = `
      <p id="secret">🔒 Hidden message</p>
      <button onclick="unlock()">Unlock 😳</button>
    `;
  }
}

function next() {
  step++;
  showStep();
}

function choose() {
  step++;
  showStep();
}

function spin() {
  const rewards = ["Lucky Day 🍀", "Money Gain 💰", "Love Message 💘"];
  alert("🎡 " + rewards[Math.floor(Math.random() * rewards.length)]);
  step++;
  showStep();
}

function unlock() {
  document.getElementById("secret").innerText = "😳 Someone is thinking about you!";
}

/* Daily Prediction */
function getDailyPrediction(name) {
  const predictions = [
    "Today is lucky for money 💰",
    "Someone will message you 📩",
    "Good news coming soon ✨",
    "Focus on work today 💼",
    "Avoid arguments today ⚠️"
  ];

  const day = new Date().getDate();
  const index = (name.length + day) % predictions.length;
  return predictions[index];
}

/* Dream Meaning */
function dreamMeaning() {
  const dreams = {
    water: "Money or emotions coming 💧",
    snake: "Enemy or fear 🐍",
    flying: "Success coming soon 🕊️",
    falling: "Stress in mind 😟"
  };

  let input = prompt("What did you see in dream?");
  if (dreams[input]) {
    alert(dreams[input]);
  } else {
    alert("Interesting dream! Big change coming ✨");
  }
}

/* WhatsApp Share */
function shareWhatsApp() {
  const text = document.getElementById("gameArea").innerText;
  const url = "https://wa.me/?text=" + encodeURIComponent(text);
  window.open(url);
}

/* Save History */
function saveHistory(text) {
  let history = JSON.parse(localStorage.getItem("kundliHistory")) || [];
  history.push(text);
  localStorage.setItem("kundliHistory", JSON.stringify(history));
}

/* Show History */
function showHistory() {
  const history = JSON.parse(localStorage.getItem("kundliHistory")) || [];
  alert(history.join("\n\n") || "No history yet!");
}

/* Leaderboard */
function updateLeaderboard(score) {
  let best = localStorage.getItem("bestScore") || 0;
  if (score > best) {
    localStorage.setItem("bestScore", score);
    alert("🏆 New High Score!");
  }
}

/* Voice */
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speechSynthesis.speak(speech);
}