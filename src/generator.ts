interface IDiceEntry {
  value: string;
  from: number; // integer
  to: number; // integer
}

interface IWeight {
  value: string;
  weight: number;
}

type ID100 = Array<IDiceEntry>;

// https://math.stackexchange.com/questions/914823/shift-numbers-into-a-different-range
// Mapping [a,b] => [c,d]
// f(t) = c + ( (d-c) / (b-a) ) * (t-a)
// But I don't think this is going to work for discrete values.

/*
Another way to think about this is that I have N (100 for a D100 die) elements that I have to distribute
among M buckets of different sizes, proportionally to their sizes.
*/

const generateD100 = (input: IWeight[]): ID100 => {
  let sides = 100;

  const totalWeight = input.reduce((currentTotal, { weight }) => currentTotal + weight, 0);
  const percentages = input.map(({ value, weight }) => {
    return { value, weight: weight / totalWeight };
  });

  const scaledUnadjustedIntegerWeights = percentages.map(({ value, weight }) => {
    return { value, weight: Math.max(1, Math.round(weight * sides)) };
  });

  const totalUnadjusted = scaledUnadjustedIntegerWeights.reduce((total, { weight }) => total + weight, 0);

  if (totalUnadjusted < 100) {
    // We need to distribute some extra points.
  } else if (totalUnadjusted > 100) {
    // We have to take away some points.
  }

  const result = scaledUnadjustedIntegerWeights.reduce((diceEntries, { value, weight }): IDiceEntry[] => {
    const previousTo = (diceEntries.slice(-1).pop() || { to: 0 }).to;

    diceEntries.push({
      value,
      from: previousTo + 1,
      to: previousTo + weight,
    });
    return diceEntries;
  }, [] as IDiceEntry[]);

  console.log({ input, percentages, scaledUnadjustedIntegerWeights, totalUnadjusted, result });

  return result;
};

generateD100([
  { value: "Rainy", weight: 20 },
  { value: "Snowing", weight: 15 },
  { value: "Overcast", weight: 30 },
  { value: "Sunny", weight: 30 },
  { value: "Eclipse", weight: 1 },
]);
