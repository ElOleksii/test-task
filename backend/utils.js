const COMBINATIONS = require("./config");

function calculateRollResult(dice) {
  const counts = {};
  dice.forEach((x) => (counts[x] = (counts[x] | 0) + 1));

  const values = Object.values(counts);
  const uniqueValues = new Set(dice);

  if (values.includes(5)) return COMBINATIONS.BALUT;

  if (uniqueValues.size === 2 && values.includes(3) && values.includes(2))
    return COMBINATIONS.FULLHOUSE;

  const sorted = [...uniqueValues].sort((a, b) => a - b);
  const isStraight =
    sorted.join() === "1,2,3,4,5" || sorted.join() === "2,3,4,5,6";

  if (isStraight) return COMBINATIONS.STRAIGHT;

  if (values.includes(2)) return COMBINATIONS.PAIR;

  return COMBINATIONS.OTHER;
}

// const dice = new Array(5).fill(0).map(() => Math.floor(Math.random() * 6) + 1);
// console.log(dice);
// console.log(calculateRollResult(dice));

module.exports = calculateRollResult;
