import React, { useState } from 'react';
import { User } from '../types';
import { LogIn, Lock, User as UserIcon, Loader2 } from 'lucide-react';
import { api } from '../api';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
        setError('Por favor ingrese usuario y contraseña.');
        return;
    }

    setIsLoading(true);

    try {
      const user = await api.login(username, password);
      onLogin(user);
    } catch (err) {
      setError('Error al iniciar sesión. Verifique sus credenciales o la conexión.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 p-4 relative overflow-hidden">
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] h-96 w-96 rounded-full bg-primary-500/30 blur-3xl mix-blend-multiply filter animate-pulse dark:bg-primary-500/10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-96 w-96 rounded-full bg-purple-500/30 blur-3xl mix-blend-multiply filter animate-pulse dark:bg-purple-500/10"></div>

      <div className="z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white/70 shadow-2xl backdrop-blur-xl border border-white/20 dark:bg-slate-900/70 dark:border-slate-700">
        <div className="p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/30">
              <LogIn className="h-6 w-6" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Bienvenido</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Inicia sesión en Lumina Dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700 dark:text-slate-300">
                Usuario
              </label>
              <div className="relative">
                <div className="absolute left-3 top-2.5 text-slate-400">
                  <UserIcon className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-white/50 px-3 py-2 pl-10 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-white transition-all duration-200"
                  placeholder="admin"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700 dark:text-slate-300">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute left-3 top-2.5 text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-slate-300 bg-white/50 px-3 py-2 pl-10 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-white transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-3 text-sm text-red-500 dark:bg-red-900/20 dark:text-red-400 animate-in fade-in slide-in-from-top-1">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 dark:focus:ring-offset-slate-900 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Conectando...
                </>
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-400">
            <p>Usuario demo: admin / cualquier pass</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;