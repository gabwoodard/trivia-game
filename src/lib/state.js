// src/lib/state.js
const gameState = {
  stats: { correct: 0, total: 0 },
  // how long a whole quiz can run
  settings: { quizSeconds: 30 },   // tweak to your liking
  // runtime timer values
  timer: { endsAt: null, timeoutId: null, active: false },
};

export default gameState;
