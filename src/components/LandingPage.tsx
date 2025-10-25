import { Eye, Ear, MapPin } from 'lucide-react';

type LandingPageProps = {
  onSelectMode: (mode: 'blind' | 'deaf') => void;
};

export const LandingPage = ({ onSelectMode }: LandingPageProps) => {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.02),transparent_70%)]"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-neutral-100 rounded-full mb-10">
            <MapPin className="w-4 h-4 text-neutral-900" />
            <span className="text-sm font-medium text-neutral-900">Accessible Navigation Platform</span>
          </div>

          <h1 className="text-[56px] lg:text-[84px] font-bold text-neutral-900 mb-8 tracking-[-0.02em] leading-[1.1] text-balance">
            Inclusive Mobility Map
          </h1>

          <p className="text-xl lg:text-2xl text-neutral-600 mb-16 leading-relaxed max-w-3xl mx-auto font-light">
            Empowering blind and deaf users with accessible navigation. Find locations with the features you need, share your experiences, and navigate with confidence.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <button
              id="btnBlindMode"
              onClick={() => onSelectMode('blind')}
              className="group relative bg-neutral-900 hover:bg-neutral-800 text-white rounded-2xl p-8 lg:p-10 transition-all duration-500 overflow-hidden animate-slide-in-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-left">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Eye className="w-7 h-7" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-semibold mb-3 tracking-tight">Blind Mode</h2>
                <p className="text-neutral-400 text-sm lg:text-base leading-relaxed">
                  Audio guidance and screen reader optimized interface
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl transform translate-x-16 translate-y-16 group-hover:scale-150 transition-transform duration-700"></div>
            </button>

            <button
              id="btnDeafMode"
              onClick={() => onSelectMode('deaf')}
              className="group relative bg-white border-2 border-neutral-200 hover:border-neutral-300 text-neutral-900 rounded-2xl p-8 lg:p-10 transition-all duration-500 overflow-hidden animate-slide-in-right hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-left">
                <div className="w-14 h-14 bg-neutral-100 group-hover:bg-neutral-900 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110">
                  <Ear className="w-7 h-7 group-hover:text-white transition-colors duration-500" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-semibold mb-3 tracking-tight">Deaf Mode</h2>
                <p className="text-neutral-600 text-sm lg:text-base leading-relaxed">
                  Enhanced visuals with high contrast and clear information
                </p>
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-neutral-900/5 rounded-full blur-3xl transform translate-x-16 translate-y-16 group-hover:scale-150 transition-transform duration-700"></div>
            </button>
          </div>
        </div>

        <div className="mt-32 text-center animate-slide-up">
          <p className="text-sm text-neutral-500 mb-6">Trusted by accessibility advocates worldwide</p>
          <div className="flex justify-center items-center gap-12 opacity-40">
            <div className="text-2xl font-bold text-neutral-900">10K+</div>
            <div className="w-px h-6 bg-neutral-300"></div>
            <div className="text-2xl font-bold text-neutral-900">50K+</div>
            <div className="w-px h-6 bg-neutral-300"></div>
            <div className="text-2xl font-bold text-neutral-900">100+</div>
          </div>
          <div className="flex justify-center items-center gap-12 mt-2 text-xs text-neutral-500">
            <div>Users</div>
            <div className="w-px h-3 bg-transparent"></div>
            <div>Locations</div>
            <div className="w-px h-3 bg-transparent"></div>
            <div>Cities</div>
          </div>
        </div>
      </div>
    </div>
  );
};
