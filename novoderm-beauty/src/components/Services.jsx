import { Sparkles, Droplets, Activity } from 'lucide-react';

export default function Services() {
    const services = [
        {
            id: 1,
            title: "Lazer Epilasyon",
            description: "FDA onaylı cihazlarla, her cilt tipine uygun, sıfır acı ve kalıcı pürüzsüzlük.",
            icon: <Sparkles className="w-6 h-6 text-white" />
        },
        {
            id: 2,
            title: "Medikal Cilt Bakımı",
            description: "Cildinizin doğal ışıltısını geri kazandıran, dermis tabakasına nüfuz eden protokoller.",
            icon: <Droplets className="w-6 h-6 text-white" />
        },
        {
            id: 3,
            title: "Bölgesel İncelme",
            description: "Kişiye özel, ameliyatsız ve ağrısız protokollerle ideal silüetinize ulaşın.",
            icon: <Activity className="w-6 h-6 text-white" />
        }
    ];

    return (
        <section id="hizmetler" className="py-32 bg-[#F8F9FA] shadow-inner-lg">
            <div className="container mx-auto px-6 md:px-12">
                <div className="text-center mb-24 max-w-2xl mx-auto relative">
                    <h2 className="text-xs text-[#4169E1] tracking-[0.4em] uppercase mb-4">Protokoller</h2>
                    {/* İtalik kaldırıldı */}
                    <h3 className="text-4xl md:text-6xl font-serif text-[#1A1A1A] leading-tight mb-6">İmza Uzmanlığımız</h3>
                    <p className="text-[#1A1A1A]/60 font-light text-sm md:text-base">Uzman kadromuzun narin dokunuşlarını, logomuzdaki o ferah turkuaz zarafetiyle buluşturuyoruz.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {services.map((service) => (
                        <div key={service.id} className="group border border-black/5 hover:border-[#40E0D0]/20 transition-all duration-500 p-10 flex flex-col items-center text-center cursor-pointer rounded-3xl bg-white shadow-sm hover:shadow-2xl hover:-translate-y-2">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#4169E1] flex items-center justify-center mb-8 shadow-md transition-transform group-hover:scale-110">
                                {service.icon}
                            </div>
                            {/* İtalik kaldırıldı */}
                            <h4 className="text-2xl font-serif text-[#1A1A1A] mb-4 tracking-wide group-hover:text-[#4169E1] transition-colors">{service.title}</h4>
                            <p className="text-[#1A1A1A]/70 font-light leading-relaxed text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}