import { useLiveTimetable } from '../hooks/useLiveTimetable';
import { HeroCard } from '../components/HeroCard';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { BATCH_CONFIG, parseBatchId } from '../data/timetables';
import dayjs from 'dayjs';

export default function Home() {
  const { 
    currentTime, 
    currentLecture, 
    nextLecture, 
    remainingMinutes,
    todayLectures
  } = useLiveTimetable();

  const { batch, section } = useParams<{ batch: string; section: string }>();
  const batchId = parseBatchId(batch, section);
  const batchInfo = batchId ? BATCH_CONFIG[batchId] : null;
  
  const timeFormat24h = useSelector((state: RootState) => state.settings.timeFormat24h);

  const formattedDate = currentTime.format('dddd, MMMM D');
  const formattedTime = currentTime.format(timeFormat24h ? 'HH:mm' : 'h:mm A');
  
  // Calculate today's progress
  let completedCount = 0;
  todayLectures.forEach(l => {
    const end = dayjs(l.endTime, 'HH:mm').year(currentTime.year()).month(currentTime.month()).date(currentTime.date());
    if (currentTime.isAfter(end)) {
      completedCount++;
    }
  });
  
  const totalClasses = todayLectures.length;
  const classesLeft = totalClasses - completedCount - (currentLecture ? 1 : 0);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page-container"
    >
      <header className="page-header" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, margin: '0 0 4px 0' }}>{formattedTime}</h1>
        <p style={{ fontSize: '16px', color: 'var(--text-secondary)', margin: '0 0 6px 0' }}>{formattedDate}</p>
        {batchInfo && (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: `${batchInfo.color}18`,
            color: batchInfo.color,
            border: `1px solid ${batchInfo.color}40`,
            borderRadius: '8px',
            padding: '3px 10px',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.3px',
          }}>
            📚 {batchInfo.label}
          </span>
        )}
      </header>


      <HeroCard 
        currentLecture={currentLecture}
        nextLecture={nextLecture}
        remainingMinutes={remainingMinutes}
      />

      {todayLectures.length > 0 && (
        <div className="stats-container" style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          <div className="stat-card glass" style={{ flex: 1, padding: '16px', borderRadius: '16px' }}>
            <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)', fontSize: '13px' }}>Completed</h4>
            <div style={{ fontSize: '24px', fontWeight: 700 }}>{completedCount} / {totalClasses}</div>
          </div>
          <div className="stat-card glass" style={{ flex: 1, padding: '16px', borderRadius: '16px' }}>
            <h4 style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)', fontSize: '13px' }}>Remaining</h4>
            <div style={{ fontSize: '24px', fontWeight: 700 }}>{classesLeft > 0 ? classesLeft : '0'}</div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
