import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Upload, CheckCircle, Image as ImageIcon } from 'lucide-react';

type AddLocationPageProps = {
  onBack: () => void;
};

export const AddLocationPage = ({ onBack }: AddLocationPageProps) => {
  const { user, profile } = useAuth();
  const [name, setName] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [hasRamps, setHasRamps] = useState(false);
  const [hasElevators, setHasElevators] = useState(false);
  const [hasTactilePaths, setHasTactilePaths] = useState(false);
  const [hasAccessibleWashroom, setHasAccessibleWashroom] = useState(false);
  const [photoUrl, setPhotoUrl] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const isHighContrast = profile?.high_contrast;
  const bgClass = isHighContrast ? 'bg-black' : 'bg-neutral-50';
  const cardBg = isHighContrast ? 'bg-neutral-900 border-2 border-yellow-400' : 'bg-white border border-neutral-200';
  const textColor = isHighContrast ? 'text-yellow-400' : 'text-neutral-900';
  const subTextColor = isHighContrast ? 'text-neutral-300' : 'text-neutral-600';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const { data: locationData, error: locationError } = await supabase
        .from('locations')
        .insert({
          name,
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude),
          has_ramps: hasRamps,
          has_elevators: hasElevators,
          has_tactile_paths: hasTactilePaths,
          has_accessible_washroom: hasAccessibleWashroom,
          photo_url: photoUrl || null,
          created_by: user.id,
        })
        .select()
        .single();

      if (locationError) throw locationError;

      if (comment || rating) {
        const { error: reviewError } = await supabase
          .from('reviews')
          .insert({
            location_id: locationData.id,
            user_id: user.id,
            rating,
            comment: comment || null,
          });

        if (reviewError) throw reviewError;
      }

      setSuccess(true);
      setTimeout(() => {
        onBack();
      }, 2000);
    } catch (error) {
      console.error('Error adding location:', error);
      alert('Failed to add location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className={`min-h-screen ${bgClass} flex items-center justify-center p-6`}>
        <div className={`${cardBg} rounded-2xl p-10 text-center max-w-md animate-scale-in`}>
          <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${isHighContrast ? 'bg-yellow-400/20' : 'bg-green-100'}`}>
            <CheckCircle className={`w-12 h-12 ${isHighContrast ? 'text-yellow-400' : 'text-green-600'}`} />
          </div>
          <h2 className={`text-2xl font-semibold ${textColor} mb-2 tracking-tight`}>Location Added!</h2>
          <p className={subTextColor}>Thank you for contributing to the community</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass} p-6 lg:p-12`}>
      <div className="max-w-3xl mx-auto">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 ${isHighContrast ? 'text-yellow-400' : 'text-neutral-600 hover:text-neutral-900'} font-medium mb-8 transition-colors group`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className={`${cardBg} rounded-2xl p-8 lg:p-10 shadow-sm animate-fade-in`}>
          <div className="mb-8">
            <h1 className={`text-3xl lg:text-4xl font-bold ${textColor} mb-2 tracking-tight`}>Add New Location</h1>
            <p className={subTextColor}>Share an accessible location with the community</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="inputLocationName" className={`block text-sm font-medium ${textColor} mb-2`}>
                Location Name
              </label>
              <input
                id="inputLocationName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={`w-full px-4 py-3 ${isHighContrast ? 'bg-neutral-800 border-2 border-yellow-400' : 'bg-white border border-neutral-300'} ${textColor} rounded-xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} focus:border-transparent outline-none placeholder:${subTextColor}`}
                placeholder="e.g., Central Library"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="inputLatitude" className={`block text-sm font-medium ${textColor} mb-2`}>
                  Latitude
                </label>
                <input
                  id="inputLatitude"
                  type="number"
                  step="any"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  required
                  className={`w-full px-4 py-3 ${isHighContrast ? 'bg-neutral-800 border-2 border-yellow-400' : 'bg-white border border-neutral-300'} ${textColor} rounded-xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} focus:border-transparent outline-none placeholder:${subTextColor}`}
                  placeholder="40.7128"
                />
              </div>
              <div>
                <label htmlFor="inputLongitude" className={`block text-sm font-medium ${textColor} mb-2`}>
                  Longitude
                </label>
                <input
                  id="inputLongitude"
                  type="number"
                  step="any"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  required
                  className={`w-full px-4 py-3 ${isHighContrast ? 'bg-neutral-800 border-2 border-yellow-400' : 'bg-white border border-neutral-300'} ${textColor} rounded-xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} focus:border-transparent outline-none placeholder:${subTextColor}`}
                  placeholder="-74.0060"
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${textColor} mb-3`}>
                Accessibility Features
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'checkboxRamps', label: 'Ramps', checked: hasRamps, onChange: setHasRamps },
                  { id: 'checkboxElevators', label: 'Elevators', checked: hasElevators, onChange: setHasElevators },
                  { id: 'checkboxTactilePaths', label: 'Tactile Paths', checked: hasTactilePaths, onChange: setHasTactilePaths },
                  { id: 'checkboxWashroom', label: 'Accessible Washroom', checked: hasAccessibleWashroom, onChange: setHasAccessibleWashroom },
                ].map((feature) => (
                  <label
                    key={feature.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      feature.checked
                        ? isHighContrast
                          ? 'border-yellow-400 bg-yellow-400/10'
                          : 'border-neutral-900 bg-neutral-50'
                        : isHighContrast
                        ? 'border-neutral-700 bg-neutral-800'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      id={feature.id}
                      type="checkbox"
                      checked={feature.checked}
                      onChange={(e) => feature.onChange(e.target.checked)}
                      className="w-5 h-5"
                    />
                    <span className={`text-sm font-medium ${textColor}`}>{feature.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="inputPhotoUrl" className={`block text-sm font-medium ${textColor} mb-2`}>
                Photo URL <span className={subTextColor}>(Optional)</span>
              </label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <ImageIcon className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${subTextColor}`} />
                  <input
                    id="inputPhotoUrl"
                    type="url"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 ${isHighContrast ? 'bg-neutral-800 border-2 border-yellow-400' : 'bg-white border border-neutral-300'} ${textColor} rounded-xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} focus:border-transparent outline-none placeholder:${subTextColor}`}
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>
                <button
                  type="button"
                  className={`px-6 py-3 ${isHighContrast ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-neutral-900 text-white hover:bg-neutral-800'} rounded-xl transition-colors flex items-center gap-2 font-medium`}
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="inputRating" className={`block text-sm font-medium ${textColor} mb-2`}>
                Rating
              </label>
              <input
                id="inputRating"
                type="range"
                min="1"
                max="10"
                value={rating}
                onChange={(e) => setRating(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between items-center mt-2">
                <span className={`text-sm ${subTextColor}`}>1</span>
                <span className={`text-3xl font-bold ${textColor}`}>{rating}</span>
                <span className={`text-sm ${subTextColor}`}>10</span>
              </div>
            </div>

            <div>
              <label htmlFor="textareaComment" className={`block text-sm font-medium ${textColor} mb-2`}>
                Comment <span className={subTextColor}>(Optional)</span>
              </label>
              <textarea
                id="textareaComment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className={`w-full px-4 py-3 ${isHighContrast ? 'bg-neutral-800 border-2 border-yellow-400' : 'bg-white border border-neutral-300'} ${textColor} rounded-xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} focus:border-transparent outline-none placeholder:${subTextColor} resize-none`}
                placeholder="Share your experience at this location..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 ${isHighContrast ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-neutral-900 text-white hover:bg-neutral-800'} rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg`}
            >
              {loading ? 'Adding Location...' : 'Submit Location'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
