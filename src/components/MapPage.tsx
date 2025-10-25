import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Location } from '../lib/supabase';
import { MapPin, X, ArrowLeft, Navigation } from 'lucide-react';

type MapPageProps = {
  onBack: () => void;
};

export const MapPage = ({ onBack }: MapPageProps) => {
  const { profile } = useAuth();
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);

  const isHighContrast = profile?.high_contrast;
  const bgClass = isHighContrast ? 'bg-black' : 'bg-neutral-50';
  const cardBg = isHighContrast ? 'bg-neutral-900 border-2 border-yellow-400' : 'bg-white border border-neutral-200';
  const textColor = isHighContrast ? 'text-yellow-400' : 'text-neutral-900';
  const subTextColor = isHighContrast ? 'text-neutral-300' : 'text-neutral-600';

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLocations(data || []);
    } catch (error) {
      console.error('Error loading locations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <div className="p-6">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-600 hover:text-neutral-900'} font-medium transition-colors group`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>
      </div>

      <div className="grid lg:grid-cols-3 h-[calc(100vh-120px)]">
        <div className={`lg:col-span-2 relative ${isHighContrast ? 'bg-neutral-800' : 'bg-gradient-to-br from-neutral-100 to-neutral-50'} border-r ${isHighContrast ? 'border-yellow-400/20' : 'border-neutral-200'}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`w-24 h-24 mx-auto mb-6 rounded-2xl ${isHighContrast ? 'bg-yellow-400/20' : 'bg-white border border-neutral-200'} flex items-center justify-center`}>
                <Navigation className={`w-12 h-12 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-900'}`} />
              </div>
              <p className={`${textColor} text-xl font-semibold mb-2`}>Interactive Map</p>
              <p className={`${subTextColor} text-sm max-w-sm mx-auto`}>
                Map visualization with location markers
              </p>
            </div>
          </div>

          {locations.map((location, index) => (
            <button
              key={location.id}
              id={`mapMarker${index}`}
              onClick={() => setSelectedLocation(location)}
              className={`absolute w-12 h-12 rounded-full ${isHighContrast ? 'bg-yellow-400' : 'bg-neutral-900'} border-4 border-white shadow-lg hover:scale-110 transition-transform flex items-center justify-center`}
              style={{
                left: `${20 + (index * 15) % 60}%`,
                top: `${30 + (index * 20) % 40}%`,
              }}
            >
              <MapPin className="w-6 h-6 text-white" />
            </button>
          ))}
        </div>

        <div className={`${bgClass} overflow-y-auto p-6`}>
          <h2 className={`text-2xl font-semibold ${textColor} mb-6 tracking-tight`}>
            Locations <span className={`${subTextColor} font-normal`}>({locations.length})</span>
          </h2>

          {loading ? (
            <p className={subTextColor}>Loading locations...</p>
          ) : locations.length === 0 ? (
            <div className={`${cardBg} rounded-xl p-8 text-center`}>
              <MapPin className={`w-12 h-12 ${subTextColor} mx-auto mb-4`} />
              <p className={`${textColor} font-medium mb-2`}>No locations yet</p>
              <p className={`${subTextColor} text-sm`}>Be the first to add one!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {locations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location)}
                  className={`w-full ${cardBg} rounded-xl p-5 hover:shadow-md transition-all text-left`}
                >
                  <h3 className={`font-semibold ${textColor} mb-2`}>{location.name}</h3>
                  <p className={`text-xs ${subTextColor} mb-3`}>
                    {location.latitude}, {location.longitude}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {location.has_ramps && (
                      <span className={`text-xs px-3 py-1 rounded-full ${isHighContrast ? 'bg-yellow-400 text-black' : 'bg-neutral-100 text-neutral-900'}`}>
                        Ramps
                      </span>
                    )}
                    {location.has_elevators && (
                      <span className={`text-xs px-3 py-1 rounded-full ${isHighContrast ? 'bg-yellow-400 text-black' : 'bg-neutral-100 text-neutral-900'}`}>
                        Elevators
                      </span>
                    )}
                    {location.has_tactile_paths && (
                      <span className={`text-xs px-3 py-1 rounded-full ${isHighContrast ? 'bg-yellow-400 text-black' : 'bg-neutral-100 text-neutral-900'}`}>
                        Tactile
                      </span>
                    )}
                    {location.has_accessible_washroom && (
                      <span className={`text-xs px-3 py-1 rounded-full ${isHighContrast ? 'bg-yellow-400 text-black' : 'bg-neutral-100 text-neutral-900'}`}>
                        Washroom
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedLocation && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50 animate-fade-in">
          <div className={`${cardBg} rounded-2xl max-w-lg w-full p-8 shadow-2xl animate-scale-in`}>
            <div className="flex justify-between items-start mb-6">
              <h3 className={`text-2xl font-semibold ${textColor} tracking-tight`}>{selectedLocation.name}</h3>
              <button
                onClick={() => setSelectedLocation(null)}
                className={`${isHighContrast ? 'text-yellow-400 hover:text-yellow-300' : 'text-neutral-400 hover:text-neutral-600'} transition-colors`}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className={`text-xs ${subTextColor} font-medium mb-1`}>COORDINATES</p>
                <p className={`${textColor} font-mono text-sm`}>
                  {selectedLocation.latitude}, {selectedLocation.longitude}
                </p>
              </div>

              <div>
                <p className={`text-xs ${subTextColor} font-medium mb-3`}>ACCESSIBILITY FEATURES</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Ramps', available: selectedLocation.has_ramps },
                    { label: 'Elevators', available: selectedLocation.has_elevators },
                    { label: 'Tactile Paths', available: selectedLocation.has_tactile_paths },
                    { label: 'Washroom', available: selectedLocation.has_accessible_washroom },
                  ].map((feature) => (
                    <div
                      key={feature.label}
                      className={`p-4 rounded-xl ${
                        feature.available
                          ? isHighContrast
                            ? 'bg-yellow-400/20 border-2 border-yellow-400'
                            : 'bg-neutral-100 border border-neutral-200'
                          : isHighContrast
                          ? 'bg-neutral-800 border-2 border-neutral-700'
                          : 'bg-neutral-50 border border-neutral-100'
                      }`}
                    >
                      <p className={`font-medium text-sm ${feature.available ? textColor : subTextColor}`}>
                        {feature.label}
                      </p>
                      <p className={`text-xs ${subTextColor} mt-1`}>
                        {feature.available ? 'Available' : 'Not available'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedLocation.photo_url && (
                <div>
                  <p className={`text-xs ${subTextColor} font-medium mb-2`}>PHOTO</p>
                  <img
                    src={selectedLocation.photo_url}
                    alt={selectedLocation.name}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
