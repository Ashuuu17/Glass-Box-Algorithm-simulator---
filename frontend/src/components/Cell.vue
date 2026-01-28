<script setup>
import { simulatorStore, visitedNodes } from '../store/simulatorStore'

const props = defineProps({
  cell: Object
})

function isStart() {
  return (
    simulatorStore.startNode.row === props.cell.row &&
    simulatorStore.startNode.col === props.cell.col
  )
}

function isEnd() {
  return (
    simulatorStore.endNode.row === props.cell.row &&
    simulatorStore.endNode.col === props.cell.col
  )
}

function isActive() {
  const step = simulatorStore.currentStep
  if (!step || !step.current) return false

  return (
    step.current.row === props.cell.row &&
    step.current.col === props.cell.col
  )
}

function isVisited() {
  if (isStart()) return false // 🔥 NEVER override start
  return visitedNodes.value.has(`${props.cell.row},${props.cell.col}`)
}

function isPath() {
  if (!simulatorStore.showPath) return false
  if (isStart()) return false // 🔥 NEVER override start

  return simulatorStore.path.some(
    p => p.row === props.cell.row && p.col === props.cell.col
  )
}

function handleClick() {
  if (simulatorStore.selecting === 'start') {
    simulatorStore.grid.flat().forEach(c => {
      if (c.type === 'start') c.type = 'empty'
    })
    props.cell.type = 'start'
    simulatorStore.startNode = props.cell
    simulatorStore.selecting = null
  } 
  else if (simulatorStore.selecting === 'end') {
    simulatorStore.grid.flat().forEach(c => {
      if (c.type === 'end') c.type = 'empty'
    })
    props.cell.type = 'end'
    simulatorStore.endNode = props.cell
    simulatorStore.selecting = null
  }
}
</script>

<template>
  <div
    class="cell"
    @click="handleClick"
    :class="[
      cell.type,
      {
        start: isStart(),
        end: isEnd(),
        active: isActive() && !isStart(),
        visited: isVisited(),
        path: isPath()
      }
    ]"
  ></div>
</template>

<style scoped>
.cell {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #1e293b;
  border: 1px solid #475569;
  transition: all 0.25s ease;
  cursor: pointer;
}

/* 🔥 START NODE — ALWAYS GREEN */
.cell.start {
  background: #22c55e !important;
  box-shadow: 0 0 14px rgba(34, 197, 94, 0.9);
  z-index: 3;
}

/* END NODE */
.cell.end {
  background: #ef4444;
  box-shadow: 0 0 14px rgba(239, 68, 68, 0.9);
}

/* WALL */
.cell.wall {
  background: #020617;
}

/* VISITED */
.cell.visited {
  background: linear-gradient(135deg, #fb923c, #f97316);
  box-shadow: 0 0 8px rgba(249, 115, 22, 0.6);
}

/* CURRENT NODE */
.cell.active {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  transform: scale(1.15);
  box-shadow: 0 0 16px rgba(251, 191, 36, 0.9);
  z-index: 2;
}

/* FINAL PATH */
.cell.path {
  background: linear-gradient(135deg, #22c55e, #16a34a);
  box-shadow: 0 0 12px rgba(34, 197, 94, 0.9);
}
</style>
