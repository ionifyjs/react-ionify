import './Home.css';
import Counter from '../components/Counter';
import { clsx } from 'clsx';
import { startCase } from 'lodash';
import { DialogDemo } from '@core/DialogDemo';
import { HelloClass } from '../components/HelloClass';
import Header from '../components/Header';
import { useAuthStore } from '../store/authStore';

export default function Home() {
  const username = useAuthStore((s) => s.username);
  const packageSmokeClass = clsx('package-smoke-card', {
    'package-smoke-card--ready': true,
  });
  return (
    <>
      <Header />
      <div className='app'>
        <h1>React Ionify</h1>
        {username ? (
          <p style={{ marginTop: 6, color: 'var(--text-muted)' }}>Signed in as {startCase(username)}</p>
        ) : null}
      <div className={packageSmokeClass} data-testid='clsx-smoke'>
        Class names composed with clsx
      </div>
      <div style={{ padding: '1rem', background: '#f0f0f0', borderRadius: '8px', marginBottom: '1rem' }}>
        <h3>Build-time constants</h3>
        <p><strong>Version:</strong> {__APP_VERSION__}</p>
        <p><strong>API (from define):</strong> {__API_URL__}</p>
      </div>
      <div style={{ padding: '1rem', background: '#e3f2fd', borderRadius: '8px', marginBottom: '1rem' }}>
        <h3>Browser environment</h3>
        <p><strong>Mode:</strong> {import.meta.env.MODE} (config: {__APP_MODE__})</p>
        <p><strong>Dev:</strong> {String(import.meta.env.DEV)}</p>
        <p><strong>API URL:</strong> {import.meta.env.IONIFY_API_URL}</p>
        <p><strong>App Name:</strong> {import.meta.env.IONIFY_APP_NAME}</p>
        <p><strong>Mock Enabled:</strong> {import.meta.env.IONIFY_ENABLE_MOCK}</p>
        <p><strong>Debug:</strong> {import.meta.env.IONIFY_DEBUG}</p>
      </div>
      <HelloClass />
      <Counter />
      <DialogDemo />
      </div>
    </>
  );
}
