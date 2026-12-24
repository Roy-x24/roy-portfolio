import { findBestMove } from "./checkersEngine";

// En un worker para que el nivel difícil (hasta unos 2 s) no congele la página
self.onmessage = ({ data }) => {
  self.postMessage(findBestMove(data.board, "white", data.level, "mandatory"));
};
