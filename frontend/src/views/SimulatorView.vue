<template>
  <div class="container">
    <h1>Glass Box Algorithm Simulator</h1>

    <ControlPanel />

    <div class="content">
      <GridBoard />
      <NarrationBox />
    </div>
  </div>
</template>

<script setup>
import GridBoard from '../components/GridBoard.vue'
import ControlPanel from '../components/ControlPanel.vue'
import NarrationBox from '../components/NarrationBox.vue'
</script>

<style scoped>
.container {
  padding: 20px;
}

.content {
  display: flex;
  gap: 20px;
}
</style>
