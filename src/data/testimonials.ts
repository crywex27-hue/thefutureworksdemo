export type Testimonial = {
  kind: "Candidate" | "Employer";
  quote: string;
  attribution: string;
  context: string;
};

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    kind: "Employer",
    quote:
      "Professional temporary staff were supplied at short notice, including next-day support when cover was needed again.",
    attribution: "Serco Integrated Services case study",
    context: "Employer partnership",
  },
] as const;
