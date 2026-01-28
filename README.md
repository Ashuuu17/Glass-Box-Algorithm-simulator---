# 🔍 Glass Box Algorithm Simulator

An interactive, web-based **Glass Box simulator** that visualizes and explains the **internal working of pathfinding algorithms** step by step.

Unlike traditional black-box implementations, this project exposes **every decision**, **every visited node**, and **the final path**, enabling deep conceptual understanding of algorithms such as **BFS, DFS, Dijkstra, and A\***.

---

## 🎯 Problem Statement

In core Computer Science courses, algorithms like BFS, DFS, Dijkstra, and A* are usually taught and implemented as **black boxes**:

- Students see the final path, but not *how* it was found
- No visibility into visited nodes, queues, stacks, or decisions
- Difficult to compare algorithm behavior visually

---

## 💡 Solution

The **Glass Box Algorithm Simulator** provides:

- Step-by-step visualization of algorithm execution
- Real-time narration explaining *why* each step happens
- Clear distinction between:
  - Visited nodes
  - Current node
  - Final path
- Full user control over start/end positions and execution speed

This transforms algorithm learning from **output-focused** to **process-focused**.

---

## 🚀 Features

### 🔁 Supported Algorithms
- Breadth First Search (BFS)
- Depth First Search (DFS)
- Dijkstra’s Algorithm
- A* Search Algorithm

### 🎥 Visualization
- 🟧 Visited nodes highlighted in orange
- 🟨 Current node highlighted with glow
- 🟩 Final shortest path highlighted after completion
- 🟩 Start node always remains green
- 🟥 End node always remains red

### 🧠 Glass Box Explanation Panel
- Displays:
  - Current action (enqueue, dequeue, relax, etc.)
  - Reason for the action
  - Current node coordinates

### 🕹️ User Controls
- Run, Pause, Resume, Stop simulation
- Speed slider (slow ↔ fast)
- Click-to-select Start and End nodes
- Dynamic grid interaction

### 🎨 UI & UX
- Dark, modern, glassmorphism-inspired UI
- Smooth animations and transitions
- Centered, balanced layout for clarity

---

## 🛠️ Tech Stack

### Frontend
- **Vue 3** (Composition API)
- **Vite** (fast dev server & build)
- Vanilla CSS (custom styling, no frameworks)

### Backend
- **Node.js**
- **Express.js**
- REST API for algorithm simulation

---

## ⚙️ How to Run the Project

### 1️ Start Backend

cd backend
npm install
npm start

### 2 Start Frontend

cd frontend
npm install
npm run dev

