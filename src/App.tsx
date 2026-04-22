import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, MapPin, Calendar, Activity, ChevronRight, Hash, Wind, Cloud, Sun, Moon, Star } from 'lucide-react';
import { STATIONS, DAYS_VN, type Station } from './types.ts';

const generateLottery = () => {
  return Array.from({ length: 6 }, () => Math.floor(Math.random() * 10).toString());
};

const PixelCoconutTree = ({ color = "#7c2d12" }: { color?: string }) => (
  <svg width="64" height="64" viewBox="0 0 16 16" className="pixelated">
    <path d="M7 15h2v-5H7v5z" fill={color} />
    <path d="M4 10h8l1-2h-3l1-2H5l1 2H3l1 2z" fill="#065f46" />
    <path d="M6 6h4l1-2h-2L8 1h-1L6 4H4l2 2z" fill="#059669" />
  </svg>
);

const PixelBoat = ({ color = "#431407" }: { color?: string }) => (
  <svg width="80" height="40" viewBox="0 0 20 10" className="pixelated">
    <path d="M2 4h16l-2 4H4l-2-4z" fill={color} />
    <path d="M0 4h2l2 4H2l-2-4z" fill="#7c2d12" />
    <path d="M18 4h2v4l-2-4z" fill="#7c2d12" />
    <rect x="9" y="1" width="1" height="3" fill="#431407" />
  </svg>
);

const PixelCloud = ({ className }: { className?: string }) => (
  <svg width="60" height="30" viewBox="0 0 20 10" className={`pixelated ${className}`}>
    <path d="M4 4h12v4H4V4zM6 2h8v2H6V2zM8 6h4v2H8V6z" fill="white" fillOpacity="0.8" />
  </svg>
);

const PixelStar = ({ style }: { style?: React.CSSProperties }) => (
  <div className="absolute w-1 h-1 bg-white rounded-full animate-star" style={style} />
);

const SlotCell = ({ value, isSpinning, themeColor }: { value: string; isSpinning: boolean; themeColor: string }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isSpinning) {
      intervalRef.current = window.setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 10).toString());
      }, 50);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setDisplayValue(value);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isSpinning, value]);

  return (
    <div className="relative w-12 h-16 sm:w-20 sm:h-28 bg-white border-2 rounded-xl flex items-center justify-center overflow-hidden shadow-sm" style={{ borderColor: themeColor }}>
      <motion.span
        key={displayValue}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl sm:text-6xl pixel-number tracking-tighter"
        style={{ color: themeColor }}
      >
        {displayValue}
      </motion.span>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-100/50 to-transparent pointer-events-none" />
    </div>
  );
};

type TimePeriod = 'MORNING' | 'SUNSET' | 'NIGHT';

const DeltaLogo = ({ color }: { color: string }) => (
  <svg width="40" height="40" viewBox="0 0 16 16" className="pixelated shadow-inner rounded-xl overflow-hidden">
    <rect width="16" height="16" fill={color} />
    <path d="M4 3h7v2h1v6h-1v2H4V3zm2 2v6h3V9h1V7H9V5H6z" fill="white" />
    <rect x="11" y="11" width="2" height="2" fill="white" />
  </svg>
);

export default function App() {
  const [numbers, setNumbers] = useState(['-', '-', '-', '-', '-', '-']);
  const [isSpinning, setIsSpinning] = useState(false);
  const [activeStations, setActiveStations] = useState<Station[]>([]);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [currentDayStr, setCurrentDayStr] = useState('');
  const [lastDraw, setLastDraw] = useState<string | null>(null);
  const [period, setPeriod] = useState<TimePeriod>('MORNING');

  useEffect(() => {
    const today = new Date();
    const hour = today.getHours();
    
    if (hour >= 6 && hour < 12) setPeriod('MORNING');
    else if (hour >= 12 && hour < 18.5) setPeriod('SUNSET');
    else setPeriod('NIGHT');

    const day = today.getDay();
    const stationsToday = STATIONS.filter(s => s.days.includes(day));
    setActiveStations(stationsToday);
    if (stationsToday.length > 0) setSelectedStation(stationsToday[0]);
    setCurrentDayStr(DAYS_VN[day]);
  }, []);

  const handleSpin = useCallback(() => {
    if (isSpinning || !selectedStation) return;
    setIsSpinning(true);
    
    setTimeout(() => {
      const result = generateLottery();
      setNumbers(result);
      setIsSpinning(false);
      setLastDraw(new Date().toLocaleTimeString('vi-VN'));
    }, 1800);
  }, [isSpinning, selectedStation]);

  const themeData = useMemo(() => {
    switch (period) {
      case 'MORNING':
        return {
          bgClass: 'bg-morning',
          accent: '#0284c7',
          header: 'GIÓ SỚM TRÊN SÔNG TIỀN',
          status: 'HỆ THỐNG TRỰC TUYẾN',
          btnBg: 'bg-sky-600',
          cardBg: 'bg-white/95',
          text: 'text-sky-950',
          muted: 'text-sky-900/60'
        };
      case 'SUNSET':
        return {
          bgClass: 'bg-sunset',
          accent: '#ea580c',
          header: 'GIÓ NHẸ TRÊN SÔNG TIỀN',
          status: 'TRÌNH TỰ CHIỀU',
          btnBg: 'bg-orange-600',
          cardBg: 'bg-white/95',
          text: 'text-orange-950',
          muted: 'text-orange-900/40'
        };
      case 'NIGHT':
      default:
        return {
          bgClass: 'bg-night',
          accent: '#6366f1',
          header: 'TRĂNG THANH TRÊN SÔNG TIỀN',
          status: 'GIAO THỨC ĐÊM',
          btnBg: 'bg-indigo-600',
          cardBg: 'bg-slate-900/95',
          text: 'text-slate-100',
          muted: 'text-slate-400'
        };
    }
  }, [period]);

  const stars = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 50}%`,
      duration: `${1 + Math.random() * 3}s`,
      delay: `${Math.random() * 5}s`,
    }));
  }, []);

  return (
    <div className={`min-h-screen ${themeData.bgClass} flex flex-col font-sans relative overflow-hidden transition-all duration-1000`}>
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        
        {period === 'MORNING' && (
          <>
            <PixelCloud className="absolute top-20 left-[10%] animate-cloud opacity-60" style={{ animationDelay: '0s' }} />
            <PixelCloud className="absolute top-40 left-[40%] animate-cloud opacity-40" style={{ animationDelay: '5s' }} />
            <PixelCloud className="absolute top-10 left-[70%] animate-cloud opacity-50" style={{ animationDelay: '12s' }} />
          </>
        )}

        {period === 'SUNSET' && (
          <div className="absolute top-20 right-[15%] w-24 h-24 bg-orange-500 rounded-full blur-xl opacity-60 animate-sun" />
        )}

        {period === 'NIGHT' && (
          <>
            <motion.div 
              initial={{ opacity: 0, rotate: -20 }}
              animate={{ opacity: 0.8, rotate: 0 }}
              className="absolute top-10 right-[10%] text-yellow-100"
            >
              <Moon size={60} fill="currentColor" stroke="none" />
            </motion.div>
            {stars.map(star => (
              <PixelStar 
                key={star.id} 
                style={{ 
                  left: star.left, 
                  top: star.top, 
                  '--flicker-duration': star.duration,
                  animationDelay: star.delay
                } as any} 
              />
            ))}
          </>
        )}

        {/* Common Elements */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="h-32 bg-sky-900/20 backdrop-blur-[2px] w-full border-t border-white/10" />
        </div>

        <motion.div 
          animate={{ y: [0, -5, 0], x: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 opacity-70"
        >
          <PixelBoat color={period === 'NIGHT' ? '#1e293b' : undefined} />
        </motion.div>

        <div className="absolute bottom-10 right-10 opacity-70">
          <PixelCoconutTree color={period === 'NIGHT' ? '#1e293b' : undefined} />
        </div>
      </div>

      {/* Thanh Tiêu Đề */}
      <header className="relative z-10 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <DeltaLogo color={themeData.accent} />
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white flex items-center gap-2">
                DELTA<span className="opacity-50">PIXEL</span>
              </h1>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                Trung tâm truyền tin kỹ thuật số
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold">
            <div className="flex flex-col items-end gap-1">
              <span className="text-white/40 uppercase tracking-widest text-[9px]">Ngày phát sóng</span>
              <div className="flex items-center gap-2 text-white">
                <Calendar size={14} className="opacity-50" />
                <span>{currentDayStr.toUpperCase()}</span>
              </div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex flex-col items-end gap-1">
              <span className="text-white/40 uppercase tracking-widest text-[9px]">Trạng thái sông</span>
              <div className="flex items-center gap-2 text-white">
                <Wind size={14} className="animate-pulse text-sky-400" />
                <span>{themeData.header}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 gap-8">
        
        <div className="w-full max-w-4xl">
          {/* Bảng Điều Khiển Chính */}
          <div className={`${themeData.cardBg} backdrop-blur-lg rounded-[2.5rem] p-8 sm:p-12 shadow-2xl border border-white/20 relative overflow-hidden transition-all duration-700`}>
            
            <div className={`absolute top-0 right-0 p-8 opacity-5 ${themeData.text}`}>
              <Trophy size={140} />
            </div>

            <div className="flex flex-col items-center mb-12">
              <div className={`mb-6 flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] ${themeData.muted}`}>
                <div className="flex items-center gap-2">
                  <Activity size={10} style={{ color: themeData.accent }} />
                  <span>TRÌNH TỰ MÃ HÓA</span>
                </div>
                <div className="w-1.5 h-1.5 bg-current opacity-20 rounded-full" />
                <span>TRẠNG THÁI: {themeData.status}</span>
              </div>

              {/* Khu vực hiển thị số */}
              <div className="flex gap-2 sm:gap-5 justify-center">
                {numbers.map((num, i) => (
                  <SlotCell key={i} value={num} isSpinning={isSpinning} themeColor={themeData.accent} />
                ))}
              </div>
            </div>

            {/* Điều khiển hệ thống */}
            <div className={`grid md:grid-cols-2 gap-12 items-start pt-10 border-t ${period === 'NIGHT' ? 'border-slate-800' : 'border-orange-100'}`}>
              
              <div className="space-y-5">
                <label className={`text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 ${themeData.muted}`}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeData.accent }} />
                  DANH SÁCH ĐÀI HÔM NAY
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {activeStations.map(station => (
                    <button
                      key={station.id}
                      onClick={() => setSelectedStation(station)}
                      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border-2 transition-all duration-300 font-bold text-[10px] uppercase tracking-wider ${
                        selectedStation?.id === station.id 
                        ? 'text-white border-transparent shadow-lg translate-y-[-2px]' 
                        : `${period === 'NIGHT' ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-orange-100 text-orange-900'}`
                      }`}
                      style={selectedStation?.id === station.id ? { backgroundColor: themeData.accent } : {}}
                    >
                      <span>{station.name}</span>
                      <span className="w-[6px] h-[6px] bg-red-500 rounded-full animate-pulse shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-10">
                <div className={`p-6 rounded-3xl border space-y-3 ${period === 'NIGHT' ? 'bg-slate-800/50 border-slate-700' : 'bg-orange-50/50 border-orange-100/50'}`}>
                  <div className="flex items-center gap-2" style={{ color: themeData.accent }}>
                    <MapPin size={16} />
                    <span className="text-xs font-black uppercase tracking-tighter">BỐI CẢNH VÙNG</span>
                  </div>
                  <p className={`text-xs font-medium leading-relaxed ${themeData.muted}`}>
                    Hệ thống đã được hiệu chuẩn cho tọa độ {selectedStation?.name || 'vùng'}. Vui lòng kiểm tra tần số sóng trước khi quay.
                  </p>
                </div>

                <div className="space-y-4">
                  <motion.button
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleSpin}
                    disabled={isSpinning || !selectedStation}
                    className={`w-full py-5 rounded-[2rem] font-black text-xs tracking-[0.3em] uppercase transition-all flex items-center justify-center gap-4 text-white shadow-xl ${
                      isSpinning || !selectedStation ? 'opacity-50 grayscale cursor-not-allowed' : ''
                    } ${themeData.btnBg}`}
                  >
                    {isSpinning ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <RefreshCcw size={14} />
                        <span>BẮT ĐẦU QUAY SỐ</span>
                      </>
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {lastDraw && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                      >
                        <span className={`text-[10px] font-black uppercase tracking-widest ${themeData.muted}`}>
                          TÍN HIỆU CUỐI: {lastDraw}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Thông tin chân trang */}
        <div className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] flex items-center gap-6">
          <span>Hệ Thống Delta Pixel</span>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <span>Đơn Vị: VND</span>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <span>Đồng Bộ Thực Toàn Vũ Trụ</span>
        </div>
      </main>

    </div>
  );
}

function RefreshCcw(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  );
}
