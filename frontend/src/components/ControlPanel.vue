<script setup>
import { simulatorStore } from '../store/simulatorStore'
</script>

<template>
  <div class="panel">
    <select v-model="simulatorStore.algorithm">
      <option value="bfs">BFS</option>
      <option value="dfs">DFS</option>
      <option value="dijkstra">Dijkstra</option>
      <option value="astar">A*</option>
    </select>

    <button @click="simulatorStore.run">▶ Run</button>

    <button v-if="!simulatorStore.isPlaying" @click="simulatorStore.play">
      ▶ Resume
    </button>
    <button v-else @click="simulatorStore.pause">
      ⏸ Pause
    </button>

    <button @click="simulatorStore.stop">⏹ Stop</button>

    <button @click="simulatorStore.selecting = 'start'">
      Pick Start
    </button>
    <button @click="simulatorStore.selecting = 'end'">
      Pick End
    </button>

    <div class="slider">
      <span>Speed</span>
      <input
        type="range"
        min="100"
        max="1000"
        step="100"
        v-model="simulatorStore.speed"
      />
    </div>
  </div>
</template>

<style scoped>
.panel {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px;
  background: #1e1e2f;
  border-radius: 10px;
}

select,
button {
  padding: 6px 10px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

button {
  background: #4f46e5;
  color: white;
}

button:hover {
  background: #4338ca;
}

.slider {
  display: flex;
  align-items: center;
  gap: 6px;
  color: white;
}
</style>
