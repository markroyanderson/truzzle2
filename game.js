// Fisics Grid Puzzle Game — UX Upgrade (mobile-first)
// - Tap a piece thumbnail to select it
// - Selected piece appears large with big Rotate / Flip buttons
// - Drag the large piece onto the board (touch-friendly)
//
// Note: Hints are still present (unchanged), but UX focus is drag/drop & polish.

class FisicsGame {
  constructor() {
    this.currentLevel = 0;
    this.selectedPiece = null;
    this.grid = [];
    this.pieces = [];

    this.drag = {
      active: false,
      pieceIndex: null,   // index in this.pieces array
      ghostEl: null,
      pointerId: null,
      offsetX: 0,
      offsetY: 0,
      lastTargetCells: []
    };

    // Define piece shapes (polyomino patterns)
this.pieceShapes = [
            { name: 'L1', pattern: [[1,1,1],[1,0,0]], color: 0 },  // 4 cells
            { name: 'L2', pattern: [[1,1],[0,1],[0,1]], color: 1 },  // 4 cells
            { name: 'T', pattern: [[1,1,1],[0,1,0]], color: 2 },  // 4 cells
            { name: 'Z', pattern: [[1,1,0],[0,1,1]], color: 3 },  // 4 cells
            { name: 'S', pattern: [[0,1,1],[1,1,0]], color: 4 },  // 4 cells
            { name: 'I3', pattern: [[1,1,1]], color: 5 },  // 3 cells
            { name: 'I4', pattern: [[1,1,1,1]], color: 6 },  // 4 cells
            { name: 'O', pattern: [[1,1],[1,1]], color: 7 },  // 4 cells
            { name: 'P', pattern: [[1,1],[1,1],[1,0]], color: 8 },  // 5 cells
            { name: 'U', pattern: [[1,0,1],[1,1,1]], color: 9 }  // 5 cells
        ];

    // Levels
this.levels = [
            // Level 1 (5x5 = 25 cells: 4 locked + 21 available)
            {
                gridSize: { rows: 5, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 0, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [1, 2, 3, 4, 8]
            },
            // Level 2 (5x5 = 25 cells: 4 locked + 21 available)
            {
                gridSize: { rows: 5, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 7, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 8]
            },
            // Level 3 (5x5 = 25 cells: 4 locked + 21 available)
            {
                gridSize: { rows: 5, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 2, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 3, 4, 8]
            },
            // Level 4 (5x5 = 25 cells: 4 locked + 21 available)
            {
                gridSize: { rows: 5, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 3, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 4, 8]
            },
            // Level 5 (5x5 = 25 cells: 4 locked + 21 available)
            {
                gridSize: { rows: 5, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 4, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 8]
            },
            // Level 6 (6x5 = 30 cells: 5 locked + 25 available)
            {
                gridSize: { rows: 6, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 8, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 9]
            },
            // Level 7 (6x5 = 30 cells: 5 locked + 25 available)
            {
                gridSize: { rows: 6, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 9, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 8]
            },
            // Level 8 (6x5 = 30 cells: 4 locked + 26 available)
            {
                gridSize: { rows: 6, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 0, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [1, 2, 3, 4, 8, 9]
            },
            // Level 9 (6x5 = 30 cells: 4 locked + 26 available)
            {
                gridSize: { rows: 6, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 1, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 2, 3, 4, 8, 9]
            },
            // Level 10 (6x5 = 30 cells: 4 locked + 26 available)
            {
                gridSize: { rows: 6, cols: 5 },
                lockedPieces: [
                    { pieceIndex: 2, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 3, 4, 8, 9]
            },
            // Level 11 (6x6 = 36 cells: 8 locked + 28 available)
            {
                gridSize: { rows: 6, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 0, position: {row: 0, col: 0}, rotation: 0 },
                    { pieceIndex: 7, position: {row: 3, col: 3}, rotation: 0 }
                ],
                availablePieces: [1, 2, 3, 4, 5, 6, 8]
            },
            // Level 12 (6x6 = 36 cells: 8 locked + 28 available)
            {
                gridSize: { rows: 6, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 8, position: {row: 0, col: 0}, rotation: 0 },
                    { pieceIndex: 5, position: {row: 4, col: 2}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 6, 7]
            },
            // Level 13 (6x6 = 36 cells: 9 locked + 27 available)
            {
                gridSize: { rows: 6, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 9, position: {row: 0, col: 0}, rotation: 0 },
                    { pieceIndex: 6, position: {row: 4, col: 2}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 5, 7]
            },
            // Level 14 (6x6 = 36 cells: 8 locked + 28 available)
            {
                gridSize: { rows: 6, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 1, position: {row: 0, col: 0}, rotation: 0 },
                    { pieceIndex: 2, position: {row: 3, col: 3}, rotation: 0 }
                ],
                availablePieces: [0, 3, 4, 5, 6, 7, 8]
            },
            // Level 15 (6x6 = 36 cells: 8 locked + 28 available)
            {
                gridSize: { rows: 6, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 3, position: {row: 0, col: 0}, rotation: 0 },
                    { pieceIndex: 4, position: {row: 3, col: 3}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 5, 6, 7, 8]
            },
            // Level 16 (7x6 = 42 cells: 4 locked + 37 available = 41, leaves 1 empty)
            {
                gridSize: { rows: 7, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 0, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [1, 2, 3, 4, 5, 6, 7, 8, 9]
            },
            // Level 17 (7x6 = 42 cells: 4 locked + 37 available = 41, leaves 1 empty)
            {
                gridSize: { rows: 7, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 1, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 2, 3, 4, 5, 6, 7, 8, 9]
            },
            // Level 18 (7x6 = 42 cells: 3 locked + 38 available = 41, leaves 1 empty)
            {
                gridSize: { rows: 7, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 5, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 6, 7, 8, 9]
            },
            // Level 19 (7x6 = 42 cells: 5 locked + 36 available = 41, leaves 1 empty)
            {
                gridSize: { rows: 7, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 8, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 5, 6, 7, 9]
            },
            // Level 20 (7x6 = 42 cells: 5 locked + 36 available = 41, leaves 1 empty)
            {
                gridSize: { rows: 7, cols: 6 },
                lockedPieces: [
                    { pieceIndex: 9, position: {row: 0, col: 0}, rotation: 0 }
                ],
                availablePieces: [0, 1, 2, 3, 4, 5, 6, 7, 8]
            }
        ];

    this.totalLevels = this.levels.length;

    this.cacheEls();
    this.bindUI();
    this.loadLevel(0);

    // Responsive reflow for grid sizing
    window.addEventListener("resize", () => {
      this.renderGrid();
      this.renderPieces();
      this.renderSelectedPiece();
    });
  }

  cacheEls() {
    this.gridContainer = document.getElementById("grid-container");
    this.piecesList = document.getElementById("pieces-list");
    this.selectedNameEl = document.getElementById("selected-piece-name");this.rotateBtn = document.getElementById("rotate-selected");
    this.flipBtn = document.getElementById("flip-selected");

    this.currentLevelEl = document.getElementById("current-level");
    this.totalLevelsEl = document.getElementById("total-levels");

    this.resetBtn = document.getElementById("reset-btn");
    this.hintBtn = document.getElementById("hint-btn");
    this.prevLevelBtn = document.getElementById("prev-level");
    this.nextLevelBtn = document.getElementById("next-level");

    this.victoryModal = document.getElementById("victory-modal");
    this.continueBtn = document.getElementById("continue-btn");

    if (this.totalLevelsEl) this.totalLevelsEl.textContent = this.totalLevels;
  }

  bindUI() {
    this.resetBtn?.addEventListener("click", () => this.resetLevel());
    this.hintBtn?.addEventListener("click", () => this.showHint());

    this.prevLevelBtn?.addEventListener("click", () => this.changeLevel(-1));
    this.nextLevelBtn?.addEventListener("click", () => this.changeLevel(1));
    this.continueBtn?.addEventListener("click", () => {
      this.hideVictoryModal();
      this.changeLevel(1);
    });

    this.rotateBtn?.addEventListener("click", () => this.rotateSelected());
    this.flipBtn?.addEventListener("click", () => this.flipSelected());

    // Drag from piece thumbnails (dock-style)

    // Global pointer move/up for dragging
    window.addEventListener("pointermove", (e) => this.onPointerMove(e), { passive: false });
    window.addEventListener("pointerup", (e) => this.onPointerUp(e));
    window.addEventListener("pointercancel", (e) => this.onPointerUp(e));
  }

  // ---------- Level / state ----------
  loadLevel(levelIndex) {
    this.currentLevel = Math.max(0, Math.min(levelIndex, this.totalLevels - 1));
    const level = this.levels[this.currentLevel];

    this.currentLevelEl.textContent = this.currentLevel + 1;

    // Initialize grid
    this.grid = Array(level.gridSize.rows).fill(null).map(() =>
      Array(level.gridSize.cols).fill(null)
    );

    // Place locked pieces
    level.lockedPieces.forEach(lp => {
      this.placePieceOnGrid(lp.pieceIndex, lp.position, lp.rotation, true);
    });

    // Setup available pieces
    this.pieces = level.availablePieces.map(pieceIndex => ({
      index: pieceIndex,
      shape: this.pieceShapes[pieceIndex],
      rotation: 0,
      placed: false,
      flipped: false
    }));

    this.selectedPiece = null;
    this.renderGrid();
    this.renderPieces();
    this.renderSelectedPiece();
  }

  resetLevel() {
    this.hideVictoryModal();
    this.loadLevel(this.currentLevel);
  }

  changeLevel(delta) {
    const next = this.currentLevel + delta;
    if (next < 0 || next >= this.totalLevels) return;
    this.hideVictoryModal();
    this.loadLevel(next);
  }

  // ---------- Rendering ----------
  computeCellSize(cols) {
    // Mobile-first sizing: fit width with comfortable finger targets
    const vw = Math.min(window.innerWidth, 1100);
    const padding = vw < 980 ? 56 : 40; // account for panel padding
    const available = Math.max(260, vw - padding);
    const gap = 6;
    const size = Math.floor((available - (cols - 1) * gap) / cols);
    return Math.max(34, Math.min(56, size));
  }

  renderGrid() {
    const level = this.levels[this.currentLevel];

    const cellSize = this.computeCellSize(level.gridSize.cols);
    this.gridContainer.style.setProperty("--cell", `${cellSize}px`);
    this.gridContainer.style.setProperty("--cell-gap", "6px");

    this.gridContainer.innerHTML = "";
    this.gridContainer.style.gridTemplateColumns = `repeat(${level.gridSize.cols}, var(--cell))`;
    this.gridContainer.style.gridTemplateRows = `repeat(${level.gridSize.rows}, var(--cell))`;

    for (let row = 0; row < level.gridSize.rows; row++) {
      for (let col = 0; col < level.gridSize.cols; col++) {
        const cell = document.createElement("div");
        cell.className = "grid-cell";
        cell.dataset.row = row;
        cell.dataset.col = col;

        const cellData = this.grid[row][col];
        if (cellData) {
          cell.classList.add("filled");
          cell.classList.add(`color-${cellData.color}`);
          if (cellData.locked) cell.classList.add("locked");
        }

        cell.addEventListener("click", () => this.handleCellClick(row, col));
        this.gridContainer.appendChild(cell);
      }
    }
  }

  renderPieces() {
    this.piecesList.innerHTML = "";

    this.pieces.forEach((piece, idx) => {
      const thumb = document.createElement("div");
      thumb.className = "piece-thumb";
      if (piece.placed) thumb.classList.add("placed");
      if (this.selectedPiece === idx) thumb.classList.add("selected");
      if (this.selectedPiece !== null && this.selectedPiece !== idx && !piece.placed) thumb.classList.add("shrunk");

      const name = document.createElement("div");
      name.className = "thumb-name";
      name.textContent = piece.shape.name;

      const grid = this.createPiecePreview(piece, 18, 4);
      thumb.appendChild(name);
      thumb.appendChild(grid);

      thumb.addEventListener("click", () => {
        if (piece.placed) return;
        this.selectedPiece = idx;
        this.renderPieces();
        this.renderSelectedPiece();
      });

      // Pointerdown begins drag immediately (touch-first). Also selects the piece.
      thumb.addEventListener("pointerdown", (e) => {
        if (piece.placed) return;
        // left click or touch
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        this.selectedPiece = idx;
        this.renderPieces();
        this.renderSelectedPiece();
        this.startDragFromThumb(e, piece);
      }, { passive: false });

      this.piecesList.appendChild(thumb);
    });
  }

  renderSelectedPiece() {
    // Stage removed: selection happens in the dock itself.
    if (this.selectedPiece === null) {
      this.selectedNameEl.textContent = "Tap a piece below";
      this.rotateBtn.disabled = true;
      this.flipBtn.disabled = true;
      return;
    }
    const piece = this.pieces[this.selectedPiece];
    if (!piece || piece.placed) {
      this.selectedPiece = null;
      this.selectedNameEl.textContent = "Tap a piece below";
      this.rotateBtn.disabled = true;
      this.flipBtn.disabled = true;
      return;
    }
    this.selectedNameEl.textContent = piece.shape.name;
    this.rotateBtn.disabled = false;
    this.flipBtn.disabled = false;
  }



  createPiecePreview(piece, cellPx = 22, gapPx = 4, interactive = false) {
    const pattern = this.getTransformedPattern(piece.shape.pattern, piece.rotation, piece.flipped);

    const pieceGrid = document.createElement("div");
    pieceGrid.className = "piece-grid";
    pieceGrid.style.gridTemplateColumns = `repeat(${pattern[0].length}, ${cellPx}px)`;
    pieceGrid.style.gap = `${gapPx}px`;

    if (interactive) {
      pieceGrid.style.cursor = "grab";
      pieceGrid.setAttribute("aria-label", "Drag this piece onto the board");
    }

    pattern.forEach(row => {
      row.forEach(cell => {
        const cellDiv = document.createElement("div");
        cellDiv.className = "piece-cell";
        cellDiv.style.width = `${cellPx}px`;
        cellDiv.style.height = `${cellPx}px`;
        cellDiv.style.borderRadius = `${Math.max(6, Math.floor(cellPx * 0.33))}px`;

        if (cell === 1) {
          cellDiv.classList.add("filled");
          cellDiv.classList.add(`color-${piece.shape.color}`);
        }
        pieceGrid.appendChild(cellDiv);
      });
    });

    return pieceGrid;
  }

  // ---------- Selected controls ----------
  rotateSelected() {
    if (this.selectedPiece === null) return;
    const piece = this.pieces[this.selectedPiece];
    if (!piece || piece.placed) return;
    piece.rotation = (piece.rotation + 1) % 4;
    this.renderPieces();
    this.renderSelectedPiece();
  }

  flipSelected() {
    if (this.selectedPiece === null) return;
    const piece = this.pieces[this.selectedPiece];
    if (!piece || piece.placed) return;
    piece.flipped = !piece.flipped;
    this.renderPieces();
    this.renderSelectedPiece();
  }

  // ---------- Drag & drop ----------
  onSelectedPointerDown(e) {
    // (Legacy) dragging from stage preview. Kept for compatibility.
    if (this.selectedPiece === null) return;
    const piece = this.pieces[this.selectedPiece];
    if (!piece || piece.placed) return;
    e.preventDefault();
    this.startDragCommon(e, piece);
  }

  startDragFromThumb(e, piece) {
    this.startDragCommon(e, piece);
  }

  startDragCommon(e, piece) {
    this.drag.active = true;
    this.drag.pieceIndex = this.selectedPiece;
    this.drag.pointerId = e.pointerId;

    const ghost = this.makeGhost(piece);
    document.body.appendChild(ghost);
    this.drag.ghostEl = ghost;

    const rect = ghost.getBoundingClientRect();
    this.drag.offsetX = rect.width / 2;
    this.drag.offsetY = rect.height / 2;

    this.updateGhostPosition(e.clientX, e.clientY);
    this.updateDropTarget(e.clientX, e.clientY);
  }

  onPointerMove(e) {
    if (!this.drag.active) return;
    if (this.drag.pointerId !== null && e.pointerId !== this.drag.pointerId) return;

    e.preventDefault();
    this.updateGhostPosition(e.clientX, e.clientY);
    this.updateDropTarget(e.clientX, e.clientY);
  }

  onPointerUp(e) {
    if (!this.drag.active) return;
    if (this.drag.pointerId !== null && e.pointerId !== this.drag.pointerId) return;

    const dropCell = this.findGridCellUnderPointer(e.clientX, e.clientY);
    if (dropCell) {
      const row = Number(dropCell.dataset.row);
      const col = Number(dropCell.dataset.col);
      this.tryPlaceSelectedAt(row, col);
    }

    this.clearDropTarget();
    this.cleanupDrag();
  }

  makeGhost(piece) {
    const ghost = document.createElement("div");
    ghost.className = "drag-ghost";
    ghost.appendChild(this.createPiecePreview(piece, 26, 5));
    return ghost;
  }

  updateGhostPosition(x, y) {
    if (!this.drag.ghostEl) return;
    this.drag.ghostEl.style.transform = `translate(${x - this.drag.offsetX}px, ${y - this.drag.offsetY}px)`;
  }

  findGridCellUnderPointer(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const cell = el.closest?.(".grid-cell");
    return cell || null;
  }

  updateDropTarget(x, y) {
    const cell = this.findGridCellUnderPointer(x, y);

    // Clear previous preview
    this.clearDropTarget();

    if (!cell || this.selectedPiece === null) return;

    const row0 = Number(cell.dataset.row);
    const col0 = Number(cell.dataset.col);
    const piece = this.pieces[this.selectedPiece];
    if (!piece || piece.placed) return;

    const pattern = this.getTransformedPattern(piece.shape.pattern, piece.rotation, piece.flipped);

    // Determine validity + build list of cells the piece would actually fill (pattern==1)
    const previewCells = [];
    let valid = true;

    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < pattern[0].length; c++) {
        if (pattern[r][c] !== 1) continue;

        const gr = row0 + r;
        const gc = col0 + c;

        // bounds
        if (gr < 0 || gc < 0 || gr >= this.grid.length || gc >= this.grid[0].length) {
          valid = false;
          continue;
        }

        // collision
        if (this.grid[gr][gc] !== null) {
          valid = false;
        }

        // locate DOM cell
        const domCell = this.gridContainer.querySelector(`.grid-cell[data-row="${gr}"][data-col="${gc}"]`);
        if (domCell) previewCells.push(domCell);
      }
    }

    // If no filled cells found (shouldn't happen), don't preview
    if (previewCells.length === 0) return;

    // Apply preview classes
    const validityClass = valid ? "valid" : "invalid";
    previewCells.forEach(dc => {
      dc.classList.add("drop-preview", validityClass);
    });

    this.drag.lastTargetCells = previewCells;
  }
  clearDropTarget() {
    const cells = this.drag.lastTargetCells || [];
    cells.forEach(c => {
      c.classList.remove("drop-preview", "valid", "invalid");
    });
    this.drag.lastTargetCells = [];
  }

  cleanupDrag() {
    if (this.drag.ghostEl) {
      this.drag.ghostEl.remove();
    }
    this.drag.active = false;
    this.drag.pieceIndex = null;
    this.drag.pointerId = null;
    this.drag.ghostEl = null;
  }

  tryPlaceSelectedAt(row, col) {
    if (this.selectedPiece === null) return;
    const piece = this.pieces[this.selectedPiece];
    if (!piece || piece.placed) return;

    if (this.canPlacePiece(piece, { row, col })) {
      this.placePiece(piece, { row, col });
      piece.placed = true;
      this.selectedPiece = null;
      this.renderGrid();
      this.renderPieces();
      this.renderSelectedPiece();
      this.checkVictory();
    }
  }

  // ---------- Existing click-to-place / remove ----------
  handleCellClick(row, col) {
    if (this.selectedPiece === null) {
      this.removePieceAt(row, col);
      return;
    }

    const piece = this.pieces[this.selectedPiece];
    if (piece.placed) return;

    if (this.canPlacePiece(piece, { row, col })) {
      this.placePiece(piece, { row, col });
      piece.placed = true;
      this.selectedPiece = null;
      this.renderGrid();
      this.renderPieces();
      this.renderSelectedPiece();
      this.checkVictory();
    }
  }

  // ---------- Placement / removal ----------
  placePieceOnGrid(pieceIndex, position, rotation, locked=false) {
    const shape = this.pieceShapes[pieceIndex];
    const pattern = this.getTransformedPattern(shape.pattern, rotation, false);

    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < pattern[0].length; c++) {
        if (pattern[r][c] === 1) {
          const gridRow = position.row + r;
          const gridCol = position.col + c;
          this.grid[gridRow][gridCol] = {
            pieceIndex,
            color: shape.color,
            locked
          };
        }
      }
    }
  }

  placePiece(piece, position) {
    const pattern = this.getTransformedPattern(piece.shape.pattern, piece.rotation, piece.flipped);

    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < pattern[0].length; c++) {
        if (pattern[r][c] === 1) {
          const gridRow = position.row + r;
          const gridCol = position.col + c;
          this.grid[gridRow][gridCol] = {
            pieceRef: piece,
            pieceIndex: piece.index,
            color: piece.shape.color,
            locked: false
          };
        }
      }
    }
  }

  removePieceAt(row, col) {
    const cellData = this.grid[row][col];
    if (!cellData || cellData.locked) return;

    const pieceRef = cellData.pieceRef;
    if (!pieceRef) return;

    const level = this.levels[this.currentLevel];
    for (let r = 0; r < level.gridSize.rows; r++) {
      for (let c = 0; c < level.gridSize.cols; c++) {
        const cd = this.grid[r][c];
        if (cd && cd.pieceRef === pieceRef) {
          this.grid[r][c] = null;
        }
      }
    }

    pieceRef.placed = false;
    this.renderGrid();
    this.renderPieces();
    this.renderSelectedPiece();
  }

  // ---------- Pattern transforms ----------
  getTransformedPattern(pattern, rotation, flipped) {
    let result = pattern.map(row => [...row]);

    if (flipped) {
      result = result.map(row => row.reverse());
    }

    for (let r = 0; r < rotation; r++) {
      result = this.rotatePattern(result);
    }

    return result;
  }

  rotatePattern(pattern) {
    const rows = pattern.length;
    const cols = pattern[0].length;
    const rotated = Array(cols).fill(null).map(() => Array(rows).fill(0));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        rotated[c][rows - 1 - r] = pattern[r][c];
      }
    }

    return rotated;
  }

  // ---------- Validation ----------
  canPlacePiece(piece, position) {
    const pattern = this.getTransformedPattern(piece.shape.pattern, piece.rotation, piece.flipped);
    const level = this.levels[this.currentLevel];

    for (let r = 0; r < pattern.length; r++) {
      for (let c = 0; c < pattern[0].length; c++) {
        if (pattern[r][c] === 1) {
          const gridRow = position.row + r;
          const gridCol = position.col + c;

          if (gridRow >= level.gridSize.rows || gridCol >= level.gridSize.cols) return false;
          if (gridRow < 0 || gridCol < 0) return false;

          if (this.grid[gridRow][gridCol] !== null) return false;
        }
      }
    }
    return true;
  }

  checkVictory() {
    const level = this.levels[this.currentLevel];
    for (let r = 0; r < level.gridSize.rows; r++) {
      for (let c = 0; c < level.gridSize.cols; c++) {
        if (this.grid[r][c] === null) return;
      }
    }
    this.showVictoryModal();
  }

  showVictoryModal() {
    this.victoryModal.classList.remove("hidden");
  }

  hideVictoryModal() {
    this.victoryModal.classList.add("hidden");
  }

  // Hint kept as-is (we’ll improve later if you want)
  showHint() {
    const unplacedPiece = this.pieces.find(p => !p.placed);
    if (!unplacedPiece) {
      alert("All pieces placed! You're very close.");
      return;
    }

    const level = this.levels[this.currentLevel];
    for (let r = 0; r < level.gridSize.rows; r++) {
      for (let c = 0; c < level.gridSize.cols; c++) {
        if (this.canPlacePiece(unplacedPiece, {row: r, col: c})) {
          alert(`Try placing the ${unplacedPiece.shape.name} piece at row ${r + 1}, column ${c + 1}`);
          return;
        }
      }
    }

    alert("Try rotating or flipping the pieces!");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new FisicsGame();
});
