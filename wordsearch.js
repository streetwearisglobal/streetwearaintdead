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
