import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Menu, X } from 'lucide-react';
import Services from './components/Services';
import Experience from './components/Experience';
import Products from './components/Products';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import heroBg from './assets/bg.jpg';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => { lenis.destroy(); window.removeEventListener('scroll', handleScroll); };
  }, []);

  const logoProgress = Math.min(scrollY / 300, 1);
  const premiumGradient = "bg-gradient-to-r from-[#40E0D0] to-[#4169E1] bg-clip-text text-transparent";

  return (
    <div className="w-full bg-[#F8F9FA] text-[#1A1A1A] font-sans relative selection:bg-[#40E0D0] selection:text-white">

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-xl border-b border-black/5 py-4 shadow-sm' : 'bg-transparent py-8 border-transparent'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center relative z-50">
          <div className={`transition-opacity duration-500 md:opacity-100 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
            <a href="#" className="text-xl md:text-2xl uppercase flex items-center gap-1 font-serif">
              <span className={`${isScrolled ? 'text-[#1A1A1A]' : 'text-white'} tracking-[0.2em] transition-colors duration-500`}>Novoderm</span>
              <span className="bg-gradient-to-r from-[#40E0D0] to-[#4169E1] bg-clip-text text-transparent">Beauty</span>
            </a>
          </div>

          <div className={`hidden md:flex gap-10 text-xs tracking-[0.2em] font-bold ${isScrolled ? 'text-[#1A1A1A]/70' : 'text-white/90'} transition-colors duration-500`}>
            {['HİZMETLER', 'DENEYİM', 'ÜRÜNLER'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#40E0D0] transition-colors relative group">
                {item}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-[#40E0D0] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block bg-gradient-to-r from-[#40E0D0] to-[#4169E1] text-white px-8 py-2.5 tracking-[0.2em] text-[10px] rounded-full font-bold shadow-lg shadow-[#40E0D0]/20 hover:scale-105 transition-transform">
              RANDEVU AL
            </button>
            <button className={`${isScrolled || isMobileMenuOpen ? 'text-[#1A1A1A]' : 'text-white'} md:hidden relative z-50 transition-colors duration-500`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBİL MENÜ OVERLAY - YANLIŞLIKLA SİLDİĞİM KISIM GERİ EKLENDİ */}
      <div className={`fixed inset-0 bg-white/95 backdrop-blur-lg z-[90] flex flex-col justify-center items-center transition-transform duration-700 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center gap-8 text-lg tracking-[0.2em] text-[#1A1A1A] font-bold">
          <a href="#hizmetler" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#40E0D0] transition-colors">HİZMETLER</a>
          <a href="#deneyim" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#40E0D0] transition-colors">DENEYİM</a>
          <a href="#urunler" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#40E0D0] transition-colors">ÜRÜNLER</a>
          <button className="mt-8 bg-gradient-to-r from-[#40E0D0] to-[#4169E1] text-white px-12 py-4 tracking-[0.2em] text-sm rounded-full">
            RANDEVU AL
          </button>
        </div>
      </div>

      <div
        className="md:hidden fixed z-[101] pointer-events-none w-full text-center left-0 flex flex-col items-center justify-center transition-all duration-100"
        style={{
          top: `calc(12% - ${logoProgress * 10}%)`,
          opacity: 1 - logoProgress,
          transform: `scale(${1 - logoProgress * 0.3})`,
        }}
      >
        <span className="text-4xl tracking-[0.2em] uppercase font-serif text-white block drop-shadow-2xl">Novoderm</span>
        <span className="bg-gradient-to-r from-[#40E0D0] to-[#4169E1] bg-clip-text text-transparent text-xl tracking-widest block mt-1 font-medium drop-shadow-lg">Beauty</span>
      </div>

      {/* HERO SECTION - Mobilde dikey yığılma tam senin dediğin gibi ayarlandı */}
      <section className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-black px-8 pb-28 md:px-16 md:pb-24 pt-16 md:pt-0 md:flex-row md:items-end md:justify-between">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img
            src={heroBg}
            className="w-full h-[120%] object-cover absolute top-0 left-0"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
        </div>

        <div className="relative z-10 flex flex-col gap-4 md:gap-6 items-center md:items-start text-center md:text-left mt-72 md:mt-0 mb-6 md:mb-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-white" />
            <span className="text-white text-[10px] tracking-[0.4em] uppercase font-bold">Güzellik & Estetik</span>
          </div>
          <h1 className="font-serif text-[clamp(3.5rem,12vw,7rem)] text-white leading-[1] font-light tracking-tight drop-shadow-2xl">
            Saf<br />
            <span className={`${premiumGradient} italic`}>Zarafet.</span>
          </h1>
        </div>

        {/* METİN KUTUSU - Başlığın hemen altında */}
        <div className="relative z-10 max-w-xs md:text-right md:items-end">
          <p className="text-white/90 text-sm md:text-sm leading-relaxed font-medium backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 shadow-2xl">
            Doğal güzelliğinizi profesyonel dokunuşlarımızla buluşturuyoruz.
          </p>
        </div>

        {/* KEŞFET - Mobilde kesinlikle en alta çivilendi */}
        <div className={`absolute left-1/2 -translate-x-1/2 bottom-6 md:bottom-12 flex flex-col items-center gap-2 transition-opacity duration-500 ${isScrolled ? 'opacity-0' : 'opacity-100'}`}>
          <span className="text-[9px] text-[#40E0D0] tracking-[0.4em] uppercase font-bold animate-pulse">Keşfet</span>
          <div className="w-px h-10 md:h-20 bg-gradient-to-b from-[#40E0D0] to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-white animate-scroll-line" />
          </div>
        </div>
      </section>

      <Services />
      <Experience />
      <Products />
      <Gallery />
      <Contact />

      <a href="https://wa.me/905551234567" className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[110] bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
      </a>
    </div>
  );
}