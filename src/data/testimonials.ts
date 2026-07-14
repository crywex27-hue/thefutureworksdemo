export type Testimonial = {
  kind: "Candidate" | "Employer";
  quote: string;
  attribution: string;
  context: string;
  status: "published-evidence" | "concept-placeholder";
};

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    kind: "Employer",
    quote:
      "The published Serco case study describes professional temporary staff supplied at short notice, including next-day support when cover was needed again.",
    attribution: "Serco Integrated Services case study",
    context: "Paraphrased from the public thefutureworks case study",
    status: "published-evidence",
  },
  {
    kind: "Candidate",
    quote:
      "The team listened to what I wanted from my next role and made each step of the process feel clear and personal.",
    attribution: "Candidate experience",
    context: "Concept testimonial — replace with an approved candidate quotation",
    status: "concept-placeholder",
  },
  {
    kind: "Employer",
    quote:
      "We could discuss the brief with a local team and keep the search focused on the people, experience and availability the role actually needed.",
    attribution: "Employer experience",
    context: "Concept testimonial — replace with an approved employer quotation",
    status: "concept-placeholder",
  },
] as const;
