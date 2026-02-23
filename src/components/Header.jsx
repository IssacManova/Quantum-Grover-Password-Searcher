import React from 'react'
import { motion } from 'framer-motion'
import './Header.css'

export default function Header({ runCount }) {
  return (
    <motion.header className="header"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="header-inner">
        <div className="header-left">
          <div className="header-icon">
            <div className="icon-ring ring1" />
            <div className="icon-ring ring2" />
            <div className="icon-core">G</div>
          </div>
          <div className="header-title-block">
            <div className="header-title">ISSAC'S GROVER<span className="title-accent">.EXE</span></div>
            <div className="header-sub">QUANTUM SEARCH ALGORITHM // AMPLITUDE AMPLIFICATION</div>
          </div>
        </div>

        <div className="header-right">
          <div className="header-stat">
            <span className="stat-label">SPEEDUP</span>
            <span className="stat-val green">O(√N)</span>
          </div>
          <div className="header-stat">
            <span className="stat-label">vs CLASSICAL</span>
            <span className="stat-val amber">O(N)</span>
          </div>
          <div className="header-stat">
            <span className="stat-label">RUNS</span>
            <span className="stat-val">{runCount}</span>
          </div>
          <div className="status-pill">
            <span className="status-dot" />
            ONLINE
          </div>
        </div>
      </div>
    </motion.header>
  )
}
