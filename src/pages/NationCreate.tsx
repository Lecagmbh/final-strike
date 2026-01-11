import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n';
import { useAuthStore } from '../stores/authStore';
import OnboardingIntro from '../components/OnboardingIntro';
import api from '../services/api';

const GOVERNMENTS = ['democracy', 'dictatorship', 'monarchy', 'communism', 'theocracy', 'oligarchy'];

export default function NationCreate() {
  const { t } = useTranslation();
  const { worldId } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [showIntro, setShowIntro] = useState(true);
  const [name, setName] = useState('');
  const [gov, setGov] = useState('democracy');
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(`/worlds/${worldId}/nations`, { name, government: gov });
      navigate(`/world/${worldId}`);
    } catch (err) {
      alert('Failed to create nation');
    } finally {
      setLoading(false);
    }
  };

  if (showIntro) {
    return <OnboardingIntro playerName={user?.username || 'Commander'} onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div style={styles.container}>
      <motion.div style={styles.card} initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}}>
        <h1 style={styles.title}>{t('nationCreate', 'createYourNation')}</h1>
        <p style={styles.sub}>{t('nationCreate', 'forgeIdentity')}</p>
        <form onSubmit={handleCreate} style={styles.form}>
          <div>
            <label style={styles.label}>{t('nationCreate', 'nationName')}</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} style={styles.input} required />
          </div>
          <div>
            <label style={styles.label}>{t('nationCreate', 'chooseGovernment')}</label>
            <div style={styles.govGrid}>
              {GOVERNMENTS.map(g => (
                <button key={g} type="button" onClick={() => setGov(g)} style={{...styles.govBtn, ...(gov === g ? styles.govActive : {})}}>
                  {t('governments', g)}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" style={styles.submitBtn} disabled={loading || !name}>
            {loading ? t('nationCreate', 'founding') : t('nationCreate', 'foundNation')}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #0a0a0a, #0d1a0d, #0a0a1a)', padding: 20 },
  card: { width: '100%', maxWidth: 500, background: 'rgba(10,15,10,0.9)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 16, padding: 40 },
  title: { fontFamily: 'Orbitron', fontSize: 24, textAlign: 'center', marginBottom: 8, letterSpacing: 3 },
  sub: { textAlign: 'center', color: 'rgba(255,255,255,0.5)', marginBottom: 30, fontSize: 14 },
  form: { display: 'flex', flexDirection: 'column', gap: 24 },
  label: { display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 8, textTransform: 'uppercase' },
  input: { width: '100%', padding: 14, background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff', fontSize: 16, outline: 'none' },
  govGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 },
  govBtn: { padding: 12, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: 'rgba(255,255,255,0.7)', fontSize: 11, letterSpacing: 1, cursor: 'pointer' },
  govActive: { background: 'rgba(34,197,94,0.2)', borderColor: '#22c55e', color: '#22c55e' },
  submitBtn: { padding: 16, background: 'linear-gradient(180deg, #22c55e, #15803d)', borderRadius: 8, color: '#000', fontSize: 14, fontWeight: 700, letterSpacing: 2 },
};
