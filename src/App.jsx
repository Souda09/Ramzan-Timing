

import React, { useState, useEffect } from 'react';

const RamadanUltimate = () => {
  const [data, setData] = useState(null);
  const [city, setCity] = useState('Karachi');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);

  const formatTime = (time) => {
    if (!time) return "";
    let [hours, minutes] = time.split(':');
    let modifier = +hours >= 12 ? 'PM' : 'AM';
    hours = +hours % 12 || 12;
    return `${hours}:${minutes} ${modifier}`;
  };

  const fetchTimings = () => {
    setLoading(true);
    const dateParts = selectedDate.split('-');
    const formattedDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
    const url = `https://api.aladhan.com/v1/timingsByCity/${formattedDate}?city=${city}&country=Pakistan&method=1`;

    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        if (json.code === 200) setData(json.data);
        setLoading(false);
      });
  };

  useEffect(() => { fetchTimings(); }, []);

  return (
    <div style={styles.container}>
      <div style={styles.glassCard}>
        <h1 style={styles.mainTitle}>Ramadan Timings 🌙</h1>
        
        {/* Responsive Search Section */}
        <div style={styles.searchContainer}>
          <input 
            type="text" 
            value={city} 
            onChange={(e) => setCity(e.target.value)}
            style={styles.neonInput}
            placeholder="City Name"
          />
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={styles.neonInputDate}
          />
          <button onClick={fetchTimings} style={styles.neonButton}>🔍 Search</button>
        </div>

        {loading ? (
          <div style={styles.loader}>Updating Data...</div>
        ) : data && (
          <>
            <div style={styles.dateInfo}>
               <h3 style={styles.hijri}>{data.date.hijri.day} {data.date.hijri.month.en} {data.date.hijri.year} AH</h3>
            </div>

            {/* Featured Highlights */}
            <div style={styles.featuredRow}>
              <div style={{...styles.mainBox, background: 'rgba(0, 150, 255, 0.15)', border: '1px solid rgba(0, 150, 255, 0.3)'}}>
                <p style={styles.label}>SEHRI ENDS</p>
                <h2 style={styles.timeText}>{formatTime(data.timings.Fajr)}</h2>
              </div>

              <div style={{...styles.mainBox, background: 'rgba(255, 80, 0, 0.15)', border: '1px solid rgba(255, 80, 0, 0.3)'}}>
                <p style={styles.label}>IFTAR STARTS</p>
                <h2 style={styles.timeText}>{formatTime(data.timings.Maghrib)}</h2>
              </div>
            </div>

            {/* Full Prayer Table (Now including Fajr) */}
            <div style={styles.tableContainer}>
              <div style={styles.tableHeader}>Full Prayer Schedule</div>
              
              <div style={{...styles.tableRow, color: '#ff9d00', fontWeight: 'bold'}}><span>Fajr (Sehri)</span><strong>{formatTime(data.timings.Fajr)}</strong></div>
              <div style={styles.tableRow}><span>Sunrise</span><strong>{formatTime(data.timings.Sunrise)}</strong></div>
              <div style={styles.tableRow}><span>Dhuhr</span><strong>{formatTime(data.timings.Dhuhr)}</strong></div>
              <div style={styles.tableRow}><span>Asr</span><strong>{formatTime(data.timings.Asr)}</strong></div>
              <div style={{...styles.tableRow, color: '#ff9d00', fontWeight: 'bold'}}><span>Maghrib (Iftar)</span><strong>{formatTime(data.timings.Maghrib)}</strong></div>
              <div style={styles.tableRow}><span>Isha</span><strong>{formatTime(data.timings.Isha)}</strong></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0a0a0c',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '15px',
    fontFamily: "'Segoe UI', Roboto, sans-serif"
  },
  glassCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '25px',
    padding: '25px',
    width: '100%',
    maxWidth: '500px',
    color: '#fff',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)'
  },
  mainTitle: { textAlign: 'center', fontSize: '1.6rem', marginBottom: '20px', letterSpacing: '1px' },
  searchContainer: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '25px' },
  neonInput: { flex: '1 1 150px', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', outline: 'none' },
  neonInputDate: { flex: '1 1 120px', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', colorScheme: 'dark' },
  neonButton: { flex: '1 1 100%', padding: '12px', borderRadius: '12px', border: 'none', background: '#00d4ff', color: '#000', fontWeight: 'bold', cursor: 'pointer' },
  
  dateInfo: { textAlign: 'center', marginBottom: '15px' },
  hijri: { margin: 0, color: '#27ae60', fontSize: '1.1rem' },

  featuredRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '25px' },
  mainBox: { flex: '1 1 140px', padding: '15px', borderRadius: '18px', textAlign: 'center' },
  label: { fontSize: '0.65rem', opacity: 0.7, marginBottom: '5px', letterSpacing: '1px' },
  timeText: { fontSize: '1.3rem', margin: 0 },
  
  tableContainer: { background: 'rgba(255,255,255,0.03)', borderRadius: '15px', padding: '15px' },
  tableHeader: { fontSize: '0.8rem', color: '#888', textAlign: 'center', marginBottom: '10px', textTransform: 'uppercase' },
  tableRow: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem' },
  loader: { textAlign: 'center', padding: '40px', color: '#00d4ff' }
};

export default RamadanUltimate;