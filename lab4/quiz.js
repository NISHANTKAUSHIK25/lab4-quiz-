/* ==========================================================
   Lab 4 - JavaScript Quiz Game (runs in the browser console)
   How to run: open the browser console (F12 > Console),
   paste this whole file, press Enter. The quiz starts.
   ========================================================== */

// 1. Quiz questions array: each item is an object with a question, an answer and a hint
var quizQuestions = [
  { question: "Which language adds interactivity to web pages?",      answer: "javascript", hint: "It starts with 'J'." },
  { question: "What does HTML stand for? (first word only)",           answer: "hypertext",  hint: "Hyper... something." },
  { question: "Which keyword declares a constant variable in JS?",     answer: "const",      hint: "Short for 'constant'." },
  { question: "Which array method adds an item to the end of an array?", answer: "push",     hint: "The opposite of 'pop'." },
  { question: "Which loop is used when you know how many times to repeat? (one word)", answer: "for", hint: "Three letters." },
  { question: "What does CSS stand for? (first word only)",            answer: "cascading",  hint: "Think of a waterfall." }
];

// 2. Function that holds all quiz logic
function runQuiz() {
  // 3. Score starts at zero
  let score = 0;
  const total = quizQuestions.length;

  // 4. Loop through each question one by one
  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

    // 5. Ask the question and store the user's answer
    let userInput = prompt("Question " + (i + 1) + " of " + total + ":\n" + current.question);

    // If the user pressed Cancel, stop the quiz early
    if (userInput === null) {
      alert("Quiz stopped.");
      break;
    }

    // 6. Normalize input: remove extra spaces and ignore capital letters
    userInput = userInput.trim().toLowerCase();

    // 7. Check the answer with if / else
    if (userInput === current.answer) {
      score++;
      // 8. Immediate feedback (correct)
      alert("Correct! Your score: " + score);
    } else {
      // 8. Immediate feedback (wrong): show the correct answer and a hint
      alert("Wrong! The correct answer is: " + current.answer + "\nHint: " + current.hint);
    }
  }

  // 9. Show the final score
  alert("Quiz finished!\nYour final score: " + score + " out of " + total + "\n" + getMessage(score, total));

  // Improvement: save the best score in the browser (local storage)
  saveHighScore(score);

  // Improvement: restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// Score-based message (improvement)
function getMessage(score, total) {
  if (score === total)      return "Perfect score! Excellent work!";
  if (score >= total / 2)   return "Good job! Keep practicing.";
  return "Don't give up. Try again!";
}

// High score using local storage (improvement)
function saveHighScore(score) {
  try {
    const best = Number(localStorage.getItem("quizHighScore")) || 0;
    if (score > best) {
      localStorage.setItem("quizHighScore", score);
      console.log("New high score: " + score);
    } else {
      console.log("High score: " + best + " | Your score: " + score);
    }
  } catch (e) {
    // Local storage is blocked on some pages (e.g. about:blank). The quiz still works.
    console.log("High score could not be saved on this page.");
  }
}

// 10. Start the quiz
runQuiz();
