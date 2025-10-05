import React, { useState } from 'react';
import { Sun, Zap, Droplet, Flame, Box, Recycle, ArrowRight, Settings } from 'lucide-react';

const MarsResourceSystem = () => {
  const [activeProcess, setActiveProcess] = useState(null);
  const [stats, setStats] = useState({
    o2: 0,
    co: 0,
    metal: 0,
    plastic: 0
  });

  const processes = [
    {
      id: 'solar',
      name: 'Parabol Çanak',
      icon: Sun,
      temp: '1500-2000°C',
      desc: 'Güneş ışığını yoğunlaştırıp yüksek sıcaklık üretir',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 'moxie',
      name: 'MOXIE Sistemi',
      icon: Zap,
      temp: '800°C',
      desc: 'Mars atmosferinden O2 ve CO üretir',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      id: 'reduction',
      name: 'Metal İndirgeme',
      icon: Flame,
      temp: '900-1200°C',
      desc: 'CO ile Mars toprağından saf metal çıkarır',
      color: 'from-red-400 to-orange-600'
    },
    {
      id: 'melting',
      name: 'Eritme Fırını',
      icon: Droplet,
      temp: '660-1668°C',
      desc: 'Metal ve plastikleri eritir',
      color: 'from-purple-400 to-pink-500'
    },
    {
      id: 'casting',
      name: 'Kalıplama & Filament',
      icon: Box,
      temp: 'Değişken',
      desc: 'Yeni parçalar ve 3D filament üretir',
      color: 'from-green-400 to-emerald-500'
    }
  ];

  const simulateProcess = (processId) => {
    setActiveProcess(processId);
    
    setTimeout(() => {
      setStats(prev => ({
        o2: prev.o2 + (processId === 'moxie' ? 10 : 0),
        co: prev.co + (processId === 'moxie' ? 8 : processId === 'reduction' ? -5 : 0),
        metal: prev.metal + (processId === 'reduction' ? 5 : 0),
        plastic: prev.plastic + (processId === 'casting' ? 3 : 0)
      }));
      setActiveProcess(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-yellow-800 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Başlık */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Recycle className="w-12 h-12 animate-spin" style={{animationDuration: '3s'}} />
            Mars Kaynak Döngü Sistemi
          </h1>
          <p className="text-orange-200 text-lg">Sıfır İsraf • Tam Otonom • Sürdürülebilir</p>
        </div>

        {/* İstatistikler */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-blue-300 text-sm mb-1">Oksijen (O2)</div>
            <div className="text-3xl font-bold text-white">{stats.o2} kg</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-orange-300 text-sm mb-1">Karbon Monoksit (CO)</div>
            <div className="text-3xl font-bold text-white">{stats.co} kg</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-gray-300 text-sm mb-1">Metal Üretimi</div>
            <div className="text-3xl font-bold text-white">{stats.metal} kg</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-green-300 text-sm mb-1">Plastik/Filament</div>
            <div className="text-3xl font-bold text-white">{stats.plastic} kg</div>
          </div>
        </div>

        {/* Sistem Akış Diyagramı */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Settings className="w-6 h-6" />
            Sistem Akış Şeması
          </h2>
          
          <div className="flex flex-col gap-4">
            {/* Parabol + MOXIE */}
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <div 
                onClick={() => simulateProcess('solar')}
                className={`cursor-pointer transition-all duration-300 ${activeProcess === 'solar' ? 'scale-110 shadow-2xl' : 'hover:scale-105'}`}
              >
                <div className={`bg-gradient-to-br ${processes[0].color} rounded-xl p-6 w-64 shadow-lg`}>
                  <Sun className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">{processes[0].name}</h3>
                  <div className="text-white/90 text-sm mb-2">{processes[0].temp}</div>
                  <p className="text-white/80 text-sm">{processes[0].desc}</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-white hidden md:block" />

              <div 
                onClick={() => simulateProcess('moxie')}
                className={`cursor-pointer transition-all duration-300 ${activeProcess === 'moxie' ? 'scale-110 shadow-2xl' : 'hover:scale-105'}`}
              >
                <div className={`bg-gradient-to-br ${processes[1].color} rounded-xl p-6 w-64 shadow-lg`}>
                  <Zap className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">{processes[1].name}</h3>
                  <div className="text-white/90 text-sm mb-2">CO₂ → O₂ + CO</div>
                  <p className="text-white/80 text-sm">{processes[1].desc}</p>
                </div>
              </div>
            </div>

            {/* Ok aşağı */}
            <div className="flex justify-center">
              <ArrowRight className="w-8 h-8 text-white rotate-90" />
            </div>

            {/* Metal İndirgeme */}
            <div className="flex justify-center">
              <div 
                onClick={() => simulateProcess('reduction')}
                className={`cursor-pointer transition-all duration-300 ${activeProcess === 'reduction' ? 'scale-110 shadow-2xl' : 'hover:scale-105'}`}
              >
                <div className={`bg-gradient-to-br ${processes[2].color} rounded-xl p-6 w-64 shadow-lg`}>
                  <Flame className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">{processes[2].name}</h3>
                  <div className="text-white/90 text-sm mb-2">Regolith + CO → Metal</div>
                  <p className="text-white/80 text-sm">{processes[2].desc}</p>
                </div>
              </div>
            </div>

            {/* Ok aşağı */}
            <div className="flex justify-center">
              <ArrowRight className="w-8 h-8 text-white rotate-90" />
            </div>

            {/* Eritme + Kalıplama */}
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <div 
                onClick={() => simulateProcess('melting')}
                className={`cursor-pointer transition-all duration-300 ${activeProcess === 'melting' ? 'scale-110 shadow-2xl' : 'hover:scale-105'}`}
              >
                <div className={`bg-gradient-to-br ${processes[3].color} rounded-xl p-6 w-64 shadow-lg`}>
                  <Droplet className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">{processes[3].name}</h3>
                  <div className="text-white/90 text-sm mb-2">{processes[3].temp}</div>
                  <p className="text-white/80 text-sm">{processes[3].desc}</p>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-white hidden md:block" />

              <div 
                onClick={() => simulateProcess('casting')}
                className={`cursor-pointer transition-all duration-300 ${activeProcess === 'casting' ? 'scale-110 shadow-2xl' : 'hover:scale-105'}`}
              >
                <div className={`bg-gradient-to-br ${processes[4].color} rounded-xl p-6 w-64 shadow-lg`}>
                  <Box className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">{processes[4].name}</h3>
                  <div className="text-white/90 text-sm mb-2">Parçalar & Filament</div>
                  <p className="text-white/80 text-sm">{processes[4].desc}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-white/70 text-sm">
            💡 Kartlara tıklayarak süreçleri simüle edebilirsin
          </div>
        </div>

        {/* Teknik Detaylar */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">🔬 Kimyasal Süreçler</h3>
            <div className="space-y-3 text-white/90">
              <div className="bg-white/5 p-3 rounded-lg">
                <div className="font-mono text-sm text-blue-300">CO₂ → O₂ + CO</div>
                <div className="text-xs mt-1">MOXIE elektroliz ile ayırma</div>
              </div>
              <div className="bg-white/5 p-3 rounded-lg">
                <div className="font-mono text-sm text-orange-300">Fe₂O₃ + CO → Fe + CO₂</div>
                <div className="text-xs mt-1">Demir oksit indirgeme</div>
              </div>
              <div className="bg-white/5 p-3 rounded-lg">
                <div className="font-mono text-sm text-purple-300">Isı → Eritme → Kalıplama</div>
                <div className="text-xs mt-1">Fiziksel dönüşüm</div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-white mb-4">⚡ Enerji Dengesi</h3>
            <div className="space-y-3 text-white/90">
              <div className="flex justify-between items-center">
                <span>Güneş Girdisi</span>
                <span className="text-green-400 font-bold">∞ Yenilenebilir</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Parabol Verimlilik</span>
                <span className="text-yellow-400 font-bold">~40-60%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>MOXIE O₂ Üretimi</span>
                <span className="text-blue-400 font-bold">~6g/saat</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Net Enerji</span>
                <span className="text-green-400 font-bold">Pozitif ⚡</span>
              </div>
            </div>
          </div>
        </div>

        {/* Alt Bilgi */}
        <div className="mt-8 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
            <p className="text-white/90 text-sm">
              🚀 <strong>Sıfır İsraf Prensibi:</strong> Her yan ürün başka bir sürecin hammaddesi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarsResourceSystem;
