import { generateD100 } from "./generator";

// Order of weights shouldn't matter
const testCases = [
  [
    { value: "Rainy", weight: 20, from: 1, to: 21 },
    { value: "Snowing", weight: 15, from: 22, to: 37 },
    { value: "Overcast", weight: 30, from: 38, to: 68 },
    { value: "Sunny", weight: 30, from: 69, to: 99 },
    { value: "Eclipse", weight: 1, from: 100, to: 100 },
  ],
  [
    { value: "Eclipse", weight: 1, from: 1, to: 1 },
    { value: "Rainy", weight: 20, from: 2, to: 22 },
    { value: "Snowing", weight: 15, from: 23, to: 38 },
    { value: "Overcast", weight: 30, from: 39, to: 69 },
    { value: "Sunny", weight: 30, from: 70, to: 100 },
  ],
  [
    { value: "Good", weight: 1000, from: 1, to: 50 },
    { value: "Bad", weight: 1000, from: 51, to: 99 },
    { value: "Unexpected", weight: 1, from: 100, to: 100 },
  ],
  [
    { value: "Unexpected", weight: 1, from: 1, to: 1 },
    { value: "Good", weight: 1000, from: 2, to: 51 },
    { value: "Bad", weight: 1000, from: 52, to: 100 },
  ],
  [
    { value: "Good", weight: 1000, from: 1, to: 50 },
    { value: "Bad", weight: 999, from: 51, to: 99 },
    { value: "Unexpected", weight: 1, from: 100, to: 100 },
  ],
  [
    { value: "Unexpected", weight: 1, from: 1, to: 1 },
    { value: "Good", weight: 1000, from: 2, to: 51 },
    { value: "Bad", weight: 999, from: 52, to: 100 },
  ],
];

describe("generateD100", () => {
  describe("Generates correct tables", () => {
    for (const testCase of testCases) {
      const titleParts = Object.values(testCase).map(
        ({ value, weight, from, to }) => `${value}:${weight} => ${from}-${to}`
      );
      const title = titleParts.join(", ");

      it(`Generates a table for ${title}`, () => {
        const input = testCase.map(({ value, weight }) => {
          return { value, weight };
        });
        const expectedOutput = testCase.map(({ value, from, to }) => {
          return {
            value,
            from,
            to,
          };
        });

        expect(generateD100(input)).toEqual(expectedOutput);
      });
    }
  });
});
