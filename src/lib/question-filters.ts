import type { Difficulty, InterviewQuestion } from "@/types/question";

export type QuestionFilters = {
  category: string;
  topic: string;
  difficulty: Difficulty | "all";
  search: string;
  bookmarksOnly?: boolean;
  bookmarkedIds?: string[];
};

export function filterQuestions(questions: InterviewQuestion[], filters: QuestionFilters) {
  const search = filters.search.trim().toLowerCase();
  const bookmarkedIds = new Set(filters.bookmarkedIds ?? []);

  return questions.filter((question) => {
    const matchesCategory = filters.category === "all" || question.category === filters.category;
    const matchesTopic = filters.topic === "all" || question.tags.includes(filters.topic);
    const matchesDifficulty = filters.difficulty === "all" || question.difficulty === filters.difficulty;
    const matchesBookmark = !filters.bookmarksOnly || bookmarkedIds.has(question.id);
    const searchableText = [question.category, question.question, question.answer, ...question.tags]
      .join(" ")
      .toLowerCase();
    const matchesSearch = !search || searchableText.includes(search);

    return matchesCategory && matchesTopic && matchesDifficulty && matchesBookmark && matchesSearch;
  });
}