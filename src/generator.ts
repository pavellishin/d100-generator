interface IWeight {
  value: string;
  weight: number;
}

interface DistributionResult {
  value: string;
  count: number;
  weight: number;
  percentage: number;
}

interface IDiceEntry {
  value: string;
  from: number; // integer
  to: number; // integer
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

export const generateD100 = (input: IWeight[]): ID100 => {
  const distributionResult = distributeElements(100, input);

  const d100 = distributionResult.reduce((diceEntries, distributionResult) => {
    const previousTo = (diceEntries.slice(-1).pop() || { to: 0 }).to;

    diceEntries.push({
      value: distributionResult.value,
      from: previousTo + 1,
      to: previousTo + distributionResult.count,
    });

    return diceEntries;
  }, [] as IDiceEntry[]);

  return d100;
};

/**
 * Distributes elements across weighted buckets ensuring each bucket gets at least one element
 * @param totalElements - Total number of elements to distribute
 * @param buckets - Array of buckets with weights
 * @returns Array of distribution results
 */
export function distributeElements(totalElements: number, buckets: IWeight[]): DistributionResult[] {
  if (buckets.length === 0) {
    throw new Error("At least one bucket is required");
  }

  if (totalElements < buckets.length) {
    throw new Error("Total elements must be at least equal to the number of buckets");
  }

  const totalWeight = buckets.reduce((sum, bucket) => sum + bucket.weight, 0);
  const results: DistributionResult[] = [];
  let remaining = totalElements;

  // Process all buckets except the last one
  for (let i = 0; i < buckets.length - 1; i++) {
    const bucket = buckets[i];
    const proportion = bucket.weight / totalWeight;
    let count = Math.max(1, Math.round(proportion * totalElements));

    // Don't let this bucket take so much that remaining buckets can't get 1 each
    const bucketsLeft = buckets.length - i;
    const maxAllowed = remaining - (bucketsLeft - 1);
    count = Math.min(count, maxAllowed);

    results.push({
      value: bucket.value,
      count,
      weight: bucket.weight,
      percentage: (bucket.weight / totalWeight) * 100,
    });

    remaining -= count;
  }

  // Give all remaining elements to the last bucket
  const lastBucket = buckets[buckets.length - 1];
  results.push({
    value: lastBucket.value,
    count: remaining,
    weight: lastBucket.weight,
    percentage: (lastBucket.weight / totalWeight) * 100,
  });

  return results;
}
