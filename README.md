<div align="center">
    
# ⚛️ Grover's Algorithm — Quantum Password Searcher

### Quantum-powered search with amplitude amplification and an interactive hacker-terminal UI

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Qiskit](https://img.shields.io/badge/Qiskit-Latest-6929C4?style=for-the-badge&logo=ibm&logoColor=white)](https://qiskit.org/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

---

![Grover's Algorithm UI](grover_screenshot.png)

---

## 📖 Overview

This project demonstrates **Grover's Search Algorithm** — one of the most famous quantum algorithms — using IBM's Qiskit framework, paired with a production-grade **hacker-terminal interactive React UI**.

Grover's algorithm provides a **quadratic speedup** over classical brute-force search. A hidden "password" is encoded as a target quantum state, and Grover's algorithm finds it in **O(√N)** queries instead of the classical **O(N)**.

The interactive frontend simulates the full algorithm in real-time, visualizing every phase: superposition, oracle phase-flip, amplitude amplification, and measurement collapse.

Checkout Live - https://groversearcher.netlify.app/

---

## ✨ Features

- 🔍 **Configurable qubit count** — 2, 3, or 4 qubits (4 / 8 / 16 state search spaces)
- 🎯 **Interactive target state selector** — click individual qubit bits to set the "password"
- 📊 **Live amplitude visualization** — watch the target state's amplitude rise above all others
- 🔬 **Animated quantum circuit** — H gates, Oracle block, Diffusion operator, and measurement light up step by step
- 📈 **Iteration progress bar** — tracks each Grover iteration in real time
- 🖥️ **Terminal execution log** — timestamped system, oracle, and result messages
- ⚡ **Quantum speedup stats** — live comparison of O(√N) vs O(N) with exact speedup factor
- 🌧️ **Matrix rain background** — accelerates during circuit execution
- 📱 **Fully responsive** — works on desktop, tablet, and mobile

---

## 🧠 Quantum Concepts

| Concept | Description |
|---------|-------------|
| **Grover's Algorithm** | Searches unsorted database of N items in O(√N) queries |
| **Oracle (U_f)** | Phase-flips the target state: \|x⟩ → -\|x⟩ if x is target |
| **Diffusion Operator** | Inversion about average: 2\|ψ⟩⟨ψ\| - I |
| **Amplitude Amplification** | Each iteration boosts target probability, suppresses others |
| **Optimal Iterations** | ≈ (π/4)√N — too many iterations reduces probability again |
| **Quadratic Speedup** | Classical: O(N) avg. Quantum: O(√N) — e.g. 16→4 queries |

---

## 🗂️ Project Structure

```
Quantum-Grover-Password-Searcher/
│
├── main.py                        # Python backend — Qiskit Grover circuit
├── requirements.txt               # Python dependencies
│
├── index.html                     # Vite HTML entry point
├── vite.config.js                 # Vite configuration
├── package.json                   # Node dependencies
│
└── src/
    ├── main.jsx                   # React app entry
    ├── App.jsx                    # Root component + Grover simulation logic
    ├── App.css                    # Layout & grid styles
    ├── index.css                  # Global CSS variables & base styles
    │
    └── components/
        ├── MatrixBackground.jsx   # Matrix rain canvas animation
        ├── Header.jsx             # Logo, orbital rings, speedup display
        ├── ConfigPanel.jsx        # Qubit selector, bit toggles, run button
        ├── CircuitVisualizer.jsx  # Animated SVG quantum circuit diagram
        ├── SearchAnimation.jsx    # Amplitude bar visualization
        ├── ResultsPanel.jsx       # Measurement counts & speedup stats
        └── PhaseLog.jsx           # Terminal-style execution log
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [Python](https://python.org/) 3.9+

---

### 🖥️ Frontend (React + Vite UI)

```bash
# Clone the repository
git clone https://github.com/IssacManova/Quantum-Grover-Password-Searcher.git
cd Quantum-Grover-Password-Searcher

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

```bash
# Build for production
npm run build
```

---

### 🐍 Backend (Python + Qiskit)

```bash
# Install Python dependencies
pip install qiskit qiskit-aer matplotlib

# Run the quantum circuit
python main.py
```

---

## 🎮 How to Use the UI

1. **Select qubit count** — 2Q (4 states), 3Q (8 states), or 4Q (16 states)
2. **Set the target state** — click the qubit bit buttons to toggle 0/1 (this is your "password")
3. **Choose measurement shots** — 512 to 4096
4. **Click "EXECUTE GROVER'S SEARCH"** — watch the 4-phase animation:
   - `SUPERPOSITION` → All states equally probable via Hadamard gates
   - `ORACLE` → Phase-flips the target state
   - `AMPLITUDE AMP.` → Diffusion operator boosts target
   - `MEASUREMENT` → Collapses to target with high probability
5. **Scroll down** to see amplitude bars, measurement results, and the speedup log

---

## 🔬 How It Works

```
|0⟩ ──[H]──────[  ORACLE  ]──[  DIFFUSION  ]──── M ──╗
|0⟩ ──[H]──────[  U_f|ψ⟩ ]──[ 2|ψ⟩⟨ψ|-I  ]──── M ──╬── classical register
|0⟩ ──[H]──────[          ]──[             ]──── M ──╣
|0⟩ ──[H]──────[          ]──[             ]──── M ──╝

Repeat ≈ (π/4)√N times
```

1. **Hadamard layer** — creates uniform superposition over all N states
2. **Oracle** — marks the target by flipping its phase
3. **Diffusion** — amplifies marked state, suppresses all others
4. **Repeat** ≈ √N times for maximum success probability
5. **Measure** — target state collapses with probability approaching 1

---

## ⚡ Quantum Speedup Example

| Qubits | States (N) | Classical Queries | Grover Queries | Speedup |
|--------|-----------|-------------------|----------------|---------|
| 2 | 4 | 2 (avg) | 1 | ×2 |
| 3 | 8 | 4 (avg) | 2 | ×2 |
| 4 | 16 | 8 (avg) | 3 | ×2.7 |
| 10 | 1,024 | 512 (avg) | 25 | ×20 |
| 20 | 1M | 500,000 (avg) | 785 | ×637 |

---

## 📦 Dependencies

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 18.2 | UI framework |
| `react-dom` | 18.2 | DOM rendering |
| `framer-motion` | 11.0 | Animations & transitions |
| `vite` | 5.0 | Build tool & dev server |

### Backend
| Package | Purpose |
|---------|---------|
| `qiskit` | Quantum circuit construction |
| `qiskit-aer` | Local quantum simulator |
| `matplotlib` | Result histogram visualization |

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--green` | `#00ff64` | Primary — active gates, wires |
| `--amber` | `#ffaa00` | Oracle — target state highlight |
| `--cyan` | `#00ffcc` | Diffusion operator, measurements |
| `--red` | `#ff3355` | Classical comparison, errors |
| `--bg` | `#020805` | Deep terminal background |
| `--font-display` | `Orbitron` | Headers & gate labels |
| `--font-mono` | `Share Tech Mono` | All data & terminal output |

---

## 🔮 Future Improvements

- [ ] Multi-target search (multiple marked states)
- [ ] Real IBM Quantum hardware integration via Qiskit Runtime
- [ ] Step-by-step iteration replay with pause/play
- [ ] Side-by-side classical vs quantum race animation
- [ ] Export circuit as QASM code
- [ ] 3D Bloch sphere visualization of qubit states
- [ ] Noise model simulation for realistic quantum errors

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ⚛️ by [IssacManova](https://github.com/IssacManova)

*"If you think you understand quantum mechanics, you don't understand quantum mechanics." — Richard Feynman*

</div>
