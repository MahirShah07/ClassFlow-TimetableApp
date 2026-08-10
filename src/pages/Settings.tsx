import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  toggleTheme, 
  toggleAutoRefresh, 
  toggleNotifications, 
  toggleTimeFormat,
  setSelectedBatch,
} from '../store/slices/settingsSlice';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { motion } from 'framer-motion';
import { Switch } from 'antd';
import { 
  BgColorsOutlined, 
  SyncOutlined, 
  BellOutlined, 
  ClockCircleOutlined,
  SwapOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { BATCH_CONFIG, parseBatchId } from '../data/timetables';
import type { BatchId } from '../data/timetables';
import './Settings.css';

export default function Settings() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const settings = useSelector((state: RootState) => state.settings);

  // Read batch from URL params for reliable display (not from persisted state)
  const { batch, section } = useParams<{ batch: string; section: string }>();
  const batchId = parseBatchId(batch, section);
  const currentBatch = batchId ? BATCH_CONFIG[batchId] : null;

  const handleChangeBatch = () => {
    // Clear saved batch so the BatchSelector shows
    dispatch(setSelectedBatch(null as unknown as BatchId));
    navigate('/');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="page-container"
    >
      <header className="page-header" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, margin: '0 0 4px 0' }}>Settings</h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', margin: 0 }}>
          Customize your experience
        </p>
      </header>

      {/* Current Batch */}
      <div className="settings-section glass" style={{ marginBottom: '16px' }}>
        <h3 className="settings-title">My Section</h3>

        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon"><TeamOutlined /></div>
            <div>
              <div style={{ fontWeight: 600 }}>
                {currentBatch ? currentBatch.label : 'Not selected'}
              </div>
              {currentBatch && (
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Semester III · Adani University
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleChangeBatch}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(22,119,255,0.1)',
              color: 'var(--primary-color)',
              border: 'none',
              borderRadius: '10px',
              padding: '8px 14px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            <SwapOutlined />
            Change
          </button>
        </div>
      </div>

      <div className="settings-section glass">
        <h3 className="settings-title">Preferences</h3>
        
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon"><BgColorsOutlined /></div>
            <span>Dark Mode</span>
          </div>
          <Switch checked={settings.theme === 'dark'} onChange={() => dispatch(toggleTheme())} />
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon"><SyncOutlined /></div>
            <span>Auto Refresh</span>
          </div>
          <Switch checked={settings.autoRefresh} onChange={() => dispatch(toggleAutoRefresh())} />
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon"><BellOutlined /></div>
            <span>Notifications</span>
          </div>
          <Switch checked={settings.notificationsEnabled} onChange={() => dispatch(toggleNotifications())} />
        </div>
        
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon"><ClockCircleOutlined /></div>
            <span>24-Hour Format</span>
          </div>
          <Switch checked={settings.timeFormat24h} onChange={() => dispatch(toggleTimeFormat())} />
        </div>
      </div>
    </motion.div>
  );
}

