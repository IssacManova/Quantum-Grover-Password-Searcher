import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../App.css'
import './PhaseLog.css'

const TYPE_COLORS = {
  system: 'var(--cyan)',
  info: 'var(--green)',
  warning: 'var(--amber)',
  success: 'var(--green)',
  error: 'var(--red)',
}

const TYPE_PREFIX = {
  system: '[SYS]',
  info: '[INF]',
  warning: '[ORC]',
  success: '[✓✓✓]',
  error: '[ERR]',
}

export default function PhaseLog({ logs, phase }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="card log-card">
      <div className="card-title">
        <span>// EXECUTION LOG</span>
        <span className="log-count font-mono">{logs.length} entries</span>
      </div>

      <div className="log-terminal">
        {logs.length === 0 && (
          <div className="log-empty font-mono">
            <span className="cursor-blink">█</span> ready_
          </div>
        )}

        <AnimatePresence>
          {logs.map((log, i) => (
            <motion.div key={i} className="log-entry"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="log-time">{log.time}</span>
              <span className="log-prefix" style={{ color: TYPE_COLORS[log.type] }}>
                {TYPE_PREFIX[log.type]}
              </span>
              <span className="log-msg" style={{ color: log.type === 'success' ? 'var(--green)' : log.type === 'warning' ? 'var(--amber)' : 'var(--text)' }}>
                {log.msg}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {phase !== 'idle' && phase !== 'done' && (
          <div className="log-entry log-cursor">
            <span className="log-time">—</span>
            <span className="log-prefix" style={{ color: 'var(--green)' }}>[RUN]</span>
            <span className="cursor-blink font-mono" style={{ color: 'var(--green)' }}>█</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
