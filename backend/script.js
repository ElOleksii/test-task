const COMBINATIONS = require("./config");
const calculateRollResult = require("./utils");

function simulateGame(iterations = 1000000) {
  let totalBets = 0;
  let totalWins = 0;
  const betSize = 30;

  for (let i = 0; i < iterations; i++) {
    const dice = new Array(5)
      .fill(0)
      .map(() => Math.floor(Math.random() * 6) + 1);
    const rollResult = calculateRollResult(dice);
    const winAmount = rollResult.multiplier * betSize;

    totalBets += betSize;
    totalWins += winAmount;
  }

  let rtp = (totalWins / totalBets) * 100;
  rtp = rtp.toFixed(2);
  console.log(`RTP is ${rtp}%`);
  return rtp;
}

simulateGame();
