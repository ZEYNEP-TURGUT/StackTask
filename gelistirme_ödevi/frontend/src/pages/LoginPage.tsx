import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, authStorage, RegisterData, LoginData } from '../services/authService';
import { Button } from '../components/Button';
import { Loader2, AlertCircle, Check } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Login form
  const [loginData, setLoginData] = useState<LoginData>({
    email: '',
    password: '',
  });

  // Register form
  const [registerData, setRegisterData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!loginData.email || !loginData.password) {
      setError('Lütfen tüm alanları doldurun.');
      return;
    }

    try {
      setLoading(true);
      const response = await authService.login(loginData);
      
      if (response.success) {
        authStorage.setCurrentUser(response);
        navigate('/');
      } else {
        setError(response.message || 'Giriş başarısız.');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'Giriş yapılırken bir hata oluştu. Lütfen tekrar deneyin.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!registerData.name || !registerData.email || !registerData.password) {
      setError('Lütfen tüm alanları doldurun.');
      return;
    }

    if (registerData.password.length < 6) {
      setError('Şifre en az 6 karakter olmalıdır.');
      return;
    }

    try {
      setLoading(true);
      const response = await authService.register(registerData);
      
      if (response.success) {
        authStorage.setCurrentUser(response);
        navigate('/');
      } else {
        setError(response.message || 'Kayıt başarısız.');
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'Kayıt olurken bir hata oluştu. Lütfen tekrar deneyin.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-400/20"></div>
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="mb-8">
            <h1 className="text-6xl font-bold mb-6 text-center">
              Task Manager
            </h1>
            <p className="text-2xl text-white/95 text-center max-w-md">
              Görevlerinizi organize edin, hedeflerinize ulaşın
            </p>
          </div>
          
          <div className="mt-12 space-y-5 pl-4">
            <div className="flex items-center gap-5 text-white/95">
              <div className="flex-shrink-0">
                <Check className="w-7 h-7 text-yellow-200" strokeWidth={4} />
              </div>
              <span className="text-lg">Akıllı görev yönetimi</span>
            </div>
            <div className="flex items-center gap-5 text-white/95">
              <div className="flex-shrink-0">
                <Check className="w-7 h-7 text-yellow-200" strokeWidth={4} />
              </div>
              <span className="text-lg">Modern ve sezgisel arayüz</span>
            </div>
            <div className="flex items-center gap-5 text-white/95">
              <div className="flex-shrink-0">
                <Check className="w-7 h-7 text-yellow-200" strokeWidth={4} />
              </div>
              <span className="text-lg">Güvenli ve hızlı</span>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/15 rounded-full blur-3xl"></div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Task Manager
            </h1>
          </div>

          {/* Form Card */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 lg:p-10 border border-white/20">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {isLogin ? 'Hoş Geldiniz' : 'Hesap Oluşturun'}
              </h2>
              <p className="text-gray-600">
                {isLogin 
                  ? 'Hesabınıza giriş yaparak devam edin' 
                  : 'Yeni bir hesap oluşturun ve başlayın'}
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50/80 border-l-4 border-red-500 rounded-lg flex items-start gap-3 text-red-800 animate-fade-in backdrop-blur-sm">
                <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{error}</p>
                </div>
                <button
                  onClick={() => setError(null)}
                  className="text-red-600 hover:text-red-800 flex-shrink-0"
                >
                  ×
                </button>
              </div>
            )}

            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="relative">
                  <label
                    htmlFor="login-email"
                    className={`absolute left-4 px-2 bg-white/80 backdrop-blur-sm text-gray-500 pointer-events-none transition-all duration-200 z-10 ${
                      loginData.email || focusedField === 'login-email'
                        ? '-top-2.5 text-xs text-blue-400 font-medium'
                        : 'top-4 text-sm'
                    }`}
                  >
                    E-posta Adresi
                  </label>
                  <div className="relative group">
                    <input
                      type="email"
                      id="login-email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      onFocus={() => setFocusedField('login-email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent 
                               transition-all duration-200
                               hover:bg-gray-50 hover:border-gray-300"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="login-password"
                    className={`absolute left-4 px-2 bg-white/80 backdrop-blur-sm text-gray-500 pointer-events-none transition-all duration-200 z-10 ${
                      loginData.password || focusedField === 'login-password'
                        ? '-top-2.5 text-xs text-blue-400 font-medium'
                        : 'top-4 text-sm'
                    }`}
                  >
                    Şifre
                  </label>
                  <div className="relative group">
                    <input
                      type="password"
                      id="login-password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      onFocus={() => setFocusedField('login-password')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent 
                               transition-all duration-200
                               hover:bg-gray-50 hover:border-gray-300"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="secondary"
                  className="w-full mt-6 !bg-blue-400 hover:!bg-blue-500 
                           !text-white font-semibold py-3.5 rounded-xl shadow-lg hover:shadow-xl 
                           transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] !border-0"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Giriş yapılıyor...
                    </>
                  ) : (
                    'Giriş Yap'
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-5">
                <div className="relative">
                  <label
                    htmlFor="register-name"
                    className={`absolute left-4 px-2 bg-white/80 backdrop-blur-sm text-gray-500 pointer-events-none transition-all duration-200 z-10 ${
                      registerData.name || focusedField === 'register-name'
                        ? '-top-2.5 text-xs text-blue-400 font-medium'
                        : 'top-4 text-sm'
                    }`}
                  >
                    Ad Soyad
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      id="register-name"
                      value={registerData.name}
                      onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                      onFocus={() => setFocusedField('register-name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent 
                               transition-all duration-200
                               hover:bg-gray-50 hover:border-gray-300"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="register-email"
                    className={`absolute left-4 px-2 bg-white/80 backdrop-blur-sm text-gray-500 pointer-events-none transition-all duration-200 z-10 ${
                      registerData.email || focusedField === 'register-email'
                        ? '-top-2.5 text-xs text-blue-400 font-medium'
                        : 'top-4 text-sm'
                    }`}
                  >
                    E-posta Adresi
                  </label>
                  <div className="relative group">
                    <input
                      type="email"
                      id="register-email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      onFocus={() => setFocusedField('register-email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent 
                               transition-all duration-200
                               hover:bg-gray-50 hover:border-gray-300"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="register-password"
                    className={`absolute left-4 px-2 bg-white/80 backdrop-blur-sm text-gray-500 pointer-events-none transition-all duration-200 z-10 ${
                      registerData.password || focusedField === 'register-password'
                        ? '-top-2.5 text-xs text-blue-400 font-medium'
                        : 'top-4 text-sm'
                    }`}
                  >
                    Şifre
                  </label>
                  <div className="relative group">
                    <input
                      type="password"
                      id="register-password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      onFocus={() => setFocusedField('register-password')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent 
                               transition-all duration-200
                               hover:bg-gray-50 hover:border-gray-300"
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="secondary"
                  className="w-full mt-6 !bg-blue-400 hover:!bg-blue-500 
                           !text-white font-semibold py-3.5 rounded-xl shadow-lg hover:shadow-xl 
                           transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] !border-0"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Kayıt yapılıyor...
                    </>
                  ) : (
                    'Hesap Oluştur'
                  )}
                </Button>
              </form>
            )}

            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError(null);
                }}
                className="w-full text-center text-sm text-gray-600 hover:text-blue-400 font-medium transition-colors"
              >
                {isLogin
                  ? 'Hesabınız yok mu? ' : 'Zaten hesabınız var mı? '}
                <span className="text-blue-400 hover:text-blue-500 font-semibold">
                  {isLogin ? 'Kayıt olun' : 'Giriş yapın'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

