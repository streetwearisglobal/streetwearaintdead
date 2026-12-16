const words = ["STREETWEAR", "HOODIE", "DENIM", "SKATE", "OLLIE", "DROP", "SNEAKER", "ZINE"];
let isDragging = false;
let hasDragged = false;
let dragCells = [];
let clickCells = [];
let foundWords = new Set();

const cells = document.querySelectorAll(".ws-cell");
const resetBtn = document.getElementById("ws-reset");
const statusEL = document.getElementById("ws-status");

function checkWord(cellList) {
    const forward = cellList.map(c => c.textContent.trim()).join("");
    const backward = forward.split ("").reverse().join("");
    const match = words.find(w => w === forward || w === backward);
    


if (match && !foundWords.has(match)) {
    foundWords.add(match);
    cellList.forEach(c => {
        c.classList.remove("selecting");
        c.classList.add("found");
        
    });
    
    const badge = document.getElementById("word-" + match);
    if (badge) badge.classList.add("found");
    const WORDS = ["STREETWEAR", "HOODIE", "DENIM", "SKATE", "OLLIE", "DROP", "SNEAKER", "ZINE"];
const SIZE = 10;
const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(""));
const foundWords = new Set();

// 1. Place words into the 10x10 grid
function placeWords() {
  const dirs = [[0, 1], [1, 0], [1, 1]]; // Horizontal, Vertical, Diagonal
  for (const word of WORDS) {
    let placed = false;
    for (let attempt = 0; attempt < 200 && !placed; attempt++) {
      const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
      const r0 = Math.floor(Math.random() * SIZE);
      const c0 = Math.floor(Math.random() * SIZE);
      const rEnd = r0 + dr * (word.length - 1);
      const cEnd = c0 + dc * (word.length - 1);

      if (rEnd >= 0 && rEnd < SIZE && cEnd >= 0 && cEnd < SIZE) {
        let fits = true;
        for (let i = 0; i < word.length; i++) {
          const cell = grid[r0 + dr * i][c0 + dc * i];
          if (cell !== "" && cell !== word[i]) { fits = false; break; }
        }
        if (fits) {
          for (let i = 0; i < word.length; i++) {
            grid[r0 + dr * i][c0 + dc * i] = word[i];
          }
          placed = true;
        }
      }
    }
  }
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === "") {
        grid[r][c] = letters[Math.floor(Math.random() * letters.length)];
      }
    }
  }
}

// 2. Render grid & word list
const gridEl = document.getElementById("ws-grid");
const listEl = document.getElementById("ws-word-list");

function render() {
  placeWords();
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const div = document.createElement("div");
      div.className = "ws-cell";
      div.textContent = grid[r][c];
      div.dataset.r = r;
      div.dataset.c = c;
      gridEl.appendChild(div);
    }
  }
  WORDS.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    li.id = "word-" + w;
    listEl.appendChild(li);
  });
}

// 3. Unified Mouse + Touch Drag Selection
let startCell = null;
let selectedCells = [];

function getLineCells(r1, c1, r2, c2) {
  const dr = Math.sign(r2 - r1);
  const dc = Math.sign(c2 - c1);
  if (dr === 0 && dc === 0) return [getCell(r1, c1)];
  if (dr !== 0 && dc !== 0 && Math.abs(r2 - r1) !== Math.abs(c2 - c1)) return [];
  const steps = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));
  const cells = [];
  for (let i = 0; i <= steps; i++) {
    cells.push(getCell(r1 + dr * i, c1 + dc * i));
  }
  return cells;
}

function getCell(r, c) {
  return gridEl.querySelector(`.ws-cell[data-r="${r}"][data-c="${c}"]`);
}

function clearSelecting() {
  document.querySelectorAll(".ws-cell.selecting").forEach(el => el.classList.remove("selecting"));
}

function handleStart(target) {
  if (!target || !target.classList.contains("ws-cell")) return;
  startCell = target;
  selectedCells = [target];
  target.classList.add("selecting");
}

function handleMove(target) {
  if (!startCell || !target || !target.classList.contains("ws-cell")) return;
  clearSelecting();
  selectedCells = getLineCells(
    Number(startCell.dataset.r), Number(startCell.dataset.c),
    Number(target.dataset.r), Number(target.dataset.c)
  );
  selectedCells.forEach(cell => cell.classList.add("selecting"));
}

function handleEnd() {
  if (!startCell) return;
  const word = selectedCells.map(c => c.textContent).join("");
  const reversed = word.split("").reverse().join("");
  const match = WORDS.find(w => !foundWords.has(w) && (w === word || w === reversed));

  if (match) {
    foundWords.add(match);
    selectedCells.forEach(c => c.classList.add("found"));
    document.getElementById("word-" + match).classList.add("done");
  }
  clearSelecting();
  startCell = null;
  selectedCells = [];
}

// Mouse Listeners
gridEl.addEventListener("mousedown", e => handleStart(e.target));
gridEl.addEventListener("mouseover", e => handleMove(e.target));
window.addEventListener("mouseup", handleEnd);

// Touch Listeners (Mobile)
gridEl.addEventListener("touchstart", e => {
  e.preventDefault();
  const t = e.touches[0];
  handleStart(document.elementFromPoint(t.clientX, t.clientY));
}, { passive: false });

gridEl.addEventListener("touchmove", e => {
  e.preventDefault();
  const t = e.touches[0];
  handleMove(document.elementFromPoint(t.clientX, t.clientY));
}, { passive: false });

window.addEventListener("touchend", handleEnd);

render();
    if (foundWords.size === words.length) {
        statusEL.textContent = "All words found!";
    }
    
    return true; 
}
    return false;
}

cells.forEach(cell =>{
    cell.addEventListener("mousedown", (e) => {
        e.preventDefault();
        isDragging = true;
        hasDragged = false;
        dragCells = [cell];
    
    
    });
    
    cell.addEventListener("mouseenter", () => {
        if (isDragging) {
            hasDragged = true;
            if (!dragCells.includes(cell)) {
                dragCells.push(cell);
            }
            
            dragCells.forEach(c => c.classList.add("selecting"));
        }
    });
    
    
});

document.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    
    if (hasDragged) {
        clickCells.forEach(c => c.classList.remove("selecting"));
        clickCells = [];
        
        checkWord(dragCells);
        dragCells.forEach(c => c.classList.remove("selecting")); 
    } else {
        // Clicked a single letter: toggles yellow highlight until a word is completed
        const cell = dragCells[0];
        if (clickCells.includes(cell)) {
            cell.classList.remove("selecting");
            clickCells = clickCells.filter(c => c !== cell);
        } else {
            cell.classList.add("selecting");
            clickCells.push(cell);
        }
        
        if (checkWord(clickCells)) {
            clickCells = [];
        }
        
        dragCells = [];
    }
    
    resetBtn.addEventListener("click", () => {
        foundWords.clear();
        clickCells = [];
        dragCells = [];
        statusEL.textContent = "";
        cells.forEach(c => c.classList.remove("found", "selecting"));
        document.querySelectorAll(".ws-word").forEach(w => w.classList.remove("found"));
    });
    
    const forward = selectedCells.map(c => c.textContent).join("");
    const backward = forward.split("").reverse().join("");
    const match = words.find(w => w === forward || w === backward);
    
    if (match && !foundWords.has(match)) {
        foundWords.add(match);
        selectedCells.forEach(c => c.classList.add("found"));
        const badge = document.getElementById("word-" + match);
        if (badge) badge.classList.add("found");
        
        if (foundWords.size === words.length) {
            statusEL.textContent = "All words found!";
        }
    }
    
    selectedCells.forEach(c => c.classList.remove("selecting"));
    selectedCells = [];
});

resetBtn.addEventListener("click", () => {
    foundWords.clear();
    clickCells = [];
    dragCells = [];
    statusEL.textContent = "";
    cells.forEach(c => c.classList.remove("found", "selecting"));
    document.querySelectorAll(".ws-word").forEach(w => w.classList.remove("found"));
});
const gridContainer = document.querySelector('.wordsearch-box'); // or your grid container ID/class

if (gridContainer) {
  // 1. Finger touches a letter (acts like mousedown)
  gridContainer.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    if (target) {
      e.preventDefault();
      target.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    }
  }, { passive: false });

  // 2. Finger drags across letters (acts like mousemove/mouseover)
  gridContainer.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    if (target) {
      e.preventDefault();
      target.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      target.dispatchEvent(new MouseEvent('mousemove', { bubbles: true }));
    }
  }, { passive: false });

  // 3. Finger lifts off screen (acts like mouseup)
  window.addEventListener('touchend', () => {
    window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
  });
}
