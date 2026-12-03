export type Difficulty = "easy" | "medium" | "hard" | "expert";

export type InterviewQuestion = {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
  difficulty: Difficulty;
};
