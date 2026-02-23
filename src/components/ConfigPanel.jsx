import React from 'react'
import { motion } from 'framer-motion'
import '../App.css'
import './ConfigPanel.css'

export default function ConfigPanel({ nQubits, setNQubits, targetState, setTargetState, shots, setShots, run, running }) {
  const N = Math.pow(2, nQubits)
  const optIter = Math.round(Math.PI / 4 * Math.sqrt(N))

  const handleNQubits = (n) => {
    setNQubits(n)
    setTargetState('0'.repeat(n))
  }

  const toggleBit = (i) => {
    if (running) return
    const arr = targetState.split('')
    arr[i] = arr[i] === '0' ? '1' : '0'
    setTargetState(arr.join(''))
  }

  return (
    <motion.div className="card config-card"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
    >
      <div className="card-title">
        <span>// PARAMETERS</span>
        <div className="card-title-dot" />
      </div>

      {/* Qubit count */}
      <div className="param-group">
        <div className="param-label">
          <span>QUBIT COUNT (n)</span>
          <span className="param-val">{nQubits}</span>
        </div>
        <div className="qubit-selector">
          {[2, 3, 4].map(n => (
            <button key={n}
              className={`qubit-btn ${nQubits === n ? 'active' : ''}`}
              onClick={() => handleNQubits(n)}
              disabled={running}
            >
              {n}Q
              <span className="qubit-btn-sub">{Math.pow(2, n)} states</span>
            </button>
          ))}
        </div>
      </div>

      {/* Target state */}
      <div className="param-group">
        <div className="param-label">
          <span>TARGET STATE |ψ⟩</span>
          <span className="param-val amber">|{targetState}⟩</span>
        </div>
        <div className="bit-grid">
          {targetState.split('').map((bit, i) => (
            <button key={i}
              className={`bit-toggle ${bit === '1' ? 'on' : 'off'}`}
              onClick={() => toggleBit(i)}
              disabled={running}
            >
              <span className="bit-label">q{i}</span>
              <span className="bit-val">{bit}</span>
            </button>
          ))}
        </div>
        <div className="target-decimal">
          decimal: {parseInt(targetState, 2)} of {N - 1}
        </div>
      </div>

      {/* Shots */}
      <div className="param-group">
        <div className="param-label">
          <span>MEASUREMENT SHOTS</span>
          <span className="param-val">{shots.toLocaleString()}</span>
        </div>
        <input type="range" min={256} max={4096} step={256}
          value={shots} onChange={e => setShots(Number(e.target.value))}
          className="g-slider" disabled={running} />
        <div className="shots-presets">
          {[512, 1024, 2048, 4096].map(s => (
            <button key={s}
              className={`shots-btn ${shots === s ? 'active' : ''}`}
              onClick={() => setShots(s)}
              disabled={running}
            >{s >= 1000 ? s / 1000 + 'k' : s}</button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="algo-stats">
        <div className="algo-stat">
          <span>Search space</span>
          <span className="green">N = {N}</span>
        </div>
        <div className="algo-stat">
          <span>Optimal iterations</span>
          <span className="amber">≈ {optIter}</span>
        </div>
        <div className="algo-stat">
          <span>Classical queries</span>
          <span className="red">O({N})</span>
        </div>
        <div className="algo-stat">
          <span>Quantum queries</span>
          <span className="green">O(√{N} ≈ {Math.round(Math.sqrt(N))})</span>
        </div>
      </div>

      <button className={`run-btn ${running ? 'running' : ''}`} onClick={run} disabled={running}>
        {running ? (
          <><span className="run-spinner" /> SEARCHING...</>
        ) : (
          <><span className="run-arrow">▶</span> EXECUTE GROVER'S SEARCH</>
        )}
        <div className="run-btn-scanline" />
      </button>
    </motion.div>
  )
}
