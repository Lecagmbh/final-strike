import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../stores/authStore';
import { useTranslation } from '../i18n';
import api from '../services/api';

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { username, password });
      setAuth(res.data.token, res.data.user);
      navigate('/worlds');
    } catch { setError(t('auth', 'registerFailed')); }
    finally { setLoading(false); }
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid} />
      <motion.div style={styles.card} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={styles.logo}>FINAL STRIKE</h1>
        <p style={styles.sub}>{t('auth', 'createProfile')}</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="text" placeholder={t('auth', 'username')} value={username} onChange={e => setUsername(e.target.value)} style={styles.input} required />
          <input type="password" placeholder={t('auth', 'password')} value={password} onChange={e => setPassword(e.target.value)} style={styles.input} required />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.btn} disabled={loading}>{loading ? '...' : t('auth', 'enlistNow')}</button>
        </form>
        <p style={styles.link}>{t('auth', 'hasAccount')} <Link to="/login" style={{color:'#22c55e'}}>{t('auth', 'loginHere')}</Link></p>
      </motion.div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0a0a0a, #0d1a0d, #0a0a1a)', position: 'relative' },
  grid: { position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)', backgroundSize: '50px 50px' },
  card: { width: '100%', maxWidth: 400, background: 'rgba(10,15,10,0.9)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 16, padding: 40, zIndex: 1 },
  logo: { fontFamily: 'Orbitron', fontSize: 28, fontWeight: 900, background: 'linear-gradient(180deg, #fff, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textAlign: 'center', letterSpacing: 4 },
  sub: { fontSize: 11, color: 'rgba(255,255,255,0.4)', textAlign: 'center', letterSpacing: 3, marginBottom: 30 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  input: { padding: 14, background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff', fontSize: 15, outline: 'none' },
  error: { color: '#ef4444', fontSize: 13, textAlign: 'center' },
  btn: { padding: 14, background: 'linear-gradient(180deg, #22c55e, #15803d)', borderRadius: 8, color: '#000', fontSize: 14, fontWeight: 700, letterSpacing: 2 },
  link: { textAlign: 'center', marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.5)' },
};
