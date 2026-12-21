import type { Question } from "@/types/quiz";

export const QUIZ_CATEGORY = "General Knowledge";

export const questions: Question[] = [
  {
    id: 1,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctIndex: 1,
    fact: "Mars looks red because its surface is rich in iron oxide — rust!",
  },
  {
    id: 2,
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctIndex: 3,
    fact: "The Pacific covers about a third of Earth's surface — more than all land combined.",
  },
  {
    id: 3,
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    correctIndex: 2,
    fact: "Africa, Antarctica, Asia, Australia, Europe, North America and South America.",
  },
  {
    id: 4,
    question: "Who painted the Mona Lisa?",
    options: ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Michelangelo"],
    correctIndex: 0,
    fact: "Leonardo worked on the Mona Lisa for over a decade; it now hangs in the Louvre.",
  },
  {
    id: 5,
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Quartz", "Diamond"],
    correctIndex: 3,
    fact: "Diamond is pure carbon arranged in an extremely strong crystal lattice.",
  },
];
