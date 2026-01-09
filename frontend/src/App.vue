<script setup>
import { onMounted, ref } from "vue";
import axios from "axios";
import combinations from "./combinations";
import ResultModal from "./ResultModal.vue";
import DiceCube from "./DiceCube.vue";

const dice = ref([1, 1, 1, 1, 1]);
const bet = ref(null);
const combination = ref("");
const balance = ref(100);
const isRolling = ref(false);
const winAmount = ref(0);
const showModal = ref(false);

onMounted(async () => {
  const { data } = await axios.post("http://localhost:3000/init");
  balance.value = data.balance;
});
const roll = async () => {
  if (isRolling.value) return;

  isRolling.value = true;

  try {
    const { data } = await axios.post("http://localhost:3000/roll", {
      value: bet.value,
    });

    const {
      dice: diceCombo,
      combination: serverCombo,
      winAmount: serverWin,
      newBalance,
    } = data;

    dice.value = diceCombo;
    balance.value = newBalance;
    combination.value = serverCombo;
    winAmount.value = serverWin;

    setTimeout(() => {
      showModal.value = true;
      isRolling.value = false;
    }, 600);
  } catch (error) {
    console.error(error);
    isRolling.value = false;
  }
};
</script>

<template>
  <div class="main-wrapper">
    <div class="game-container">
      <div class="dice-section block">
        <h3>Dice</h3>
        <div class="cubes-wrapper">
          <DiceCube v-for="(n, i) in dice" :key="i" :n="n" />
        </div>
      </div>

      <div class="bottom-grid">
        <div class="prices-section block">
          <h3>Prices</h3>
          <ul class="prices-list">
            <li
              class="price-row"
              v-for="combo in combinations"
              :key="combo.name"
            >
              <span class="combo-name">{{ combo.name }}</span>
              <span class="multiplier">{{ combo.value }}</span>
            </li>
          </ul>
        </div>

        <div class="controls-column">
          <div class="bet-section block">
            <h3>Bet</h3>
            <div class="bet-controls">
              <input
                v-model.number="bet"
                type="number"
                class="bet-input"
                :min="1"
                :max="balance"
                @keydown.enter="roll"
                :disabled="isRolling"
                placeholder="Enter value"
              />
              <button @click="roll" :disabled="isRolling" class="roll-button">
                ROLL
              </button>
            </div>
          </div>

          <div class="balance-section block">
            <h3>Your balance</h3>
            <p class="balance-value">{{ balance }}</p>
          </div>
        </div>
      </div>
    </div>
    <ResultModal
      :show="showModal"
      :combination="combination"
      :win-amount="winAmount"
      @close="showModal = false"
    />
  </div>
</template>

<style scoped>
.main-wrapper {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  font-family: Arial, sans-serif;
  padding: 20px;
}

.game-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 600px;
}

.block {
  background: white;
  padding: 25px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  border-radius: 8px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

h3 {
  margin: 0 0 20px 0;
  font-weight: bold;
  font-size: 24px;
}

.cubes-wrapper {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 20px;
  align-items: stretch;
}

.controls-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.prices-list {
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-size: 18px;
}

.multiplier {
  font-weight: bold;
  font-size: 20px;
}

.bet-controls {
  display: flex;
  gap: 10px;
}

.bet-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 18px;
}

.roll-button {
  background: #27ae60;
  border: none;
  color: white;
  padding: 12px 25px;
  font-size: 18px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.roll-button:hover {
  background: #219150;
}

.balance-value {
  margin: 0;
  font-size: 28px;
  font-weight: bold;
}

.roll-button:disabled {
  background: #95a5a6;
  cursor: not-allowed;
  opacity: 0.7;
  transform: none;
}
</style>
