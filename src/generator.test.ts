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
  [
    { value: "Blizzard", weight: 5, from: 1, to: 5 },
    { value: "Hail", weight: 5, from: 6, to: 10 },
    { value: "Sleet", weight: 5, from: 11, to: 15 },
    { value: "Heavy Fog", weight: 4, from: 16, to: 19 },
    { value: "Snow", weight: 20, from: 20, to: 39 },
    { value: "Heavy clouds", weight: 20, from: 40, to: 59 },
    { value: "Light clouds", weight: 20, from: 60, to: 79 },
    { value: "Clear skies", weight: 20, from: 80, to: 99 },
    { value: "Strange Phenomena", weight: 1, from: 100, to: 100 },
  ],
  [
    { value: "A", weight: 50, from: 1, to: 33 },
    { value: "B", weight: 50, from: 34, to: 66 },
    { value: "C", weight: 50, from: 67, to: 100 },
  ],
  [
    { value: "A", weight: 5, from: 1, to: 5 },
    { value: "B", weight: 5, from: 6, to: 10 },
    { value: "C", weight: 5, from: 11, to: 15 },
    { value: "D", weight: 5, from: 16, to: 20 },
    { value: "E", weight: 20, from: 21, to: 40 },
    { value: "F", weight: 20, from: 41, to: 60 },
    { value: "G", weight: 20, from: 61, to: 80 },
    { value: "H", weight: 20, from: 81, to: 99 },
    { value: "I", weight: 1, from: 100, to: 100 },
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
