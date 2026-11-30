// Quiz questions aur unke correct answers ka array
const quizQuestions = [
  {
    question: "What is the capital of India?",
    answer: "new delhi"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 15 + 25?",
    answer: "40"
  },
  {
    question: "Which language is used to add interactivity to web pages?",
    answer: "javascript"
  },
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  }
];

// Quiz run karne ka main function
function runQuiz() {
  let score = 0; // Score initialize kiya

  for (let i = 0; i < quizQuestions.length; i++) {
    // User se answer input lena
    const userAnswer = prompt(quizQuestions[i].question);

    // Input ko normalize karke check karna (case-insensitive aur extra spaces hata kar)
    if (
      userAnswer !== null &&
      userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()
    ) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Final score display karna
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Quiz start karne ke liye function call
runQuiz();