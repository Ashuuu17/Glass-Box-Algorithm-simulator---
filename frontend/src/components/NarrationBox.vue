<script setup>
import { computed } from 'vue'
import { simulatorStore } from '../store/simulatorStore'

const step = computed(() => simulatorStore.currentStep)
</script>

<template>
  <div class="narration">
    <h3>Glass Box Explanation</h3>

    <div v-if="step">
      <p><strong>Action:</strong> {{ step.action || 'Processing' }}</p>
      <p><strong>Reason:</strong> {{ step.reason }}</p>

      <p v-if="step.current">
        <strong>Current Node:</strong>
        ({{ step.current.row }}, {{ step.current.col }})
      </p>
    </div>

    <p v-else>No steps yet.</p>
  </div>
</template>

<style scoped>
.narration {
  width: 320px;
  padding: 15px;
  background: linear-gradient(180deg, #1f2933, #111827);
  color: #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.6);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
