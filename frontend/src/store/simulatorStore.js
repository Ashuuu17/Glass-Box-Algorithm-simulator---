import { reactive, watch, computed } from 'vue'
import { runSimulation } from '../services/api'

export const simulatorStore = reactive({
  grid: [],
  algorithm: 'bfs',

  startNode: { row: 0, col: 0 },
  endNode: { row: 9, col: 9 },

  steps: [],
  path: [],
  showPath: false,

  currentStepIndex: 0,

  isPlaying: false,
  speed: 500,
  timer: null,

  selecting: null,

  async run() {
    this.stop()
    this.showPath = false
    this.path = []

    const payload = {
      algorithm: this.algorithm,
      grid: this.grid,
      start: this.startNode,
      end: this.endNode
    }

    const result = await runSimulation(payload)

    this.steps = result.steps || []
    this.path = result.path || []

    this.play()
  },

  play() {
    if (this.isPlaying || this.steps.length === 0) return

    this.isPlaying = true

    this.timer = setInterval(() => {
      const step = this.steps[this.currentStepIndex]

      // 🔥 STOP THE VERY FIRST TIME END NODE IS REACHED
      if (
        step &&
        step.current &&
        step.current.row === this.endNode.row &&
        step.current.col === this.endNode.col
      ) {
        this.pause()
        this.showPath = true
        return
      }

      if (this.currentStepIndex < this.steps.length - 1) {
        this.currentStepIndex++
      } else {
        this.pause()
        this.showPath = true
      }
    }, this.speed)
  },

  pause() {
    clearInterval(this.timer)
    this.timer = null
    this.isPlaying = false
  },

  stop() {
    this.pause()
    this.currentStepIndex = 0
    this.showPath = false
  },

  get currentStep() {
    return this.steps[this.currentStepIndex]
  }
})

/* 🔄 LIVE SPEED UPDATE */
watch(
  () => simulatorStore.speed,
  () => {
    if (simulatorStore.isPlaying) {
      simulatorStore.pause()
      simulatorStore.play()
    }
  }
)

/* 🟧 VISITED NODES (DERIVED) */
export const visitedNodes = computed(() => {
  const visited = new Set()

  simulatorStore.steps
    .slice(0, simulatorStore.currentStepIndex + 1)
    .forEach(step => {
      if (step.current) {
        visited.add(`${step.current.row},${step.current.col}`)
      }
    })

  return visited
})
