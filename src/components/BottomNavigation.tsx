import { useNavigate, useLocation } from 'react-router-dom';
import { HomeOutlined, CalendarOutlined, ProfileOutlined, AppstoreOutlined, SettingOutlined } from '@ant-design/icons';
import './BottomNavigation.css';

const NAV_ITEMS = [
  { key: '',          label: 'Home',     icon: <HomeOutlined /> },
  { key: 'today',     label: 'Today',    icon: <CalendarOutlined /> },
  { key: 'week',      label: 'Week',     icon: <ProfileOutlined /> },
  { key: 'subjects',  label: 'Subjects', icon: <AppstoreOutlined /> },
  { key: 'settings',  label: 'Settings', icon: <SettingOutlined /> },
];

interface BottomNavigationProps {
  basePath?: string; // e.g. "/CSAMB/B2"
}

export const BottomNavigation = ({ basePath = '/' }: BottomNavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getPath = (key: string) => key ? `${basePath}/${key}` : basePath;

  const isActive = (key: string) => {
    const target = getPath(key).replace(/\/$/, '') || '/';
    const current = location.pathname.replace(/\/$/, '') || '/';
    if (key === '') return current === target;
    return current === target || current.startsWith(target + '/');
  };

  return (
    <div className="bottom-nav glass">
      {NAV_ITEMS.map((item) => (
        <div
          key={item.key}
          className={`nav-item ${isActive(item.key) ? 'active' : ''}`}
          onClick={() => navigate(getPath(item.key))}
        >
          <div className="nav-icon">{item.icon}</div>
          <div className="nav-label">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

