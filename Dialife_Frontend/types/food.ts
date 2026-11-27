export type FoodSuggestionTag = "Allowed" | "WithCaution" | "Forbidden";

export interface FoodSuggestion {
  id: string;
  title: string;
  tag: FoodSuggestionTag;
}
