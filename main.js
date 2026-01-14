const bandits = {
  A: [111, 111, 666, 666],
  B: [400, 400, 400, 400],
  C: [200, 200, 200, 999],
};

const outcomeImages = {
  A: {
    111: "./assets/machines/A-111.png",
    666: "./assets/machines/A-666.png",
  },
  B: {
    400: "./assets/machines/B-400.png",
  },
  C: {
    200: "./assets/machines/C-200.png",
    999: "./assets/machines/C-999.png",
  },
};

let totalScore = 0;
let steps = 0;

function sampleUniform(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pad3(n) {
  const s = String(n);
  if (s.length >= 3) return s;
  return s.padStart(3, "0");
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = value;
}

function setReward(machineKey, value) {
  const el = document.querySelector(`[data-reward="${machineKey}"]`);
  if (!el) return;
  const s = pad3(value);
  for (let i = 0; i < 3; i += 1) {
    const digitEl = el.querySelector(`[data-digit="${i}"]`);
    if (!digitEl) continue;
    digitEl.textContent = s[i] ?? "0";
  }
}

function spin(machineKey) {
  const button = document.querySelector(`button.machine[data-machine="${machineKey}"]`);
  const frame = button?.querySelector(".machine__frame");
  if (!frame) return;

  frame.classList.remove("is-spinning");
  void frame.offsetWidth;
  frame.classList.add("is-spinning");
}

function setMachineImage(machineKey, reward) {
  const button = document.querySelector(`button.machine[data-machine="${machineKey}"]`);
  const img = button?.querySelector("img.machine__img");
  if (!img) return;

  const nextSrc = outcomeImages?.[machineKey]?.[reward];
  if (!nextSrc) return;
  img.src = nextSrc;
}

function onPull(machineKey) {
  const reward = sampleUniform(bandits[machineKey]);

  steps += 1;
  totalScore += reward;

  setText("steps", String(steps));
  setText("totalScore", String(totalScore));
  setText("lastReward", `${machineKey}: ${reward}`);

  spin(machineKey);
  setMachineImage(machineKey, reward);
  setReward(machineKey, reward);
}

function init() {
  setText("steps", "0");
  setText("totalScore", "0");
  setText("lastReward", "—");

  for (const key of Object.keys(bandits)) {
    setReward(key, 0);
  }

  document.querySelectorAll("button.machine").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.machine;
      if (!key || !bandits[key]) return;
      onPull(key);
    });
  });
}

init();
