export type Lang = "ar" | "en";

/** A string shown to visitors, in both languages. A missing one is a type error. */
export type Text = Record<Lang, string>;

/** One line of a CV-style list. */
export type Entry = {
  period?: string;
  title: Text;
  place?: Text;
  note?: Text;
  points?: Text[];
};
