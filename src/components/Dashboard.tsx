import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Search, MapPin, Plus, User, Map as MapIcon } from 'lucide-react';

type DashboardProps = {
  onNavigate: (page: 'map' | 'add-location' | 'settings') => void;
};

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const { profile } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const isBlindMode = profile?.accessibility_type === 'blind';
  const isHighContrast = profile?.high_contrast;

  const bgClass = isHighContrast ? 'bg-black' : 'bg-neutral-50';
  const cardBg = isHighContrast ? 'bg-neutral-900 border-2 border-yellow-400' : 'bg-white border border-neutral-200';
  const textColor = isHighContrast ? 'text-yellow-400' : 'text-neutral-900';
  const subTextColor = isHighContrast ? 'text-neutral-300' : 'text-neutral-600';
  const hoverEffect = isHighContrast ? 'hover:border-yellow-300' : 'hover:border-neutral-300 hover:shadow-lg';

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-2 h-2 ${isHighContrast ? 'bg-yellow-400' : 'bg-green-500'} rounded-full animate-pulse`}></div>
            <p className={`text-sm ${subTextColor} font-medium`}>Active session</p>
          </div>
          <h1 className={`text-4xl lg:text-5xl font-bold ${textColor} mb-3 tracking-tight`}>
            Welcome back, {profile?.name}
          </h1>
          <p className={`text-lg ${subTextColor} font-light`}>
            Discover and share accessible locations
          </p>
        </div>

        <div className="mb-12 animate-slide-up">
          <div className="relative max-w-2xl">
            <Search className={`absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 ${subTextColor}`} />
            <input
              id="inputSearch"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for locations..."
              className={`w-full pl-14 pr-6 py-4 ${cardBg} ${textColor} rounded-2xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} focus:border-transparent outline-none text-lg placeholder:${subTextColor} shadow-sm transition-all`}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <button
            id="btnNearbyLocations"
            onClick={() => onNavigate('map')}
            className={`group ${cardBg} rounded-2xl p-8 ${hoverEffect} transition-all duration-500 text-left relative overflow-hidden animate-slide-in-left`}
          >
            <div className={`absolute inset-0 ${isHighContrast ? 'bg-yellow-400/5' : 'bg-neutral-900/5'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            <div className="relative z-10">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${isHighContrast ? 'bg-yellow-400/20' : 'bg-neutral-100'} group-hover:scale-110 transition-transform duration-500`}>
                <MapPin className={`w-7 h-7 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-900'}`} />
              </div>
              <h3 className={`text-xl font-semibold ${textColor} mb-2 tracking-tight`}>Nearby Locations</h3>
              <p className={`${subTextColor} text-sm leading-relaxed`}>
                Explore accessible places around you
              </p>
            </div>
          </button>

          <button
            id="btnAddLocation"
            onClick={() => onNavigate('add-location')}
            className={`group ${cardBg} rounded-2xl p-8 ${hoverEffect} transition-all duration-500 text-left relative overflow-hidden animate-scale-in`}
            style={{ animationDelay: '0.1s' }}
          >
            <div className={`absolute inset-0 ${isHighContrast ? 'bg-yellow-400/5' : 'bg-neutral-900/5'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            <div className="relative z-10">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${isHighContrast ? 'bg-yellow-400/20' : 'bg-neutral-100'} group-hover:scale-110 transition-transform duration-500`}>
                <Plus className={`w-7 h-7 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-900'}`} />
              </div>
              <h3 className={`text-xl font-semibold ${textColor} mb-2 tracking-tight`}>Add Location</h3>
              <p className={`${subTextColor} text-sm leading-relaxed`}>
                Contribute a new accessible spot
              </p>
            </div>
          </button>

          <button
            id="btnSettings"
            onClick={() => onNavigate('settings')}
            className={`group ${cardBg} rounded-2xl p-8 ${hoverEffect} transition-all duration-500 text-left relative overflow-hidden animate-slide-in-right`}
            style={{ animationDelay: '0.2s' }}
          >
            <div className={`absolute inset-0 ${isHighContrast ? 'bg-yellow-400/5' : 'bg-neutral-900/5'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            <div className="relative z-10">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${isHighContrast ? 'bg-yellow-400/20' : 'bg-neutral-100'} group-hover:scale-110 transition-transform duration-500`}>
                <User className={`w-7 h-7 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-900'}`} />
              </div>
              <h3 className={`text-xl font-semibold ${textColor} mb-2 tracking-tight`}>Settings</h3>
              <p className={`${subTextColor} text-sm leading-relaxed`}>
                Manage your preferences
              </p>
            </div>
          </button>
        </div>

        <div className={`${cardBg} rounded-2xl overflow-hidden shadow-sm animate-slide-up`}>
          <div className={`p-6 lg:p-8 border-b ${isHighContrast ? 'border-yellow-400/20' : 'border-neutral-200'}`}>
            <div className="flex items-center gap-3">
              <MapIcon className={`w-6 h-6 ${textColor}`} />
              <h2 className={`text-2xl font-semibold ${textColor} tracking-tight`}>
                Map Preview
              </h2>
            </div>
          </div>
          <div className={`relative h-96 ${isHighContrast ? 'bg-neutral-800' : 'bg-gradient-to-br from-neutral-100 to-neutral-50'} flex items-center justify-center`}>
            <div className="text-center">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${isHighContrast ? 'bg-yellow-400/20' : 'bg-white border border-neutral-200'} flex items-center justify-center`}>
                <MapPin className={`w-10 h-10 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-900'}`} />
              </div>
              <p className={`${textColor} text-lg font-medium mb-2`}>Interactive map</p>
              <p className={`${subTextColor} text-sm max-w-sm mx-auto`}>
                Click "Nearby Locations" to explore accessible places
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
