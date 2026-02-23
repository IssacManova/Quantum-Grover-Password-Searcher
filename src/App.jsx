import React, { useState, useCallback } from 'react'
import MatrixBackground from './components/MatrixBackground'
import Header from './components/Header'
import ConfigPanel from './components/ConfigPanel'
import CircuitVisualizer from './components/CircuitVisualizer'
import SearchAnimation from './components/SearchAnimation'
import ResultsPanel from './components/ResultsPanel'
import PhaseLog from './components/PhaseLog'
import './App.css'

// Simulate Grover's algorithm for n qubits
function simulateGrover(nQubits, targetState, shots = 1024) {
  const N = Math.pow(2, nQubits)
  const targetIdx = parseInt(targetState, 2)
  const optimalIterations = Math.round(Math.PI / 4 * Math.sqrt(N))

  // Initial uniform amplitude
  let amplitudes = new Array(N).fill(1 / Math.sqrt(N))

  const iterationSnapshots = []

  for (let iter = 0; iter < optimalIterations; iter++) {
    // Oracle: flip amplitude of target
    amplitudes[targetIdx] *= -1

    // Diffusion: invert about average
    const avg = amplitudes.reduce((s, a) => s + a, 0) / N
    amplitudes = amplitudes.map(a => 2 * avg - a)

    // Snapshot probabilities
    const probs = amplitudes.map(a => a * a)
    iterationSnapshots.push([...probs])
  }

  // Sample final distribution
  const finalProbs = amplitudes.map(a => a * a)
  const counts = {}
  for (let i = 0; i < N; i++) {
    counts[i.toString(2).padStart(nQubits, '0')] = Math.round(finalProbs[i] * shots)
  }

  return { counts, finalProbs, iterationSnapshots, optimalIterations, N }
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)) }

const PHASES = [
  { id: 'superposition', label: 'SUPERPOSITION', desc: 'Applying Hadamard gates — all states equally probable' },
  { id: 'oracle', label: 'ORACLE QUERY', desc: 'Phase-flipping the target state |' },
  { id: 'diffusion', label: 'AMPLITUDE AMP.', desc: 'Inversion about average — boosting target amplitude' },
  { id: 'measure', label: 'MEASUREMENT', desc: 'Collapsing quantum state — target found' },
]

export default function App() {
  const [nQubits, setNQubits] = useState(2)
  const [targetState, setTargetState] = useState('11')
  const [shots, setShots] = useState(1024)
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState('idle')
  const [result, setResult] = useState(null)
  const [currentIter, setCurrentIter] = useState(0)
  const [logs, setLogs] = useState([])
  const [runCount, setRunCount] = useState(0)

  const addLog = (msg, type = 'info') => {
    setLogs(prev => [...prev.slice(-20), { msg, type, time: new Date().toLocaleTimeString('en', { hour12: false }) }])
  }

  const runGrover = useCallback(async () => {
    if (running) return
    setRunning(true)
    setResult(null)
    setCurrentIter(0)
    setLogs([])

    const N = Math.pow(2, nQubits)
    const optIter = Math.round(Math.PI / 4 * Math.sqrt(N))

    addLog(`Initializing ${nQubits}-qubit register (${N} states)`, 'system')
    setPhase('superposition')
    await delay(700)
    addLog(`H⊗${nQubits} applied — uniform superposition |ψ⟩ = (1/√${N}) Σ|x⟩`, 'info')
    await delay(600)

    setPhase('oracle')
    addLog(`Oracle targeting |${targetState}⟩ — phase flip applied`, 'warning')
    await delay(700)

    for (let i = 1; i <= optIter; i++) {
      setCurrentIter(i)
      addLog(`Iteration ${i}/${optIter} — amplitude amplification`, 'info')
      await delay(400)
    }

    setPhase('diffusion')
    addLog(`Diffusion operator: inversion about mean`, 'info')
    await delay(600)

    setPhase('measure')
    addLog(`Measuring ${shots} shots...`, 'system')
    await delay(800)

    const data = simulateGrover(nQubits, targetState, shots)
    setResult(data)
    setRunCount(c => c + 1)

    const topState = Object.entries(data.counts).sort((a, b) => b[1] - a[1])[0]
    addLog(`TARGET FOUND: |${topState[0]}⟩ with probability ${(topState[1] / shots * 100).toFixed(1)}%`, 'success')
    addLog(`Classical brute-force would need up to ${data.N} queries. Grover used ${data.optimalIterations}.`, 'success')

    setPhase('done')
    setRunning(false)
  }, [nQubits, targetState, shots, running])

  return (
    <div className="app">
      <MatrixBackground running={running} />
      <Header runCount={runCount} />

      <main className="main">
        <div className="top-grid">
          <ConfigPanel
            nQubits={nQubits} setNQubits={setNQubits}
            targetState={targetState} setTargetState={setTargetState}
            shots={shots} setShots={setShots}
            run={runGrover} running={running}
          />
          <CircuitVisualizer nQubits={nQubits} targetState={targetState} phase={phase} currentIter={currentIter} result={result} />
        </div>

        <div className="bottom-grid">
          <SearchAnimation nQubits={nQubits} targetState={targetState} result={result} phase={phase} running={running} />
          <ResultsPanel result={result} targetState={targetState} shots={shots} nQubits={nQubits} />
          <PhaseLog logs={logs} phase={phase} />
        </div>
      </main>
    </div>
  )
}
