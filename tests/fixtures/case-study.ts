// Test data for the Work page's "complete" case: obviously fake, and marked so the
// build guard rejects it anywhere but a fixture build. Not real TTI numbers.
export const FIXTURE_MARKER = "[Fixture]";

export const completeCaseStudy = {
  results: [
    { figure: "11", label: `${FIXTURE_MARKER} first test result` },
    { figure: "22", label: `${FIXTURE_MARKER} second test result` },
  ],
  quote: {
    text: `${FIXTURE_MARKER} A test quote, standing in for Jaerene's approved words.`,
    name: "Jaerene",
    role: `${FIXTURE_MARKER} test role`,
  },
} as const;
