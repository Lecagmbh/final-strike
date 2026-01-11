import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';

export default function WorldSelect() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const [worlds, setWorlds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/worlds').then(r => setWorlds(r.data)).catch(() => {
      setWorlds([
        { id: '1', name: 'Alpha', playerCount: 87, maxPlayers: 200, status: 'active' },
        { id: '2', name: 'Beta', playerCount: 145, maxPlayers: 200, status: 'active' },
      ]);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>FINAL STRIKE</h1>
        <div style={{display:'flex',alignItems:'center',gap:20}}>
          <span style={{color:'rgba(255,255,255,0.7)',fontSize:14}}>{user?.username}</span>
          <button style={styles.logoutBtn} onClick={() => { logout(); navigate('/login'); }}>{t('auth', 'logout')}</button>
        </div>
      </header>
      <main style={styles.main}>
        <h2 style={styles.title}>SELECT YOUR WORLD</h2>
        {loading ? <p>Loading...</p> : (
          <div style={styles.grid}>
            {worlds.map((w, i) => (
              <motion.div key={w.id} style={styles.card} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}} whileHover={{scale:1.02}} onClick={() => navigate(`/world/${w.id}/nation`)}>
                <h3 style={styles.worldName}>WORLD {w.name.toUpperCase()}</h3>
                <div style={{marginTop:15}}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                    <span style={{fontSize:11,color:'rgba(255,255,255,0.5)'}}>PLAYERS</span>
                    <span style={{color:'#22c55e'}}>{w.playerCount}/{w.maxPlayers}</span>
                  </div>
                  <div style={{height:4,background:'rgba(255,255,255,0.1)',borderRadius:2}}>
                    <div style={{width:`${(w.playerCount/w.maxPlayers)*100}%`,height:'100%',background:'linear-gradient(90deg,#22c55e,#15803d)',borderRadius:2}} />
                  </div>
                </div>
                <button style={styles.joinBtn}>ENTER →</button>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a, #0d1a0d, #0a0a1a)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', borderBottom: '1px solid rgba(34,197,94,0.2)' },
  logo: { fontFamily: 'Orbitron', fontSize: 22, fontWeight: 900, background: 'linear-gradient(180deg, #fff, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  logoutBtn: { padding: '8px 16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  main: { padding: '60px 40px', maxWidth: 1000, margin: '0 auto' },
  title: { fontFamily: 'Orbitron', fontSize: 32, textAlign: 'center', marginBottom: 40, letterSpacing: 4 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 },
  card: { background: 'rgba(10,15,10,0.8)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 12, padding: 24, cursor: 'pointer' },
  worldName: { fontFamily: 'Orbitron', fontSize: 18, letterSpacing: 2 },
  joinBtn: { width: '100%', marginTop: 20, padding: 12, background: 'transparent', border: '1px solid rgba(34,197,94,0.5)', borderRadius: 6, color: '#22c55e', fontSize: 12, fontWeight: 700, letterSpacing: 2 },
};
