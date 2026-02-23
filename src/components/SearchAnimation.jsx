import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../App.css'
import './SearchAnimation.css'

export default function SearchAnimation({ nQubits, targetState, result, phase, running }) {
  const N = Math.pow(2, nQubits)
  const targetIdx = parseInt(targetState, 2)

  // Compute display amplitudes
  const getAmplitudes = () => {
    if (!result) {
      // Uniform
      return new Array(N).fill(1 / N)
    }
    return result.finalProbs
  }

  const probs = getAmplitudes()
  const maxProb = Math.max(...probs)

  return (
    <div className="card search-card">
      <div className="card-title">
        <span>// AMPLITUDE VISUALIZATION</span>
        <div className="card-title-dot" />
      </div>

      <div className="amplitude-chart">
        {probs.map((p, i) => {
          const isTarget = i === targetIdx
          const label = i.toString(2).padStart(nQubits, '0')
          const heightPct = maxProb > 0 ? (p / maxProb) * 100 : (100 / N)

          return (
            <div key={i} className={`amp-col ${isTarget ? 'target' : ''}`}>
              <div className="amp-pct">{result ? `${(p * 100).toFixed(1)}%` : ''}</div>
              <div className="amp-track">
                <motion.div
                  className={`amp-bar ${isTarget ? 'bar-target' : 'bar-normal'}`}
                  initial={{ height: '0%' }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
                />
                {isTarget && result && (
                  <div className="target-glow" />
                )}
              </div>
              <div className="amp-label">{label}</div>
              {isTarget && <div className="target-marker">▲</div>}
            </div>
          )
        })}
      </div>

      {/* Phase info */}
      <div className="phase-info">
        {phase === 'idle' && (
          <div className="phase-idle">
            <span className="font-mono text-dim">UNIFORM SUPERPOSITION — all states |{new Array(nQubits).fill('x').join('')}⟩ equal probability {(100/N).toFixed(1)}%</span>
          </div>
        )}
        {phase !== 'idle' && phase !== 'done' && (
          <div className="phase-running">
            <span className="blink-dot" />
            <span className="font-mono amber-text">AMPLIFYING |{targetState}⟩ — watch target bar rise...</span>
          </div>
        )}
        {phase === 'done' && result && (
          <div className="phase-done">
            <span className="font-mono green-text">TARGET |{targetState}⟩ FOUND — probability {(result.finalProbs[targetIdx] * 100).toFixed(1)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}
