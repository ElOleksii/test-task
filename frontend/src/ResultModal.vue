<script setup>
import { defineProps, defineEmits } from "vue";
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  combination: {
    type: String,
    default: "Waiting...",
  },
  winAmount: {
    type: Number,
    default: 0,
  },
});

defineEmits(["close"]);
</script>

<template>
  <Transition name="fade">
    <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
      <div class="modal-content">
        <h2 :class="winAmount > 0 ? 'win-text' : 'lose-text'">
          {{ winAmount > 0 ? "You won!" : "You lost" }}
        </h2>

        <div class="result-details">
          <p class="combo-label">Combo:</p>
          <p class="combo-name">{{ combination }}:</p>
          <p class="amount-value" :class="{ 'is-win': winAmount > 0 }">
            {{ winAmount > 0 ? `+${winAmount}` : 0 }}
          </p>
        </div>

        <button class="close-button" @click="$emit('close')">Close</button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 35px;
  border-radius: 16px;
  text-align: center;
  min-width: 280px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
}

.combo-label {
  color: #888;
  margin-bottom: 5px;
  font-size: 14px;
}
.combo-name {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 15px;
}

.amount-value {
  font-size: 36px;
  font-weight: 900;
  margin-bottom: 25px;
  color: #999;
}
.amount-value.is-win {
  color: #27ae60;
}

.win-text {
  color: #27ae60;
  text-transform: uppercase;
}
.lose-text {
  color: #e74c3c;
  text-transform: uppercase;
}

.close-button {
  background: #333;
  color: white;
  border: none;
  padding: 12px 40px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  width: 100%;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
