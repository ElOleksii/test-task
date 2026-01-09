<script lang="ts" setup>
defineProps({
  n: Number,
});
const diceMap = {
  1: ["center"],
  2: ["top-left", "bottom-right"],
  3: ["top-left", "center", "bottom-right"],
  4: ["top-left", "top-right", "bottom-left", "bottom-right"],
  5: ["top-left", "top-right", "center", "bottom-left", "bottom-right"],
  6: [
    "top-left",
    "top-right",
    "center-left",
    "center-right",
    "bottom-left",
    "bottom-right",
  ],
};
</script>

<template>
  <div class="dice-grid cube">
    <div v-if="diceMap[n].includes('top-left')" class="pip top-left" />
    <div v-if="diceMap[n].includes('top-center')" class="pip top-center" />
    <div v-if="diceMap[n].includes('top-right')" class="pip top-right" />
    <div v-if="diceMap[n].includes('center-left')" class="pip center-left" />
    <div v-if="diceMap[n].includes('center')" class="pip center" />
    <div v-if="diceMap[n].includes('center-right')" class="pip center-right" />
    <div v-if="diceMap[n].includes('bottom-left')" class="pip bottom-left" />
    <div
      v-if="diceMap[n].includes('bottom-center')"
      class="pip bottom-center"
    />
    <div v-if="diceMap[n].includes('bottom-right')" class="pip bottom-right" />
  </div>
</template>

<style scoped>
.dice-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  width: 55px;
  height: 55px;
  padding: 5px;
  place-items: center;
}

.pip {
  width: 10px;
  height: 10px;
  background: #333;
  border-radius: 50%;
}

.top-left {
  grid-row: 1;
  grid-column: 1;
}
.top-center {
  grid-row: 1;
  grid-column: 2;
}
.top-right {
  grid-row: 1;
  grid-column: 3;
}
.center-left {
  grid-row: 2;
  grid-column: 1;
}
.center {
  grid-row: 2;
  grid-column: 2;
}
.center-right {
  grid-row: 2;
  grid-column: 3;
}
.bottom-left {
  grid-row: 3;
  grid-column: 1;
}
.bottom-center {
  grid-row: 3;
  grid-column: 2;
}
.bottom-right {
  grid-row: 3;
  grid-column: 3;
}

.cube {
  border: 2px solid #333;
  border-radius: 8px;
}
</style>
