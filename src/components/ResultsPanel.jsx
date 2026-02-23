import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../App.css'
import './ResultsPanel.css'

export default function ResultsPanel({ result, targetState, shots, nQubits }) {
  const N = Math.pow(2, nQubits)
  const targetIdx = parseInt(targetState, 2)
  const optIter = Math.round(Math.PI / 4 * Math.sqrt(N))
  const classicalAvg = N / 2

  const sortedCounts = result
    ? Object.entries(result.counts).sort((a, b) => b[1] - a[1])
    : null

  return (
    <div className="card results-card">
      <div className="card-title">
        <span>// MEASUREMENT RESULTS</span>
        <div className="card-title-dot" />
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div key="idle" className="results-idle"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="idle-icon">?</div>
            <div className="idle-text font-mono">AWAITING EXECUTION</div>
          </motion.div>
        ) : (
          <motion.div key="results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Target found banner */}
            <motion.div className="found-banner"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="found-icon">✓</div>
              <div>
                <div className="found-state">|{targetState}⟩ FOUND</div>
                <div className="found-prob font-mono">
                  {(result.finalProbs[targetIdx] * 100).toFixed(2)}% probability
                </div>
              </div>
            </motion.div>

            {/* Count bars */}
            <div className="count-list">
              {sortedCounts.slice(0, Math.min(N, 8)).map(([state, count], i) => {
                const isTarget = state === targetState
                const pct = count / shots * 100
                return (
                  <motion.div key={state} className={`count-row ${isTarget ? 'target-row' : ''}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className={`count-state font-mono ${isTarget ? 'amber-text' : 'dim-text'}`}>
                      |{state}⟩
                    </span>
                    <div className="count-bar-wrap">
                      <motion.div className={`count-bar ${isTarget ? 'bar-amber' : 'bar-dim'}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, delay: 0.2 + i * 0.05 }}
                      />
                    </div>
                    <span className="count-num font-mono">{count}</span>
                    <span className="count-pct font-mono">{pct.toFixed(1)}%</span>
                  </motion.div>
                )
              })}
            </div>

            {/* Speedup stats */}
            <div className="speedup-box">
              <div className="speedup-row">
                <span className="font-mono dim-text">Quantum queries</span>
                <span className="font-mono green-text">{optIter}</span>
              </div>
              <div className="speedup-row">
                <span className="font-mono dim-text">Classical (avg)</span>
                <span className="font-mono red-text">{classicalAvg}</span>
              </div>
              <div className="speedup-divider" />
              <div className="speedup-row">
                <span className="font-mono dim-text">Speedup factor</span>
                <span className="font-mono amber-text">×{(classicalAvg / optIter).toFixed(1)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
