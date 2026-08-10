import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { BATCH_CONFIG, type BatchId } from '../data/timetables';
import './BatchSelector.css';

// Grouped cards config
const GROUPS = [
  {
    key: 'CSAMA',
    label: 'Semester III — CSAM-A',
    dotColor: '#1677ff',
    sections: ['CSAMA1', 'CSAMA2', 'CSAMA3'] as BatchId[],
    emoji: '🔵',
  },
  {
    key: 'CSAMB',
    label: 'Semester III — CSAM-B',
    dotColor: '#52c41a',
    sections: ['CSAMB1', 'CSAMB2', 'CSAMB3'] as BatchId[],
    emoji: '🟢',
  },
];

// Emoji icons per section
const SECTION_EMOJI: Record<BatchId, string> = {
  CSAMA1: '📘',
  CSAMA2: '📙',
  CSAMA3: '📗',
  CSAMB1: '🟦',
  CSAMB2: '🟨',
  CSAMB3: '🟥',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 22 } },
};

export default function BatchSelector() {
  const navigate = useNavigate();

  const handleSelect = (batchId: BatchId) => {
    const config = BATCH_CONFIG[batchId];
    navigate(`/${config.batch}/${config.section}`);
  };

  return (
    <div className="batch-selector-root">
      {/* Hero */}
      <motion.div
        className="bs-hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bs-logo">
          <img src="/icon-512x512.png" alt="ClassFlow" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }} />
        </div>
        <h1>ClassFlow</h1>
        <p>Adani University · Faculty of Sciences<br />Select your section to get started</p>
      </motion.div>

      {/* Groups */}
      <div className="bs-groups">
        {GROUPS.map((group, gi) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + gi * 0.1 }}
          >
            <div className="bs-group-label">
              <span className="bs-group-dot" style={{ background: group.dotColor }} />
              <h2>{group.label}</h2>
            </div>

            <motion.div
              className="bs-cards"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {group.sections.map((batchId) => {
                const config = BATCH_CONFIG[batchId];
                return (
                  <motion.button
                    key={batchId}
                    className="bs-card"
                    style={{ '--accent': config.color, '--accent-shadow': `${config.color}55` } as React.CSSProperties}
                    variants={cardVariants}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => handleSelect(batchId)}
                    aria-label={`Select ${config.label}`}
                  >
                    <div
                      className="bs-card-icon"
                      style={{ background: config.color }}
                    >
                      {config.section}
                    </div>
                    <div className="bs-card-name">Section {config.section}</div>
                    <div className="bs-card-sub">{SECTION_EMOJI[batchId]} Sem III</div>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        ))}

        {/* Hint */}
        <motion.div
          className="bs-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <span className="bs-hint-icon">📌</span>
          <span>
            Add this app to your home screen from your section's URL — it will always open to your timetable automatically.
          </span>
        </motion.div>
      </div>
    </div>
  );
}
