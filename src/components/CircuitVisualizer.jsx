import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../App.css'
import './CircuitVisualizer.css'

export default function CircuitVisualizer({ nQubits, targetState, phase, currentIter, result }) {
  const active = phase !== 'idle'
  const showOracle = ['oracle', 'diffusion', 'measure', 'done'].includes(phase)
  const showDiffusion = ['diffusion', 'measure', 'done'].includes(phase)
  const showMeasure = ['measure', 'done'].includes(phase)
  const optIter = Math.round(Math.PI / 4 * Math.sqrt(Math.pow(2, nQubits)))

  return (
    <motion.div className="card circuit-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <div className="card-title">
        <span>// QUANTUM CIRCUIT — {nQubits} QUBITS / TARGET: |{targetState}⟩</span>
        {active && <span className="iter-badge">ITER {currentIter}/{optIter}</span>}
      </div>

      <div className="circuit-wrap">
        {Array.from({ length: nQubits }, (_, q) => (
          <div key={q} className="circuit-row">
            <div className="qubit-init">
              <span className="q-label">q{q}</span>
              <span className="q-state">|0⟩</span>
            </div>

            {/* Wire */}
            <div className={`wire ${active ? 'active' : ''}`} />

            {/* H Gate */}
            <motion.div
              className={`gate gate-h ${active ? 'lit' : ''}`}
              animate={{ boxShadow: active ? '0 0 16px rgba(0,255,100,0.5)' : 'none' }}
            >H</motion.div>

            <div className={`wire ${active ? 'active' : ''}`} />

            {/* Oracle block */}
            <motion.div
              className={`gate-block oracle-block ${showOracle ? 'lit-amber' : ''}`}
              style={{ gridRow: q === 0 ? `1 / ${nQubits + 1}` : undefined }}
              animate={{ opacity: q === 0 ? 1 : 0, display: q === 0 ? 'flex' : 'none' }}
            >
              {q === 0 && (
                <div className={`block-inner ${showOracle ? 'show' : ''}`}>
                  <div className="block-label">ORACLE</div>
                  <div className="block-sub">U_f|{targetState}⟩</div>
                </div>
              )}
            </motion.div>

            <div className={`wire ${showOracle ? 'active' : ''}`} />

            {/* Diffusion block */}
            {q === 0 && (
              <motion.div
                className={`gate-block diff-block ${showDiffusion ? 'lit-cyan' : ''}`}
                animate={{ opacity: 1 }}
              >
                <div className={`block-inner ${showDiffusion ? 'show' : ''}`}>
                  <div className="block-label">DIFFUSION</div>
                  <div className="block-sub">2|ψ⟩⟨ψ|-I</div>
                </div>
              </motion.div>
            )}
            {q > 0 && <div className={`gate-block diff-placeholder ${showDiffusion ? 'lit-cyan' : ''}`} />}

            <div className={`wire ${showDiffusion ? 'active' : ''}`} />

            {/* Measure */}
            <motion.div
              className={`gate gate-m ${showMeasure ? 'lit-measure' : ''}`}
              animate={{ opacity: showMeasure ? 1 : 0.3 }}
            >M</motion.div>

            {/* Classical bit */}
            <div className={`classical-bit ${showMeasure ? 'active' : ''}`}>
              c{q}
            </div>
          </div>
        ))}
      </div>

      {/* Iteration progress */}
      <div className="iter-progress">
        <div className="iter-label">
          <span className="font-mono text-dim">GROVER ITERATIONS</span>
          <span className="font-mono green">{currentIter} / {optIter}</span>
        </div>
        <div className="iter-track">
          <motion.div
            className="iter-fill"
            initial={{ width: 0 }}
            animate={{ width: `${(currentIter / optIter) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
          {Array.from({ length: optIter }, (_, i) => (
            <div key={i} className={`iter-tick ${i < currentIter ? 'done' : ''}`}
              style={{ left: `${((i + 1) / optIter) * 100}%` }} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
