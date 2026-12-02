
var quizQuestions = [
  { question: "Which language adds interactivity to web pages?",      answer: "javascript", hint: "It starts with 'J'." },
  { question: "What does HTML stand for? (first word only)",           answer: "hypertext",  hint: "Hyper... something." },
  { question: "Which keyword declares a constant variable in JS?",     answer: "const",      hint: "Short for 'constant'." },
  { question: "Which array method adds an item to the end of an array?", answer: "push",     hint: "The opposite of 'pop'." },
  { question: "Which loop is used when you know how many times to repeat? (one word)", answer: "for", hint: "Three letters." },
  { question: "What does CSS stand for? (first word only)",            answer: "cascading",  hint: "Think of a waterfall." }
];


function runQuiz() {

  let score = 0;
  const total = quizQuestions.length;


  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

  
    let userInput = prompt("Question " + (i + 1) + " of " + total + ":\n" + current.question);


    if (userInput === null) {
      alert("Quiz stopped.");
      break;
    }


    userInput = userInput.trim().toLowerCase();

    if (userInput === current.answer) {
      score++;
     
      alert("Correct! Your score: " + score);
    } else {
    
      alert("Wrong! The correct answer is: " + current.answer + "\nHint: " + current.hint);
    }
  }


  alert("Quiz finished!\nYour final score: " + score + " out of " + total + "\n" + getMessage(score, total));


  saveHighScore(score);


  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

function getMessage(score, total) {
  if (score === total)      return "Perfect score! Excellent work!";
  if (score >= total / 2)   return "Good job! Keep practicing.";
  return "Don't give up. Try again!";
}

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

    console.log("High score could not be saved on this page.");
  }
}


runQuiz();
