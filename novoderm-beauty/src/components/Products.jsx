export default function Products() {
    const products = [
        { id: 1, name: "Okyanus Serum", cat: "Ferahlatıcı", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974" },
        { id: 2, name: "Turkuaz Set", cat: "Canlandırıcı", img: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1976" },
        { id: 3, name: "Işıltı Kompleksi", cat: "Aydınlatıcı", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1953" }
    ];

    return (
        <section id="urunler" className="py-32 bg-[#F8F9FA]">
            <div className="container mx-auto px-6 md:px-12">
                <div className="text-center mb-24">
                    <h2 className="text-[10px] text-[#4169E1] tracking-[0.5em] uppercase font-bold mb-4">Butik</h2>
                    <h3 className="text-5xl font-serif text-[#1A1A1A]">Seçkin Ürünler</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {products.map((p) => (
                        <div key={p.id} className="group relative bg-white rounded-[2.5rem] p-4 transition-all duration-500 hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] hover:-translate-y-4">
                            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 shadow-inner">
                                <img src={p.img} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                            </div>
                            <div className="px-4 pb-6">
                                <span className="text-[10px] text-[#40E0D0] uppercase font-bold tracking-widest">{p.cat}</span>
                                <h4 className="text-xl font-serif text-[#1A1A1A] mt-2">{p.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}