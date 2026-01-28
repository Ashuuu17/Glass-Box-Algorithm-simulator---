<script setup>
import { simulatorStore } from '../store/simulatorStore'
import Cell from './Cell.vue'
import { onMounted } from 'vue'

const ROWS = 10
const COLS = 10

onMounted(() => {
  simulatorStore.grid = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => ({
      row: r,
      col: c,
      type: 'empty'
    }))
  )

  simulatorStore.grid[0][0].type = 'start'
  simulatorStore.grid[ROWS - 1][COLS - 1].type = 'end'
})
</script>

<template>
  <div class="grid-wrapper">
    <div class="grid">
      <Cell
        v-for="cell in simulatorStore.grid.flat()"
        :key="`${cell.row}-${cell.col}`"
        :cell="cell"
      />
    </div>
  </div>
</template>

<style scoped>
.grid-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 🔥 FORCE GRID VISIBILITY */
.grid {
  display: grid;
  grid-template-columns: repeat(10, 32px);
  grid-template-rows: repeat(10, 32px);
  gap: 6px;

  padding: 16px;
  background: #0f172a; /* dark slate */
  border-radius: 12px;
  border: 2px solid #334155;
}
</style>
