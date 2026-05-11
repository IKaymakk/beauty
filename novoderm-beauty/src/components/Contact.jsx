// Instagram importunu tamamen sildik, sadece sorunsuz olanlar kaldı.
import { MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
    return (
        <section id="iletisim" className="py-32 bg-[#F8F9FA] shadow-inner-lg">
            <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                    {/* Sol taraf: İletişim Bilgileri */}
                    <div>
                        <h2 className="text-5xl md:text-7xl font-serif text-[#1A1A1A] mb-10 leading-tight">Okyanus Ferahlığında Bir Ziyaret.</h2>
                        <p className="text-[#1A1A1A]/60 font-light mb-16 text-lg max-w-md">Uzman kadromuzun dokunuşları ve ferah spa deneyimi için iletişime geçin.</p>

                        <div className="space-y-12 mb-16">
                            <div className="flex items-start space-x-6 group">
                                <div className="p-4 rounded-full bg-white border border-[#40E0D0]/20 shadow-sm group-hover:bg-[#40E0D0]/10 transition-colors">
                                    <MapPin className="text-[#4169E1] w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-[#1A1A1A] text-sm font-bold uppercase tracking-widest mb-2">Lokasyon</h4>
                                    <span className="text-[#1A1A1A]/60 font-light">Yenikent Mahallesi, Gebze / Kocaeli</span>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6 group">
                                <div className="p-4 rounded-full bg-white border border-[#40E0D0]/20 shadow-sm group-hover:bg-[#40E0D0]/10 transition-colors">
                                    <Phone className="text-[#4169E1] w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-[#1A1A1A] text-sm font-bold uppercase tracking-widest mb-2">Telefon</h4>
                                    <span className="text-[#1A1A1A]/60 font-light">+90 (555) 123 45 67</span>
                                </div>
                            </div>
                        </div>

                        {/* Sosyal Medya İkonları */}
                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/novodermbeauty/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-6 py-3 rounded-full bg-white border border-[#40E0D0]/20 flex items-center justify-center shadow-md hover:bg-gradient-to-r hover:from-[#40E0D0] hover:to-[#4169E1] text-[#4169E1] hover:text-white hover:scale-105 transition-all duration-500 gap-3 w-fit"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                                </svg>
                                <span className="font-medium tracking-widest text-sm uppercase">Instagram</span>
                            </a>
                        </div>
                    </div>

                    {/* Sağ taraf: Form */}
                    <div className="bg-white/60 p-8 md:p-14 rounded-3xl border border-black/5 shadow-2xl hover:shadow-2xl transition-shadow duration-500">
                        <h3 className="text-2xl font-serif text-[#1A1A1A] mb-10">Sizi Arayalım</h3>
                        <form className="space-y-10">
                            <div className="relative">
                                <input type="text" className="w-full bg-transparent border-b-2 border-black/10 focus:border-[#4169E1] outline-none py-3 text-[#1A1A1A] transition-colors text-lg peer" required placeholder=" " />
                                <label className="absolute left-0 top-3 text-sm text-[#1A1A1A]/40 tracking-widest uppercase transition-all duration-300 pointer-events-none peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-[#4169E1] peer-valid:-translate-y-6 peer-valid:text-xs">Ad Soyad</label>
                            </div>
                            <div className="relative">
                                <input type="tel" className="w-full bg-transparent border-b-2 border-black/10 focus:border-[#4169E1] outline-none py-3 text-[#1A1A1A] transition-colors text-lg peer" required placeholder=" " />
                                <label className="absolute left-0 top-3 text-sm text-[#1A1A1A]/40 tracking-widest uppercase transition-all duration-300 pointer-events-none peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-[#4169E1] peer-valid:-translate-y-6 peer-valid:text-xs">Telefon</label>
                            </div>

                            {/* Çok satırlı Memo Edit alanı eklendi */}
                            <div className="relative pt-2">
                                <textarea className="w-full bg-transparent border-b-2 border-black/10 focus:border-[#4169E1] outline-none py-3 text-[#1A1A1A] transition-colors text-lg resize-y peer min-h-[100px]" required placeholder=" "></textarea>
                                <label className="absolute left-0 top-3 text-sm text-[#1A1A1A]/40 tracking-widest uppercase transition-all duration-300 pointer-events-none peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-[#4169E1] peer-valid:-translate-y-6 peer-valid:text-xs">Talebiniz / Mesajınız</label>
                            </div>

                            <button type="button" className="w-full bg-gradient-to-r from-[#40E0D0] to-[#4169E1] text-white py-5 font-medium tracking-[0.2em] uppercase text-sm mt-8 rounded-full shadow-lg hover:scale-[1.03] transition-transform flex items-center justify-center gap-3">
                                Randevu Talebi Gönder
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t-2 border-black/5 mt-32 pt-10 text-center">
                    <p className="text-black/30 text-xs tracking-widest uppercase mb-4">
                        © 2026 Novoderm Beauty. Tüm Hakları Saklıdır.
                    </p>
                </div>
            </div>
        </section>
    );
}