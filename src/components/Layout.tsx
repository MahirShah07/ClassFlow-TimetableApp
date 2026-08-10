import { useMemo } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BottomNavigation } from './BottomNavigation';
import { setBatch } from '../store/slices/timetableSlice';
import { setSelectedBatch } from '../store/slices/settingsSlice';
import { parseBatchId, BATCH_CONFIG } from '../data/timetables';

export const Layout = () => {
  const dispatch = useDispatch();
  const { batch, section } = useParams<{ batch: string; section: string }>();

  // Derive batchId from URL params and load the right timetable
  const batchId = parseBatchId(batch, section);
  const basePath = batchId ? `/${BATCH_CONFIG[batchId].batch}/${BATCH_CONFIG[batchId].section}` : '/';

  // Dispatch synchronously so lectures are available before children render.
  // useMemo runs during render, before children mount.
  useMemo(() => {
    if (batchId) {
      dispatch(setBatch(batchId));
      dispatch(setSelectedBatch(batchId));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batchId]);

  return (
    <div className="app-container">
      <main className="main-content">
        <Outlet />
      </main>
      <BottomNavigation basePath={basePath} />
    </div>
  );
};


