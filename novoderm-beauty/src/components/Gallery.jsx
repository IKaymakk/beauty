export default function Gallery() {
    return (
        <section id="galeri" className="py-2 bg-[#F8F9FA] shadow-sm">
            {/* Apple tarzı full bleed galeri, ferah, narin narin narin narin süzülme */}
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2">
                <div className="col-span-2 md:col-span-2 aspect-video overflow-hidden group shadow-xl hover:scale-[1.01] transition-transform duration-700 rounded-3xl">
                    <img src="https://images.unsplash.com/photo-1512496015851-a1fbcf69f59f?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100" />
                </div>
                <div className="aspect-square overflow-hidden group shadow-xl hover:scale-[1.01] transition-transform duration-700 rounded-3xl">
                    <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100" />
                </div>
                <div className="aspect-square overflow-hidden group shadow-xl hover:scale-[1.01] transition-transform duration-700 rounded-3xl">
                    <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100" />
                </div>
            </div>
        </section>
    );
}
