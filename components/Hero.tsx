import { ArrowRight, ShoppingBag } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="products"
      className="relative bg-gradient-to-br from-[#1d3c6a] via-[#2a4f8a] to-[#1d3c6a] text-white overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f59e0b] opacity-10 rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#7baed4] opacity-10 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <span className="inline-block bg-[#881337] text-white text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
              Est. 1980 · Revived 2026
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              The Taste of{" "}
              <span className="text-[#f59e0b]">Legend</span>{" "}
              Is Back
            </h1>
            <p className="text-[#7baed4] text-lg mb-8 max-w-lg leading-relaxed">
              After a 17-year pause, Okin Biscuits has roared back to life from
              the heartland of Ijagbo, Kwara State. Generations of Nigerians
              grew up with that unmistakable crunch — and now it belongs to your
              family again.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#f59e0b] text-[#1d3c6a] font-bold rounded-full hover:bg-[#fbbf24] transition-colors"
              >
                <ShoppingBag size={18} />
                Explore Products
              </a>
              <a
                href="#distributors"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#7baed4] text-[#7baed4] font-bold rounded-full hover:bg-[#7baed4] hover:text-[#1d3c6a] transition-colors"
              >
                Become a Distributor
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Product showcase */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 bg-gradient-to-br from-[#f59e0b] to-[#d97706] rounded-3xl shadow-2xl flex flex-col items-center justify-center p-8">
                <div className="text-[#1d3c6a] font-extrabold text-4xl mb-2 tracking-tight">
                  OKIN
                </div>
                <div className="text-[#1d3c6a] font-semibold text-xl mb-4">
                  COASTER
                </div>
                <div className="w-24 h-24 bg-[#1d3c6a] rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-[#f59e0b] text-xs font-bold text-center leading-tight px-2">
                    CLASSIC
                    <br />
                    BISCUIT
                  </span>
                </div>
                <div className="mt-4 text-[#1d3c6a] text-xs font-medium text-center">
                  Made in Ijagbo, Kwara State
                </div>
              </div>

              {/* Badge */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#881337] rounded-full flex flex-col items-center justify-center text-white shadow-lg">
                <span className="text-xs font-bold leading-none">SINCE</span>
                <span className="text-lg font-extrabold leading-none">1980</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
