// ==========================================================================
// GAME ENGINE & COMPLETE LEVEL DATABASE
// ==========================================================================
const levelDatabase = [
    { levelIndex: 1, name: "Letter A", subtitle: "Level 1: Letter A - Replicate the shape!", pattern: [0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,1,1,1,1,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0] },
    { levelIndex: 2, name: "Letter B", subtitle: "Level 2: Letter B - Replicate the shape!", pattern: [0,1,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0] },
    { levelIndex: 3, name: "Letter C", subtitle: "Level 3: Letter C - Replicate the shape!", pattern: [0,0,1,1,1,1,0,0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,0,1,1,1,1,0] },
    { levelIndex: 4, name: "Letter D", subtitle: "Level 4: Letter D - Replicate the shape!", pattern: [0,1,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0] },
    { levelIndex: 5, name: "Letter E", subtitle: "Level 5: Letter E - Replicate the shape!", pattern: [0,1,1,1,1,1,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,1,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,1,1,1,0] },
    { levelIndex: 6, name: "Letter F", subtitle: "Level 6: Letter F - Replicate the shape!", pattern: [0,1,1,1,1,1,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,1,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0] },
    { levelIndex: 7, name: "Letter G", subtitle: "Level 7: Letter G - Replicate the shape!", pattern: [0,0,1,1,1,1,0,0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,1,1,1,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,1,1,1,0] },
    { levelIndex: 8, name: "Letter H", subtitle: "Level 8: Letter H - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,1,1,1,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0] },
    { levelIndex: 9, name: "Letter I", subtitle: "Level 9: Letter I - Replicate the shape!", pattern: [0,1,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,1,1,1,1,0] },
    { levelIndex: 10, name: "Letter J", subtitle: "Level 10: Letter J - Replicate the shape!", pattern: [0,0,1,1,1,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,0,1,1,0,0,0] },
    { levelIndex: 11, name: "Letter K", subtitle: "Level 11: Letter K - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,1,0,0,0,0,1,1,0,0,0,0,0,1,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0] },
    { levelIndex: 12, name: "Letter L", subtitle: "Level 12: Letter L - Replicate the shape!", pattern: [0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,1,1,1,0] },
    { levelIndex: 13, name: "Letter M", subtitle: "Level 13: Letter M - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,1,0,1,1,0,0,1,0,1,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0] },
    { levelIndex: 14, name: "Letter N", subtitle: "Level 14: Letter N - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,1,0,0,1,0,0,1,0,1,0,1,0,0,1,0,0,1,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0] },
    { levelIndex: 15, name: "Letter O", subtitle: "Level 15: Letter O - Replicate the shape!", pattern: [0,0,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,1,1,0,0] },
    { levelIndex: 16, name: "Letter P", subtitle: "Level 16: Letter P - Replicate the shape!", pattern: [0,1,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0] },
    { levelIndex: 17, name: "Letter Q", subtitle: "Level 17: Letter Q - Replicate the shape!", pattern: [0,0,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,1,0,1,0,0,1,0,0,1,0,0,0,0,1,1,1,0,1] },
    { levelIndex: 18, name: "Letter R", subtitle: "Level 18: Letter R - Replicate the shape!", pattern: [0,1,1,1,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,1,1,1,0,0,0,1,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0] },
    { levelIndex: 19, name: "Letter S", subtitle: "Level 19: Letter S - Replicate the shape!", pattern: [0,0,1,1,1,1,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,1,1,1,1,0,0] },
    { levelIndex: 20, name: "Letter T", subtitle: "Level 20: Letter T - Replicate the shape!", pattern: [0,1,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0] },
    { levelIndex: 21, name: "Letter U", subtitle: "Level 21: Letter U - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,1,1,0,0] },
    { levelIndex: 22, name: "Letter V", subtitle: "Level 22: Letter V - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,0,1,0,1,0,0,0,0,1,0,1,0,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0] },
    { levelIndex: 23, name: "Letter W", subtitle: "Level 23: Letter W - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,1,0,1,0,0,1,0,1,0,1,0,0,1,1,0,1,1,0,0,1,0,0,0,1,0] },
    { levelIndex: 24, name: "Letter X", subtitle: "Letter X - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0] },
    { levelIndex: 25, name: "Letter Y", subtitle: "Level 25: Letter Y - Replicate the shape!", pattern: [0,1,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0] },
    { levelIndex: 26, name: "Letter Z", subtitle: "Level 26: Letter Z - Replicate the shape!", pattern: [0,1,1,1,1,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,1,1,1,0] }
];

let activeLevelIndex = 0; 
let currentUserMatrix = new Array(49).fill(0);
let audioCtx = null;

// Synthetic Audio Engine
function playTapSound(isActiveState) {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        if (isActiveState) {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); 
            gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        } else {
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(293.66, audioCtx.currentTime); 
            gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
        }
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) { console.log(e); }
}

function playVictoryChime() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + (idx * 0.08));
        gain.gain.setValueAtTime(0.06, now + (idx * 0.08));
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (idx * 0.08) + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + (idx * 0.08));
        osc.stop(now + (idx * 0.08) + 0.3);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initializeLevel(activeLevelIndex);
});

// Fixed level comparison pass inside initialization parameters
function initializeLevel(levelKey) {
    const levelData = levelDatabase[levelKey];
    document.getElementById("levelSubtitle").innerText = levelData.subtitle;
    
    const targetGrid = document.getElementById("targetGrid");
    const puzzleGrid = document.getElementById("puzzleGrid");
    targetGrid.innerHTML = "";
    puzzleGrid.innerHTML = "";
    currentUserMatrix.fill(0);

    for (let i = 0; i < 49; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        if (levelData.pattern[i] === 1) cell.classList.add("active");
        targetGrid.appendChild(cell);
    }

    for (let i = 0; i < 49; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.addEventListener("click", () => handleCellToggle(i, cell));
        puzzleGrid.appendChild(cell);
    }
    updateMetricsEvaluation(false, levelKey);
}

function handleCellToggle(index, htmlCellElement) {
    currentUserMatrix[index] = currentUserMatrix[index] === 0 ? 1 : 0;
    playTapSound(currentUserMatrix[index] === 1);
    if (currentUserMatrix[index] === 1) {
        htmlCellElement.classList.add("active");
    } else {
        htmlCellElement.classList.remove("active");
    }
    updateMetricsEvaluation(true, activeLevelIndex);
}

// Fixed target tracking parameters to evaluate correct levels safely
function updateMetricsEvaluation(allowVictory, checkLevelIndex) {
    const targetPattern = levelDatabase[checkLevelIndex].pattern;
    let matchesCount = 0;
    for (let i = 0; i < 49; i++) {
        if (currentUserMatrix[i] === targetPattern[i]) matchesCount++;
    }
    const calculatedPercentage = Math.floor((matchesCount / 49) * 100);
    document.getElementById("accuracyLabel").innerText = `Accuracy: ${calculatedPercentage}%`;
    document.getElementById("progressBarFill").style.width = `${calculatedPercentage}%`;

    if (calculatedPercentage === 100 && allowVictory) {
        playVictoryChime();
        setTimeout(() => {
            document.getElementById("victoryOverlay").classList.add("show");
        }, 250);
    }
}

function resetCurrentBoard() {
    currentUserMatrix.fill(0);
    document.querySelectorAll("#puzzleGrid .cell").forEach(c => c.classList.remove("active"));
    playTapSound(false);
    updateMetricsEvaluation(false, activeLevelIndex);
}

function advanceLevel() {
    document.getElementById("victoryOverlay").classList.remove("show");
    if (activeLevelIndex < levelDatabase.length - 1) {
        activeLevelIndex++;
        initializeLevel(activeLevelIndex);
    } else {
        alert("Congratulations! You've cleared all stages from A to Z. Restarting loop!");
        activeLevelIndex = 0;
        initializeLevel(activeLevelIndex);
    }
}