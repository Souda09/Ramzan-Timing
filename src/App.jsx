// import React, { useState, useEffect } from 'react';

// const RamadanUltimate2026 = () => {
//   const [calendar, setCalendar] = useState([]);
//   const [city, setCity] = useState('Karachi');
//   const [loading, setLoading] = useState(true);

//   const ashraDuas = [
//     { title: "Pehla Ashra (Rehmat)", arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ" },
//     { title: "Doosra Ashra (Maghfirat)", arabic: "أَسْتَغْفِرُ اللهَ رَبِّى مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ" },
//     { title: "Teesra Ashra (Nijat)", arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ" }
//   ];

//   const formatTime = (time) => {
//     if (!time) return "";
//     let [hours, minutes] = time.split(':');
//     let mod = +hours >= 12 ? 'PM' : 'AM';
//     hours = +hours % 12 || 12;
//     return `${hours}:${minutes} ${mod}`;
//   };

//   const fetchFullRamadan = async () => {
//     setLoading(true);
//     try {
//       // 2026 mein Ramadan Feb 18/19 se shuru hoga aur March tak chalega
//       // Isliye hum Feb (Month 2) aur March (Month 3) dono ka data mangwayenge
//       const [resFeb, resMarch] = await Promise.all([
//         fetch(`https://api.aladhan.com/v1/calendarByCity/2026/2?city=${city}&country=Pakistan&method=1`),
//         fetch(`https://api.aladhan.com/v1/calendarByCity/2026/3?city=${city}&country=Pakistan&method=1`)
//       ]);

//       const dataFeb = await resFeb.json();
//       const dataMarch = await resMarch.json();

//       if (dataFeb.code === 200 && dataMarch.code === 200) {
//         // Dono mahino ko ek list mein jama karna
//         const combinedData = [...dataFeb.data, ...dataMarch.data];
        
//         // Sirf wahi din nikalna jo Ramadan (Hijri Month 9) ke hain
//         const ramadanDays = combinedData.filter(day => parseInt(day.date.hijri.month.number) === 9);
        
//         setCalendar(ramadanDays);
//       }
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchFullRamadan();
//   }, []);

//   return (
//     <div className="ramadan-app">
//       <style>{`
//         .ramadan-app { min-height: 100vh; background: #08080a; color: #ffffff; padding: 20px; font-family: 'Poppins', sans-serif; }
//         .container { max-width: 1200px; margin: 0 auto; }
//         .header-section { text-align: center; margin-bottom: 40px; }
//         .header-section h1 { color: #00d4ff; font-size: 2.5rem; margin-bottom: 10px; text-shadow: 0 0 15px rgba(0, 212, 255, 0.3); }
        
//         .search-bar { display: flex; justify-content: center; gap: 10px; margin-bottom: 30px; }
//         .search-bar input { padding: 12px 20px; border-radius: 30px; border: 1px solid #333; background: #15161c; color: white; width: 300px; outline: none; }
//         .search-bar button { padding: 12px 25px; border-radius: 30px; background: #00d4ff; border: none; color: #000; font-weight: bold; cursor: pointer; }

//         .dua-header { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 40px; }
//         .dua-card { background: rgba(255,255,255,0.05); padding: 15px; border-radius: 15px; text-align: center; border-left: 4px solid #00d4ff; }
//         .dua-card small { color: #00d4ff; font-weight: bold; display: block; margin-bottom: 5px; }
//         .dua-card p { font-size: 1.1rem; direction: rtl; }

//         .ramadan-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
//         .card { background: #111217; border-radius: 20px; padding: 20px; border: 1px solid #222; transition: 0.3s; animation: fadeInUp 0.5s ease backwards; }
//         .card:hover { border-color: #00d4ff; transform: translateY(-5px); }
        
//         .card-header { display: flex; justify-content: space-between; border-bottom: 1px solid #222; padding-bottom: 10px; margin-bottom: 15px; }
//         .r-day { color: #2ecc71; font-weight: bold; font-size: 1.1rem; }
//         .g-date { font-size: 0.8rem; opacity: 0.5; }

//         .timing-box { display: flex; justify-content: space-between; background: #1a1b21; padding: 15px; border-radius: 12px; margin-bottom: 20px; }
//         .t-item { text-align: center; }
//         .t-label { font-size: 0.7rem; color: #00d4ff; display: block; margin-bottom: 3px; }
//         .t-val { font-size: 1.2rem; font-weight: bold; }

//         .ashra-section { text-align: center; border-top: 1px solid #222; padding-top: 15px; }
//         .ashra-title { font-size: 0.7rem; color: #00d4ff; text-transform: uppercase; margin-bottom: 8px; font-weight: bold; }
//         .arabic-dua { font-size: 1.2rem; direction: rtl; line-height: 1.6; color: #eee; font-family: 'Amiri', serif; }

//         @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

//         @media (max-width: 768px) {
//           .dua-header { grid-template-columns: 1fr; }
//           .ramadan-grid { grid-template-columns: 1fr; }
//           .search-bar input { width: 70%; }
//         }
//       `}</style>

//       <div className="container">
//         <div className="header-section">
//           <h1>Ramadan 2026 (1447 AH)</h1>
//           <p>Complete 30 Days Timing & Prayers 🌙</p>
//         </div>

//         <div className="dua-header">
//           <div className="dua-card">
//             <small>Sehri ki Dua</small>
//             <p>وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ</p>
//           </div>
//           <div className="dua-card">
//             <small>Iftari ki Dua</small>
//             <p>اللَّهُمَّ اِنِّى لَكَ صُمْتُ وَبِكَ اٰمَنْتُ وَعَلٰی رِزْقِكَ اَفْطَرْتُ</p>
//           </div>
//         </div>

//         <div className="search-bar">
//           <input 
//             type="text" 
//             value={city} 
//             onChange={(e) => setCity(e.target.value)} 
//             placeholder="Enter City (e.g. Lahore)..."
//           />
//           <button onClick={fetchFullRamadan}>Update City</button>
//         </div>

//         {loading ? (
//           <div style={{textAlign: 'center', padding: '50px', color: '#00d4ff'}}>
//             <h2>Fetching 30 Days Data...</h2>
//           </div>
//         ) : (
//           <div className="ramadan-grid">
//             {calendar.map((day, index) => {
//               const rDay = index + 1;
//               // Ashra Logic
//               const ashraIndex = rDay <= 10 ? 0 : rDay <= 20 ? 1 : 2;
//               const ashra = ashraDuas[ashraIndex];
              
//               return (
//                 <div key={index} className="card" style={{animationDelay: `${index * 0.05}s`}}>
//                   <div className="card-header">
//                     <span className="r-day">Roza {rDay}</span>
//                     <span className="g-date">{day.date.readable}</span>
//                   </div>

//                   <div className="timing-box">
//                     <div className="t-item">
//                       <span className="t-label">SEHRI END</span>
//                       <span className="t-val">{formatTime(day.timings.Fajr.split(' ')[0])}</span>
//                     </div>
//                     <div className="t-item">
//                       <span className="t-label" style={{color: '#ff9d00'}}>IFTAR START</span>
//                       <span className="t-val">{formatTime(day.timings.Maghrib.split(' ')[0])}</span>
//                     </div>
//                   </div>

//                   <div className="ashra-section">
//                     <div className="ashra-title">{ashra.title}</div>
//                     <div className="arabic-dua">{ashra.arabic}</div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RamadanUltimate2026;

//   import React, { useState, useEffect, useRef } from 'react';
// import './App.css';

// const RamadanUltimate2026 = () => {
//   const [calendar, setCalendar] = useState([]);
//   const [city, setCity] = useState('Karachi');
//   const [loading, setLoading] = useState(true);
  
//   // Quran States
//   const [surahs, setSurahs] = useState([]);
//   const [selectedSurah, setSelectedSurah] = useState(1);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isReading, setIsReading] = useState(false);
//   const [surahContent, setSurahContent] = useState([]);
//   const [readingLoading, setReadingLoading] = useState(false);
//   const audioRef = useRef(null);

//   // Fetch Ramadan Data
//   const fetchFullRamadan = async () => {
//     setLoading(true);
//     try {
//       const [resFeb, resMarch] = await Promise.all([
//         fetch(`https://api.aladhan.com/v1/calendarByCity/2026/2?city=${city}&country=Pakistan&method=1`),
//         fetch(`https://api.aladhan.com/v1/calendarByCity/2026/3?city=${city}&country=Pakistan&method=1`)
//       ]);
//       const dataFeb = await resFeb.json();
//       const dataMarch = await resMarch.json();
//       const combinedData = [...dataFeb.data, ...dataMarch.data];
//       const ramadanDays = combinedData.filter(day => parseInt(day.date.hijri.month.number) === 9);
//       setCalendar(ramadanDays);
//     } catch (e) { console.error(e); }
//     setLoading(false);
//   };

//   // Fetch Surah Text (Arabic + Urdu)
//   const openReader = async (id) => {
//     setReadingLoading(true);
//     setIsReading(true);
//     try {
//       const res = await fetch(`https://api.alquran.cloud/v1/surah/${id}/editions/quran-uthmani,ur.jalandhry`);
//       const json = await res.json();
//       const combined = json.data[0].ayahs.map((ayah, i) => ({
//         text: ayah.text,
//         translation: json.data[1].ayahs[i].text,
//         num: ayah.numberInSurah
//       }));
//       setSurahContent(combined);
//     } catch (e) { alert("Network error! Please try again."); }
//     setReadingLoading(false);
//   };

//   useEffect(() => {
//     fetchFullRamadan();
//     fetch("https://api.alquran.cloud/v1/surah").then(r => r.json()).then(d => setSurahs(d.data));
//   }, []);

//   return (
//     <div className="ramadan-app">
//       <div className="container">
//         <header className="header-section">
//           <h1>Ramadan 2026</h1>
//           <p style={{opacity: 0.6}}>Prayer Times & Quran Majeed</p>
//         </header>

//         {/* Quran Player & Reader UI */}
//         <section className="quran-section">
//           <div className="quran-controls">
//             <select className="surah-select" onChange={(e) => setSelectedSurah(e.target.value)}>
//               {surahs.map(s => <option key={s.number} value={s.number}>{s.number}. {s.englishName}</option>)}
//             </select>
            
//             <div className="btn-group">
//               <button className="play-btn" onClick={() => {
//                 isPlaying ? audioRef.current.pause() : audioRef.current.play();
//                 setIsPlaying(!isPlaying);
//               }}>
//                 {isPlaying ? "⏸ Pause" : "▶️ Play Tilawat"}
//               </button>
              
//               <button className="read-btn" onClick={() => openReader(selectedSurah)}>
//                 📖 Read Surah
//               </button>
//             </div>
//           </div>
//           <audio ref={audioRef} src={`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${selectedSurah}.mp3`} onEnded={() => setIsPlaying(false)} />
//         </section>

//         {/* Full Screen Reader Modal */}
//         {isReading && (
//           <div className="quran-modal">
//             <div className="modal-header">
//               <span style={{fontWeight: 'bold'}}>Surah Reader</span>
//               <button onClick={() => setIsReading(false)} style={{background: 'none', color: '#ff4757', border: 'none', fontSize: '1.2rem'}}>Close ✕</button>
//             </div>
//             <div className="modal-body">
//               {readingLoading ? (
//                 <div style={{textAlign: 'center', marginTop: '40px'}}>
//                    <div className="spinner"></div>
//                    <p>Loading Ayats...</p>
//                 </div>
//               ) : (
//                 surahContent.map((a, i) => (
//                   <div key={i} className="ayah-card">
//                     <span className="arabic-text">{a.text} <span style={{color: '#2ecc71'}}>﴿{a.num}﴾</span></span>
//                     <span className="urdu-text">{a.translation}</span>
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         )}

//         {/* Ramadan Grid */}
//         <div className="ramadan-grid">
//           {calendar.map((day, i) => (
//             <div key={i} className="card" style={{background: '#111217', padding: '15px', borderRadius: '15px', border: '1px solid #222'}}>
//                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'10px'}}>
//                   <b style={{color: '#2ecc71'}}>Roza {i+1}</b>
//                   <small style={{opacity: 0.5}}>{day.date.readable}</small>
//                </div>
//                <div className="timing-box">
//                   <div><small style={{color: '#00d4ff'}}>SEHRI</small><div style={{fontSize:'1.1rem', fontWeight:'bold'}}>{day.timings.Fajr.split(' ')[0]}</div></div>
//                   <div><small style={{color: '#ff9d00'}}>IFTAR</small><div style={{fontSize:'1.1rem', fontWeight:'bold'}}>{day.timings.Maghrib.split(' ')[0]}</div></div>
//                </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RamadanUltimate2026;

import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const RamadanUltimate2026 = () => {
  const [calendar, setCalendar] = useState([]);
  const [city, setCity] = useState('Karachi');
  const [inputCity, setInputCity] = useState('Karachi'); // Input field ke liye
  const [loading, setLoading] = useState(true);
  
  const [surahs, setSurahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [surahContent, setSurahContent] = useState([]);
  const [readingLoading, setReadingLoading] = useState(false);
  const audioRef = useRef(null);

  const ashraData = [
    { name: "Pehla Ashra (Rehmat)", dua: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ" },
    { name: "Doosra Ashra (Maghfirat)", dua: "أَسْتَغْفِرُ اللهَ رَبِّى مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ" },
    { name: "Teesra Ashra (Nijat)", dua: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ" }
  ];

  const formatTimeTo12h = (timeStr) => {
    if (!timeStr) return "";
    let [hours, minutes] = timeStr.split(':');
    hours = parseInt(hours);
    const suffix = hours >= 12 ? ' PM' : ' AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes}${suffix}`;
  };

  const fetchFullRamadan = async () => {
    setLoading(true);
    try {
      // 2026 ke Ramadan Feb aur March mein hain
      const [resFeb, resMarch] = await Promise.all([
        fetch(`https://api.aladhan.com/v1/calendarByCity/2026/2?city=${city}&country=Pakistan&method=1`),
        fetch(`https://api.aladhan.com/v1/calendarByCity/2026/3?city=${city}&country=Pakistan&method=1`)
      ]);
      const dataFeb = await resFeb.json();
      const dataMarch = await resMarch.json();
      
      const combinedData = [...dataFeb.data, ...dataMarch.data];
      // Ramadan month number 9 (Hijri) filter
      const ramadanDays = combinedData.filter(day => parseInt(day.date.hijri.month.number) === 9);
      setCalendar(ramadanDays);
    } catch (e) { 
      console.error(e);
      alert("City not found or API error!");
    }
    setLoading(false);
  };

  const handleCitySearch = (e) => {
    e.preventDefault();
    if (inputCity.trim() !== "") {
      setCity(inputCity);
    }
  };

  const openReader = async (id) => {
    setReadingLoading(true);
    setIsReading(true);
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${id}/editions/quran-uthmani,ur.jalandhry`);
      const json = await res.json();
      const combined = json.data[0].ayahs.map((ayah, i) => ({
        text: ayah.text,
        translation: json.data[1].ayahs[i].text,
        num: ayah.numberInSurah
      }));
      setSurahContent(combined);
    } catch (e) { alert("Error loading Surah!"); }
    setReadingLoading(false);
  };

  useEffect(() => {
    fetchFullRamadan();
  }, [city]); // Jab bhi city change hogi, data dobara fetch hoga

  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/surah").then(r => r.json()).then(d => setSurahs(d.data));
  }, []);

  return (
    <div className="ramadan-app">
      <div className="container">
        <header className="header-section">
          <h1>Ramadan 2026 🌙</h1>
          <div className="search-container">
            <form onSubmit={handleCitySearch}>
              <input 
                type="text" 
                placeholder="Enter City Name (e.g. Lahore, Islamabad)" 
                value={inputCity}
                onChange={(e) => setInputCity(e.target.value)}
                className="city-input"
              />
              <button type="submit" className="search-btn">Update City</button>
            </form>
          </div>
          <p className="city-label">Showing Schedule for: <span>{city}</span></p>
        </header>

        {/* Quran Controls */}
        <section className="quran-section">
          <select 
            className="surah-select" 
            onChange={(e) => setSelectedSurah(e.target.value)}
          >
            {surahs.map(s => <option key={s.number} value={s.number}>{s.number}. {s.englishName}</option>)}
          </select>
          <div className="btn-group">
            <button className="play-btn" onClick={() => {
              isPlaying ? audioRef.current.pause() : audioRef.current.play();
              setIsPlaying(!isPlaying);
            }}>
              {isPlaying ? "⏸ Pause" : "▶️ Play Tilawat"}
            </button>
            <button className="read-btn" onClick={() => openReader(selectedSurah)}>📖 Read</button>
          </div>
          <audio ref={audioRef} src={`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${selectedSurah}.mp3`} onEnded={() => setIsPlaying(false)} />
        </section>

        {/* Reader Modal (Is reading logic remains the same) */}
        {isReading && (
          <div className="quran-modal">
            <div className="modal-header">
              <h2>Quran Reader</h2>
              <button onClick={() => setIsReading(false)} className="close-btn">Close ✕</button>
            </div>
            <div className="modal-body">
              {readingLoading ? <div>Loading...</div> : 
                surahContent.map((a, i) => (
                  <div key={i} className="ayah-card">
                    <p className="arabic-text">{a.text} <span>﴿{a.num}﴾</span></p>
                    <p className="urdu-text">{a.translation}</p>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading-box">Fetching {city} Timings...</div>
        ) : (
          <div className="ramadan-grid">
            {calendar.map((day, i) => {
              const rozaNum = i + 1;
              const ashraIndex = rozaNum <= 10 ? 0 : rozaNum <= 20 ? 1 : 2;
              const currentAshra = ashraData[ashraIndex];

              return (
                <div key={i} className="card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="card-top">
                    <span className="ashra-badge">{currentAshra.name}</span>
                    <small>{day.date.readable}</small>
                  </div>
                  <h3 className="roza-title">Roza {rozaNum}</h3>
                  <div className="timing-box">
                    <div className="t-item left">
                      <span className="t-label">SEHRI</span>
                      <div className="t-val sehri">{formatTimeTo12h(day.timings.Fajr.split(' ')[0])}</div>
                    </div>
                    <div className="divider"></div>
                    <div className="t-item right">
                      <span className="t-label">IFTAR</span>
                      <div className="t-val iftar">{formatTimeTo12h(day.timings.Maghrib.split(' ')[0])}</div>
                    </div>
                  </div>
                  <div className="ashra-section">
                    <span className="dua-label">Ashray ki Dua</span>
                    <p className="dua-text">{currentAshra.dua}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RamadanUltimate2026;