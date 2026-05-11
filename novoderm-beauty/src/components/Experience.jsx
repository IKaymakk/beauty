export default function Experience() {
    return (
        <section id="deneyim" className="py-32 bg-[#F8F9FA]">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                    {/* Sol taraf: Dev Görsel (Ferah okyanus esintisi spa) */}
                    <div className="lg:col-span-7 relative group shadow-2xl rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform duration-1000 ease-in-out">
                        <img
                            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
                            alt="Ferah Spa Deneyimi"
                            className="w-full h-[600px] md:h-[800px] object-cover transition-transform duration-[2s] ease-out opacity-90 group-hover:opacity-100 group-hover:scale-105"
                        />
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-center pl-0 lg:pl-10">
                        <h2 className="text-xs text-[#4169E1] tracking-[0.4em] uppercase mb-6">Ritüeller</h2>
                        {/* İtalik kaldırıldı */}
                        <h3 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] mb-8 leading-tight">
                            Bedeninizin Yeniden Doğuşu
                        </h3>
                        <p className="text-[#1A1A1A]/60 font-light leading-relaxed mb-10 text-lg">
                            İçeri adım attığınız andan itibaren dünyevi stresi geride bırakırsınız. Logomuzdaki o ferah turkuaz ve okyanus mavisi süzülüşünü, özel aromaterapi seanslarımızla, cildinizi ve ruhunuzu arındırıyoruz.
                        </p>

                        <ul className="space-y-6 mb-12 border-l-2 border-[#40E0D0]/40 pl-6 text-sm font-light text-[#1A1A1A]/60">
                            <li>Okyanus esintisi narin ferah VIP Odalar.</li>
                            <li>Tıpkı narin turkuaz narin zarafeti gibi dinlendirici spa alanları.</li>
                            <li>Uzman terapistlerin okyanus narinliği narin narin narin dokunuşları.</li>
                        </ul>

                        <button className="self-start bg-gradient-to-r from-[#40E0D0] to-[#4169E1] text-white px-10 py-3 tracking-[0.2em] text-xs cursor-pointer rounded-full shadow-md hover:scale-105 transition-transform">
                            Ritüelleri Keşfet
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}