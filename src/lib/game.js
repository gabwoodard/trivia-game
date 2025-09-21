// src/lib/game.js
import chalk from "chalk";
import { select } from "@inquirer/prompts";
import { questions } from "./questions.js"; // <-- named import

// Main menu shown by bin/index.js
export async function mainMenu(gameState) {
  const action = await select({
    message: chalk.cyan("Trivia Main Menu"),
    choices: [
      { name: "Start Quiz", value: "start" },
      { name: "Show Score", value: "score" },
      { name: "Reset Score", value: "reset" },
      { name: "Quit", value: "quit" },
    ],
  });

  switch (action) {
    case "start":
      await startQuiz(gameState);
      break;
    case "score":
      showScore(gameState);
      break;
    case "reset":
      resetScore(gameState);
      console.log(chalk.yellow("Score has been reset."));
      break;
    case "quit":
      console.log("Goodbye!");
      process.exit(0);
  }

  // loop back to menu
  return mainMenu(gameState);
}

// ---- Quiz ----
async function startQuiz(gameState) {
  // total-time cap for the whole quiz (soft cap)
  const QUIZ_SECONDS = 30;
  let timeUp = false;
  const timerId = setTimeout(() => {
    timeUp = true;
  }, QUIZ_SECONDS * 1000);

  console.log(chalk.gray(`You have ${QUIZ_SECONDS}s for the quiz. Good luck!`));

  // ensure totals start from zero for this run
  gameState.total = 0;

  for (const q of questions) {
    if (timeUp) {
      console.log(chalk.red("\nTime's up!"));
      break;
    }

    const answer = await select({
      message: chalk.white(q.text),
      choices: q.choices.map((c) => ({ name: c, value: c })), // array iteration
    });

    gameState.total += 1;

    if (answer === q.answer) {
      gameState.score += 1;
      console.log(chalk.green("Correct!"));
    } else {
      console.log(chalk.red(`Incorrect.  Correct answer: ${q.answer}`));
    }
  }

  clearTimeout(timerId);

  console.log(
    chalk.bold(
      `\nScore: ${gameState.score}/${gameState.total} ${
        timeUp ? chalk.red("(ended by timer)") : ""
      }`
    )
  );
}

function showScore(gameState) {
  console.log(
    chalk.blue(
      `Score so far: ${gameState.score}/${gameState.total} (${percent(
        gameState.score,
        gameState.total
      )})`
    )
  );
}

function resetScore(gameState) {
  gameState.score = 0;
  gameState.total = 0;
}

function percent(score, total) {
  if (!total) return "0%";
  return `${Math.round((score / total) * 100)}%`;
}
