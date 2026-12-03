import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { filterQuestions } from "@/lib/question-filters";
import type { Difficulty, InterviewQuestion } from "@/types/question";

const questions = JSON.parse(
  readFileSync(new URL("../../public/questions.json", import.meta.url), "utf-8"),
) as InterviewQuestion[];

describe("expanded question deck", () => {
  it("includes programming languages, technology, and non-code subjects", () => {
    const categories = new Set(questions.map((question) => question.category));

    expect(categories).toContain("Programming languages");
    expect(categories).toContain("Databases & storage");
    expect(categories).toContain("Beyond tech");
    expect(categories.size).toBeGreaterThanOrEqual(8);
  });

  it("keeps category metadata, unique IDs, and all four difficulty levels", () => {
    const ids = questions.map((question) => question.id);
    const difficulties = new Set(questions.map((question) => question.difficulty));
    const validDifficulties: Difficulty[] = ["easy", "medium", "hard", "expert"];

    expect(new Set(ids).size).toBe(questions.length);
    expect(questions.every((question) => question.category.length > 0)).toBe(true);
    expect(difficulties).toEqual(new Set(validDifficulties));
  });

  it("combines category, topic, difficulty, search, and bookmark filters", () => {
    const matches = filterQuestions(questions, {
      category: "Programming languages",
      topic: "python",
      difficulty: "easy",
      search: "generator",
      bookmarksOnly: true,
      bookmarkedIds: ["q68"],
    });

    expect(matches.map((question) => question.id)).toEqual(["q68"]);
  });
});