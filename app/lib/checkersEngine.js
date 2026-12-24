// Motor real de Damas AI (Roy-x24/checkers, packages/ai-service), compilado de TypeScript con bun build.
// ../../../../AppData/Local/Temp/claude/s/559746207362/scratchpad/repos/checkers/packages/ai-service/src/types/index.ts
var BOARD_SIZE = 8;
var BLACK = "b";
var BLACK_KING = "B";
var WHITE = "w";
var WHITE_KING = "W";
var EMPTY = " ";

// ../../../../AppData/Local/Temp/claude/s/559746207362/scratchpad/repos/checkers/packages/ai-service/src/engine/board.ts
function createInitialBoard() {
  const board = Array.from({ length: BOARD_SIZE }, () => Array.from({ length: BOARD_SIZE }, () => EMPTY));
  for (let row = 0;row < BOARD_SIZE; row++) {
    for (let col = 0;col < BOARD_SIZE; col++) {
      if ((row + col) % 2 === 1) {
        if (row < 3)
          board[row][col] = WHITE;
        else if (row > 4)
          board[row][col] = BLACK;
      }
    }
  }
  return board;
}
function cloneBoard(board) {
  return board.map((row) => [...row]);
}
function getPieceOwner(cell) {
  if (cell === BLACK || cell === BLACK_KING)
    return "black";
  if (cell === WHITE || cell === WHITE_KING)
    return "white";
  return null;
}
function isKing(cell) {
  return cell === BLACK_KING || cell === WHITE_KING;
}
function getOpponent(player) {
  return player === "black" ? "white" : "black";
}
function pieceBelongsTo(cell, player) {
  return getPieceOwner(cell) === player;
}
function applyMove(board, move) {
  const newBoard = cloneBoard(board);
  const piece = newBoard[move.from.row][move.from.col];
  newBoard[move.from.row][move.from.col] = EMPTY;
  if (piece === BLACK && move.to.row === 0) {
    newBoard[move.to.row][move.to.col] = BLACK_KING;
  } else if (piece === WHITE && move.to.row === BOARD_SIZE - 1) {
    newBoard[move.to.row][move.to.col] = WHITE_KING;
  } else {
    newBoard[move.to.row][move.to.col] = piece;
  }
  for (const cap of move.captures) {
    newBoard[cap.row][cap.col] = EMPTY;
  }
  return newBoard;
}
function countPieces(board, player) {
  let men = 0;
  let kings = 0;
  for (let r = 0;r < BOARD_SIZE; r++) {
    for (let c = 0;c < BOARD_SIZE; c++) {
      const owner = getPieceOwner(board[r][c]);
      if (owner === player) {
        if (isKing(board[r][c]))
          kings++;
        else
          men++;
      }
    }
  }
  return { men, kings };
}

// ../../../../AppData/Local/Temp/claude/s/559746207362/scratchpad/repos/checkers/packages/ai-service/src/engine/moves.ts
var DIRS_BLACK = [[-1, -1], [-1, 1]];
var DIRS_WHITE = [[1, -1], [1, 1]];
var DIRS_KING = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
function inBounds(r, c) {
  return r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE;
}
function getPieceColor(cell) {
  if (cell === BLACK || cell === BLACK_KING)
    return "black";
  if (cell === WHITE || cell === WHITE_KING)
    return "white";
  return null;
}
function getDirections(cell) {
  const king = isKing(cell);
  if (cell === BLACK || cell === BLACK_KING)
    return king ? DIRS_KING : DIRS_BLACK;
  if (cell === WHITE || cell === WHITE_KING)
    return king ? DIRS_KING : DIRS_WHITE;
  return [];
}
function applyCapture(board, r, c, dr, dc) {
  const nr = r + dr;
  const nc = c + dc;
  const jr = r + 2 * dr;
  const jc = c + 2 * dc;
  if (!inBounds(nr, nc) || !inBounds(jr, jc))
    return null;
  const cell = board[r][c];
  const mid = board[nr][nc];
  const jump = board[jr][jc];
  const color = getPieceColor(cell);
  if (mid === EMPTY || getPieceColor(mid) === color || jump !== EMPTY)
    return null;
  const newBoard = cloneBoard(board);
  newBoard[r][c] = EMPTY;
  newBoard[nr][nc] = EMPTY;
  const isMan = !isKing(cell);
  let landedPiece = cell;
  let crowned = false;
  if (isMan) {
    if (color === "white" && jr === BOARD_SIZE - 1) {
      landedPiece = WHITE_KING;
      crowned = true;
    } else if (color === "black" && jr === 0) {
      landedPiece = BLACK_KING;
      crowned = true;
    }
  }
  newBoard[jr][jc] = landedPiece;
  return { newBoard, toRow: jr, toCol: jc, crowned };
}
function generateCaptureMovesForPiece(board, r, c, accumulatedCaptures = []) {
  const cell = board[r][c];
  const dirs = getDirections(cell);
  const moves = [];
  for (const [dr, dc] of dirs) {
    const result = applyCapture(board, r, c, dr, dc);
    if (!result)
      continue;
    const { newBoard, toRow, toCol, crowned } = result;
    const capturePos = { row: r + dr, col: c + dc };
    const allCaptures = [...accumulatedCaptures, capturePos];
    const move = {
      from: { row: r, col: c },
      to: { row: toRow, col: toCol },
      captures: allCaptures
    };
    if (crowned) {
      moves.push(move);
    } else {
      const moreMoves = generateCaptureMovesForPiece(newBoard, toRow, toCol, allCaptures);
      if (moreMoves.length > 0) {
        for (const m of moreMoves) {
          moves.push({
            from: { row: r, col: c },
            to: m.to,
            captures: m.captures
          });
        }
      } else {
        moves.push(move);
      }
    }
  }
  return moves;
}
function generateSimpleMovesForPiece(board, r, c) {
  const cell = board[r][c];
  const dirs = getDirections(cell);
  const moves = [];
  for (const [dr, dc] of dirs) {
    const nr = r + dr;
    const nc = c + dc;
    if (inBounds(nr, nc) && board[nr][nc] === EMPTY) {
      moves.push({
        from: { row: r, col: c },
        to: { row: nr, col: nc },
        captures: []
      });
    }
  }
  return moves;
}
function generateMoves(board, player, captureMode = "mandatory") {
  const allCaptures = [];
  const allSimple = [];
  for (let r = 0;r < BOARD_SIZE; r++) {
    for (let c = 0;c < BOARD_SIZE; c++) {
      if (pieceBelongsTo(board[r][c], player)) {
        allCaptures.push(...generateCaptureMovesForPiece(board, r, c));
        allSimple.push(...generateSimpleMovesForPiece(board, r, c));
      }
    }
  }
  if (captureMode === "mandatory" && allCaptures.length > 0)
    return allCaptures;
  return [...allCaptures, ...allSimple];
}
function hasAvailableMoves(board, player, captureMode = "mandatory") {
  return generateMoves(board, player, captureMode).length > 0;
}
function isTerminal(board, player, captureMode = "mandatory") {
  const opponent = player === "black" ? "white" : "black";
  const playerPieces = countPlayerPieces(board, player);
  const opponentPieces = countPlayerPieces(board, opponent);
  return playerPieces === 0 || opponentPieces === 0 || !hasAvailableMoves(board, player, captureMode);
}
function countPlayerPieces(board, player) {
  let count = 0;
  for (let r = 0;r < BOARD_SIZE; r++) {
    for (let c = 0;c < BOARD_SIZE; c++) {
      if (pieceBelongsTo(board[r][c], player))
        count++;
    }
  }
  return count;
}

// ../../../../AppData/Local/Temp/claude/s/559746207362/scratchpad/repos/checkers/packages/ai-service/src/engine/heuristics.ts
function evaluate(board, player, captureMode = "mandatory") {
  const opponent = getOpponent(player);
  const own = countPieces(board, player);
  const opp = countPieces(board, opponent);
  let score = 0;
  score += own.men * 1;
  score += own.kings * 3;
  score -= opp.men * 1;
  score -= opp.kings * 3;
  score -= exposedCapturePenalty(board, player, captureMode);
  score += exposedCapturePenalty(board, opponent, captureMode);
  return score;
}
function exposedCapturePenalty(board, player, captureMode) {
  let penalty = 0;
  const opp = getOpponent(player);
  const oppMoves = generateMoves(board, opp, captureMode);
  for (const m of oppMoves) {
    if (m.captures.length > 0) {
      penalty += m.captures.length * 2;
    }
  }
  return penalty;
}

// ../../../../AppData/Local/Temp/claude/s/559746207362/scratchpad/repos/checkers/packages/ai-service/src/algorithms/astar.ts
var SEARCH_LIMITS = {
  easy: { maxDepth: 2, maxExpanded: 80 },
  medium: { maxDepth: 5, maxExpanded: 900 },
  hard: { maxDepth: 7, maxExpanded: 2200 }
};
function findBestMove(board, player, difficulty, captureMode) {
  const initialMoves = generateMoves(board, player, captureMode);
  if (initialMoves.length === 0)
    return null;
  const limits = SEARCH_LIMITS[difficulty];
  const scores = new Map;
  const open = initialMoves.map((move) => {
    const nextBoard = applyMove(board, move);
    const g = moveCost(move, player, getOpponent(player));
    const h = heuristicCost(nextBoard, player, move, captureMode);
    scores.set(moveSignature(move), { move, bestCost: h, visits: 1 });
    return {
      board: nextBoard,
      playerToMove: getOpponent(player),
      firstMove: move,
      depth: 1,
      g,
      h,
      f: g + h
    };
  });
  const closed = new Set;
  let expanded = 0;
  let bestNode = open[0];
  while (open.length > 0 && expanded < limits.maxExpanded) {
    open.sort(compareNodes);
    const current = open.shift();
    const key = stateKey(current.board, current.playerToMove, current.depth);
    if (closed.has(key))
      continue;
    closed.add(key);
    expanded += 1;
    if (isBetter(current, bestNode)) {
      bestNode = current;
    }
    recordScore(scores, current);
    if (current.depth >= limits.maxDepth || isTerminal(current.board, current.playerToMove, captureMode)) {
      continue;
    }
    const nextMoves = generateMoves(current.board, current.playerToMove, captureMode);
    for (const move of nextMoves) {
      const nextBoard = applyMove(current.board, move);
      const g = current.g + moveCost(move, current.playerToMove, player);
      const h = heuristicCost(nextBoard, player, current.firstMove, captureMode);
      open.push({
        board: nextBoard,
        playerToMove: getOpponent(current.playerToMove),
        firstMove: current.firstMove,
        depth: current.depth + 1,
        g,
        h,
        f: g + h
      });
    }
  }
  return selectBestFirstMove(scores) || bestNode.firstMove;
}
function compareNodes(a, b) {
  if (a.f !== b.f)
    return a.f - b.f;
  if (a.h !== b.h)
    return a.h - b.h;
  return moveSignature(a.firstMove).localeCompare(moveSignature(b.firstMove));
}
function isBetter(candidate, currentBest) {
  if (candidate.h !== currentBest.h)
    return candidate.h < currentBest.h;
  if (candidate.f !== currentBest.f)
    return candidate.f < currentBest.f;
  return moveSignature(candidate.firstMove) < moveSignature(currentBest.firstMove);
}
function heuristicCost(board, player, firstMove, captureMode) {
  const score = evaluate(board, player, captureMode);
  const opponent = getOpponent(player);
  const ownMoves = generateMoves(board, player, captureMode);
  const opponentMoves = generateMoves(board, opponent, captureMode);
  const ownCapturePotential = totalCaptures(ownMoves);
  const opponentCaptureThreat = totalCaptures(opponentMoves);
  const mobilityScore = ownMoves.length - opponentMoves.length;
  const centerScore = centerControl(board, player) - centerControl(board, opponent);
  const advancementScore = advancement(board, player) - advancement(board, opponent);
  const captureBonus = firstMove.captures.length * 7;
  const promotionBonus = promotes(firstMove, player) ? 6 : 0;
  const tacticalScore = score * 6 + mobilityScore * 0.35 + centerScore * 0.45 + advancementScore * 0.25 + ownCapturePotential * 2.5 - opponentCaptureThreat * 5.5 + captureBonus + promotionBonus;
  return -tacticalScore;
}
function moveCost(move, movingPlayer, botPlayer) {
  const captureImpact = move.captures.length * (movingPlayer === botPlayer ? -2.5 : 5);
  return 1 + captureImpact;
}
function promotes(move, player) {
  return player === "black" && move.to.row === 0 || player === "white" && move.to.row === 7;
}
function stateKey(board, player, depth) {
  return `${player}:${depth}:${board.map((row) => row.join("")).join("|")}`;
}
function moveSignature(move) {
  return `${move.from.row},${move.from.col}:${move.to.row},${move.to.col}:${move.captures.map((capture) => `${capture.row},${capture.col}`).join(";")}`;
}
function recordScore(scores, node) {
  const key = moveSignature(node.firstMove);
  const score = scores.get(key);
  if (!score)
    return;
  score.bestCost = Math.min(score.bestCost, node.h);
  score.visits += 1;
}
function selectBestFirstMove(scores) {
  let best = null;
  for (const score of scores.values()) {
    if (!best || score.bestCost < best.bestCost) {
      best = score;
    } else if (best && score.bestCost === best.bestCost && moveSignature(score.move) < moveSignature(best.move)) {
      best = score;
    }
  }
  return best?.move || null;
}
function totalCaptures(moves) {
  return moves.reduce((sum, move) => sum + move.captures.length, 0);
}
function centerControl(board, player) {
  let total = 0;
  for (let row = 0;row < board.length; row++) {
    for (let col = 0;col < board[row].length; col++) {
      if (!belongsTo(board[row][col], player))
        continue;
      const distance = Math.abs(3.5 - row) + Math.abs(3.5 - col);
      total += 7 - distance;
    }
  }
  return total;
}
function advancement(board, player) {
  let total = 0;
  for (let row = 0;row < board.length; row++) {
    for (let col = 0;col < board[row].length; col++) {
      const piece = board[row][col];
      if (!belongsTo(piece, player))
        continue;
      if (piece === "B" || piece === "W") {
        total += 8;
      } else {
        total += player === "black" ? 7 - row : row;
      }
    }
  }
  return total;
}
function belongsTo(piece, player) {
  if (player === "black")
    return piece === "b" || piece === "B";
  return piece === "w" || piece === "W";
}
export {
  isTerminal,
  isKing,
  getPieceOwner,
  generateMoves,
  findBestMove,
  createInitialBoard,
  applyMove
};
