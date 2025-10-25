import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AlertCircle, ArrowLeft, Eye, Ear } from 'lucide-react';

type AuthPageProps = {
  initialMode: 'blind' | 'deaf';
  onBack: () => void;
};

export const AuthPage = ({ initialMode, onBack }: AuthPageProps) => {
  const { signUp, signIn } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accessibilityType, setAccessibilityType] = useState<'blind' | 'deaf'>(initialMode);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, name, accessibilityType);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,0,0,0.02),transparent_70%)]"></div>

      <div className="relative z-10 max-w-md w-full animate-scale-in">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 font-medium mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="bg-white border border-neutral-200 rounded-3xl p-8 lg:p-10 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-3 tracking-tight">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-neutral-600">
              {isLogin ? 'Sign in to your account' : 'Join our community'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 animate-slide-up">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label htmlFor="inputName" className="block text-sm font-medium text-neutral-900 mb-2">
                  Name
                </label>
                <input
                  id="inputName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                  className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none text-neutral-900 placeholder:text-neutral-400"
                  placeholder="Enter your name"
                />
              </div>
            )}

            <div>
              <label htmlFor="inputEmail" className="block text-sm font-medium text-neutral-900 mb-2">
                Email
              </label>
              <input
                id="inputEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none text-neutral-900 placeholder:text-neutral-400"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="inputPassword" className="block text-sm font-medium text-neutral-900 mb-2">
                Password
              </label>
              <input
                id="inputPassword"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-neutral-900 focus:border-transparent outline-none text-neutral-900 placeholder:text-neutral-400"
                placeholder="Enter password"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-neutral-900 mb-3">
                  Accessibility Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAccessibilityType('blind')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      accessibilityType === 'blind'
                        ? 'border-neutral-900 bg-neutral-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <Eye className={`w-6 h-6 mx-auto mb-2 ${
                      accessibilityType === 'blind' ? 'text-neutral-900' : 'text-neutral-600'
                    }`} />
                    <p className={`text-sm font-medium ${
                      accessibilityType === 'blind' ? 'text-neutral-900' : 'text-neutral-600'
                    }`}>
                      Blind
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccessibilityType('deaf')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      accessibilityType === 'deaf'
                        ? 'border-neutral-900 bg-neutral-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <Ear className={`w-6 h-6 mx-auto mb-2 ${
                      accessibilityType === 'deaf' ? 'text-neutral-900' : 'text-neutral-600'
                    }`} />
                    <p className={`text-sm font-medium ${
                      accessibilityType === 'deaf' ? 'text-neutral-900' : 'text-neutral-600'
                    }`}>
                      Deaf
                    </p>
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-white py-3.5 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-neutral-600 hover:text-neutral-900 font-medium text-sm transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>

          {isLogin && (
            <div className="mt-4 text-center">
              <button className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
                Forgot password?
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
