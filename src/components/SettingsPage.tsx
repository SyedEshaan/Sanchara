import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, LogOut, Eye, Ear, Volume2, Type, Contrast, User as UserIcon } from 'lucide-react';

type SettingsPageProps = {
  onBack: () => void;
};

export const SettingsPage = ({ onBack }: SettingsPageProps) => {
  const { profile, updateProfile, signOut } = useAuth();
  const [accessibilityType, setAccessibilityType] = useState<'blind' | 'deaf'>(profile?.accessibility_type || 'blind');
  const [ttsSpeed, setTtsSpeed] = useState(profile?.tts_speed || 5);
  const [textSize, setTextSize] = useState(profile?.text_size || 'medium');
  const [highContrast, setHighContrast] = useState(profile?.high_contrast || false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setAccessibilityType(profile.accessibility_type);
      setTtsSpeed(profile.tts_speed);
      setTextSize(profile.text_size);
      setHighContrast(profile.high_contrast);
    }
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({
        accessibility_type: accessibilityType,
        tts_speed: ttsSpeed,
        text_size: textSize,
        high_contrast: highContrast,
      });
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    if (confirm('Are you sure you want to logout?')) {
      await signOut();
    }
  };

  const isHighContrast = highContrast;
  const bgClass = isHighContrast ? 'bg-black' : 'bg-neutral-50';
  const cardBg = isHighContrast ? 'bg-neutral-900 border-2 border-yellow-400' : 'bg-white border border-neutral-200';
  const textColor = isHighContrast ? 'text-yellow-400' : 'text-neutral-900';
  const subTextColor = isHighContrast ? 'text-neutral-300' : 'text-neutral-600';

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

        <div className={`${cardBg} rounded-2xl p-8 lg:p-10 shadow-sm mb-6 animate-fade-in`}>
          <h1 className={`text-3xl lg:text-4xl font-bold ${textColor} mb-2 tracking-tight`}>Settings</h1>
          <p className={subTextColor}>Customize your experience and preferences</p>
        </div>

        <div className={`${cardBg} rounded-2xl p-8 lg:p-10 shadow-sm mb-6 animate-slide-up`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isHighContrast ? 'bg-yellow-400/20' : 'bg-neutral-100'}`}>
              <UserIcon className={`w-6 h-6 ${textColor}`} />
            </div>
            <div>
              <h2 className={`text-xl font-semibold ${textColor} tracking-tight`}>Profile</h2>
              <p className={`text-sm ${subTextColor}`}>Your account information</p>
            </div>
          </div>
          <div className="space-y-4 pl-15">
            <div>
              <p className={`text-xs ${subTextColor} font-medium mb-1`}>NAME</p>
              <p className={`${textColor} font-medium`}>{profile?.name}</p>
            </div>
            <div>
              <p className={`text-xs ${subTextColor} font-medium mb-1`}>EMAIL</p>
              <p className={`${textColor} font-medium`}>{profile?.email}</p>
            </div>
          </div>
        </div>

        <div className={`${cardBg} rounded-2xl p-8 lg:p-10 shadow-sm mb-6 animate-slide-up`} style={{ animationDelay: '0.1s' }}>
          <h2 className={`text-xl font-semibold ${textColor} mb-6 tracking-tight`}>Accessibility Mode</h2>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setAccessibilityType('blind')}
              className={`group p-6 rounded-xl border-2 transition-all ${
                accessibilityType === 'blind'
                  ? isHighContrast
                    ? 'border-yellow-400 bg-yellow-400/10'
                    : 'border-neutral-900 bg-neutral-50'
                  : isHighContrast
                  ? 'border-neutral-700 bg-neutral-800 hover:border-neutral-600'
                  : 'border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <Eye className={`w-8 h-8 mb-3 ${accessibilityType === 'blind' ? textColor : subTextColor} transition-colors`} />
              <p className={`font-semibold ${accessibilityType === 'blind' ? textColor : subTextColor} transition-colors`}>Blind Mode</p>
              <p className={`text-xs ${subTextColor} mt-1`}>Audio guidance enabled</p>
            </button>
            <button
              onClick={() => setAccessibilityType('deaf')}
              className={`group p-6 rounded-xl border-2 transition-all ${
                accessibilityType === 'deaf'
                  ? isHighContrast
                    ? 'border-yellow-400 bg-yellow-400/10'
                    : 'border-neutral-900 bg-neutral-50'
                  : isHighContrast
                  ? 'border-neutral-700 bg-neutral-800 hover:border-neutral-600'
                  : 'border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <Ear className={`w-8 h-8 mb-3 ${accessibilityType === 'deaf' ? textColor : subTextColor} transition-colors`} />
              <p className={`font-semibold ${accessibilityType === 'deaf' ? textColor : subTextColor} transition-colors`}>Deaf Mode</p>
              <p className={`text-xs ${subTextColor} mt-1`}>Enhanced visuals</p>
            </button>
          </div>

          {accessibilityType === 'blind' && (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3 mb-4">
                <Volume2 className={`w-5 h-5 ${textColor}`} />
                <label className={`text-sm font-medium ${textColor}`}>
                  Text-to-Speech Speed
                </label>
              </div>
              <input
                id="rangeTtsSpeed"
                type="range"
                min="1"
                max="10"
                value={ttsSpeed}
                onChange={(e) => setTtsSpeed(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between items-center mt-3">
                <span className={`text-sm ${subTextColor}`}>Slow</span>
                <span className={`text-2xl font-bold ${textColor}`}>{ttsSpeed}</span>
                <span className={`text-sm ${subTextColor}`}>Fast</span>
              </div>
            </div>
          )}

          {accessibilityType === 'deaf' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Type className={`w-5 h-5 ${textColor}`} />
                  <label htmlFor="selectTextSize" className={`text-sm font-medium ${textColor}`}>
                    Text Size
                  </label>
                </div>
                <select
                  id="selectTextSize"
                  value={textSize}
                  onChange={(e) => setTextSize(e.target.value as any)}
                  className={`w-full px-4 py-3 ${isHighContrast ? 'bg-neutral-800 border-2 border-yellow-400' : 'bg-white border border-neutral-300'} ${textColor} rounded-xl focus:ring-2 ${isHighContrast ? 'focus:ring-yellow-400' : 'focus:ring-neutral-900'} outline-none`}
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                  <option value="extra-large">Extra Large</option>
                </select>
              </div>

              <div>
                <label className={`flex items-start gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all ${
                  highContrast
                    ? 'border-yellow-400 bg-yellow-400/10'
                    : isHighContrast
                    ? 'border-neutral-700 bg-neutral-800'
                    : 'border-neutral-200 hover:border-neutral-300'
                }`}>
                  <input
                    id="checkboxHighContrast"
                    type="checkbox"
                    checked={highContrast}
                    onChange={(e) => setHighContrast(e.target.checked)}
                    className="w-5 h-5 mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Contrast className={`w-5 h-5 ${textColor}`} />
                      <span className={`font-medium ${textColor}`}>High Contrast Mode</span>
                    </div>
                    <p className={`text-sm ${subTextColor}`}>
                      Enhanced contrast for better visibility
                    </p>
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex-1 py-4 ${isHighContrast ? 'bg-yellow-400 text-black hover:bg-yellow-300' : 'bg-neutral-900 text-white hover:bg-neutral-800'} rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            onClick={handleLogout}
            className={`sm:w-auto px-8 py-4 ${isHighContrast ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400/10' : 'border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-50'} rounded-xl font-semibold transition-all flex items-center justify-center gap-2`}
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
