import React, { useState, useEffect } from 'react';
import { User, Message, Notification } from '../types';
import { api } from '../api';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity, 
  MoreHorizontal, 
  CheckCircle,
  Search,
  Bell,
  Moon,
  Sun,
  Shield,
  Smartphone,
  Mail,
  Loader2
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

// --- Shared Components ---

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}>
    {children}
  </div>
);

const LoadingSpinner = () => (
    <div className="flex h-full w-full items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
    </div>
);

// --- Overview View ---

export const Overview: React.FC = () => {
  const [stats, setStats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
        const data = await api.getOverview();
        
        // Mapear los tipos de iconos que vienen del backend a componentes reales
        const processedData = data.map((item: any) => {
            let icon;
            let color;
            let bg;
            
            switch(item.type) {
                case 'money': icon = DollarSign; color = 'text-emerald-500'; bg = 'bg-emerald-50 dark:bg-emerald-900/20'; break;
                case 'users': icon = Users; color = 'text-blue-500'; bg = 'bg-blue-50 dark:bg-blue-900/20'; break;
                case 'sales': icon = TrendingUp; color = 'text-violet-500'; bg = 'bg-violet-50 dark:bg-violet-900/20'; break;
                default: icon = Activity; color = 'text-orange-500'; bg = 'bg-orange-50 dark:bg-orange-900/20'; break;
            }
            return { ...item, icon, color, bg };
        });

        setStats(processedData);
        setIsLoading(false);
    };
    loadData();
  }, []);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{stat.value}</h3>
              </div>
              <div className={`rounded-full p-3 ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="font-medium text-emerald-500">{stat.change}</span>
              <span className="ml-2 text-slate-500 dark:text-slate-400">vs mes anterior</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="min-h-[300px] flex flex-col justify-center items-center">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4 w-full">Resumen de Actividad</h3>
            <div className="w-full h-full flex items-center justify-center text-slate-400">
               <div className="text-center">
                  <Activity className="h-12 w-12 mx-auto mb-2 opacity-20" />
                  <p>Gráfica de Resumen (Backend)</p>
               </div>
            </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Transacciones Recientes</h3>
             <button className="text-sm text-primary-500 hover:underline">Ver todas</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 dark:text-white">Pago de Suscripción</p>
                    <p className="text-sm text-slate-500">Hace 2 horas</p>
                  </div>
                </div>
                <span className="font-medium text-emerald-500">+$49.00</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// --- Analytics View ---

export const Analytics: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const [data, setData] = useState<any[]>([]);
  const [barData, setBarData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
      const loadAnalytics = async () => {
          const response = await api.getAnalytics();
          setData(response.chart);
          setBarData(response.traffic);
          setIsLoading(false);
      };
      loadAnalytics();
  }, []);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e'];

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <Card className="h-[400px]">
        <h3 className="mb-6 text-lg font-semibold text-slate-800 dark:text-white">Crecimiento de Usuarios</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#e2e8f0'} vertical={false} />
            <XAxis dataKey="name" stroke={isDarkMode ? '#94a3b8' : '#64748b'} />
            <YAxis stroke={isDarkMode ? '#94a3b8' : '#64748b'} />
            <Tooltip 
                contentStyle={{ 
                    backgroundColor: isDarkMode ? '#1e293b' : '#fff', 
                    border: 'none', 
                    borderRadius: '8px', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                }} 
            />
            <Area type="monotone" dataKey="uv" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorUv)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
         <Card className="h-[350px]">
            <h3 className="mb-6 text-lg font-semibold text-slate-800 dark:text-white">Fuentes de Tráfico</h3>
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke={isDarkMode ? '#94a3b8' : '#64748b'} width={80} />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: isDarkMode ? '#1e293b' : '#fff', borderRadius: '8px' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
               </BarChart>
            </ResponsiveContainer>
         </Card>
         <Card className="flex flex-col justify-between">
            <div>
               <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Resumen Semanal</h3>
               <p className="text-slate-500 text-sm mb-6">Tu rendimiento es un 15% mejor que la semana pasada.</p>
            </div>
            <div className="space-y-4">
                {[
                    { label: "Nuevos Clientes", val: "45", max: 100, col: "bg-blue-500" },
                    { label: "Tickets Resueltos", val: "120", max: 150, col: "bg-emerald-500" },
                    { label: "Tiempo de Respuesta", val: "2h", max: 100, width: "30%", col: "bg-orange-500" }
                ].map((item, idx) => (
                    <div key={idx}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-slate-700 dark:text-slate-300">{item.label}</span>
                            <span className="text-slate-500">{item.val}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className={`h-full ${item.col}`} style={{ width: item.width || '70%' }}></div>
                        </div>
                    </div>
                ))}
            </div>
         </Card>
      </div>
    </div>
  );
};

// --- Messages View ---

export const Messages: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
      const loadMessages = async () => {
          const data = await api.getMessages();
          setMessages(data);
          setIsLoading(false);
      }
      loadMessages();
  }, []);

  if (isLoading) return <LoadingSpinner />;

  return (
    <Card className="h-[calc(100vh-12rem)] flex flex-col p-0 overflow-hidden">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center">
        <h3 className="font-semibold text-lg text-slate-800 dark:text-white">Bandeja de Entrada</h3>
        <button className="p-2 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-colors">
            <Search className="h-5 w-5 text-slate-500" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-start gap-4 p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer ${msg.unread ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}`}>
            <div className="relative">
                <img src={msg.avatar} alt={msg.sender} className="h-10 w-10 rounded-full object-cover" />
                {msg.unread && <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-primary-500 border-2 border-white dark:border-slate-900"></span>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <h4 className={`text-sm font-medium ${msg.unread ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-700 dark:text-slate-300'}`}>
                  {msg.sender}
                </h4>
                <span className="text-xs text-slate-400 whitespace-nowrap">{msg.time}</span>
              </div>
              <p className={`text-sm truncate ${msg.unread ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                {msg.content}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center">
         <button className="text-sm font-medium text-primary-500 hover:text-primary-600">Ver todos los mensajes</button>
      </div>
    </Card>
  );
};

// --- Notifications View ---

export const Notifications: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadNotifs = async () => {
            const data = await api.getNotifications();
            setNotifications(data);
            setIsLoading(false);
        }
        loadNotifs();
    }, []);

    const getIcon = (type: string) => {
        switch(type) {
            case 'success': return <CheckCircle className="h-5 w-5 text-emerald-500" />;
            case 'warning': return <Shield className="h-5 w-5 text-orange-500" />;
            default: return <Bell className="h-5 w-5 text-blue-500" />;
        }
    }

    if (isLoading) return <LoadingSpinner />;

    return (
        <div className="max-w-2xl mx-auto space-y-4">
            {notifications.map(notif => (
                <Card key={notif.id} className={`flex gap-4 items-start transition-all duration-300 ${!notif.read ? 'border-l-4 border-l-primary-500' : ''}`}>
                    <div className="mt-1 flex-shrink-0 bg-slate-50 dark:bg-slate-800 p-2 rounded-lg">
                        {getIcon(notif.type)}
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-slate-800 dark:text-white">{notif.title}</h4>
                            <span className="text-xs text-slate-400">{notif.time}</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{notif.message}</p>
                        {!notif.read && (
                            <button className="mt-3 text-xs font-medium text-primary-500 hover:text-primary-600">Marcar como leída</button>
                        )}
                    </div>
                </Card>
            ))}
            <div className="text-center pt-4">
                <button className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    Limpiar todas las notificaciones
                </button>
            </div>
        </div>
    );
};

// --- Profile View ---

export const Profile: React.FC<{ user: User }> = ({ user }) => {
    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
                <Card className="text-center relative overflow-hidden">
                    <div className="bg-gradient-to-r from-primary-500 to-purple-600 h-24 absolute top-0 left-0 w-full"></div>
                    <div className="relative pt-12 px-4 pb-4">
                        <div className="mx-auto h-24 w-24 rounded-full border-4 border-white dark:border-slate-900 overflow-hidden shadow-lg mb-4">
                            <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">{user.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{user.role}</p>
                        <div className="flex justify-center gap-2 mb-6">
                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">Pro Member</span>
                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">CDMX</span>
                        </div>
                        <button className="w-full py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30">
                            Editar Foto
                        </button>
                    </div>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">Información Personal</h3>
                    <form className="space-y-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Nombre Completo</label>
                                <input type="text" defaultValue={user.name} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Usuario</label>
                                <input type="text" defaultValue={user.username} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                                <input type="email" defaultValue={user.email} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Teléfono</label>
                                <input type="tel" defaultValue="+52 55 1234 5678" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none transition-all" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Bio</label>
                            <textarea rows={4} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none transition-all" placeholder="Escribe algo sobre ti..."></textarea>
                        </div>
                        <div className="flex justify-end gap-3 pt-4">
                            <button type="button" className="px-4 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 rounded-lg transition-colors">Cancelar</button>
                            <button type="button" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-md">Guardar Cambios</button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

// --- Settings View ---

export const SettingsView: React.FC<{ isDarkMode: boolean; toggleTheme: () => void }> = ({ isDarkMode, toggleTheme }) => {
    return (
        <div className="space-y-6 max-w-4xl">
            <Card>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">Apariencia</h3>
                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full ${isDarkMode ? 'bg-indigo-900/50 text-indigo-400' : 'bg-amber-100 text-amber-500'}`}>
                            {isDarkMode ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />}
                        </div>
                        <div>
                            <h4 className="font-medium text-slate-900 dark:text-white">Tema de la Interfaz</h4>
                            <p className="text-sm text-slate-500">Cambia entre modo claro y oscuro.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={isDarkMode} onChange={toggleTheme} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                    </label>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">Preferencias de la Cuenta</h3>
                <div className="space-y-4">
                     <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                        <div className="flex items-center gap-3">
                            <Bell className="h-5 w-5 text-slate-400" />
                            <div>
                                <p className="font-medium text-slate-800 dark:text-white">Notificaciones por Email</p>
                                <p className="text-sm text-slate-500">Recibe resúmenes semanales.</p>
                            </div>
                        </div>
                        <input type="checkbox" className="accent-primary-600 h-4 w-4" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                        <div className="flex items-center gap-3">
                            <Smartphone className="h-5 w-5 text-slate-400" />
                            <div>
                                <p className="font-medium text-slate-800 dark:text-white">Autenticación de 2 Factores</p>
                                <p className="text-sm text-slate-500">Mayor seguridad para tu cuenta.</p>
                            </div>
                        </div>
                        <input type="checkbox" className="accent-primary-600 h-4 w-4" />
                    </div>
                     <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800 last:border-0">
                        <div className="flex items-center gap-3">
                            <Mail className="h-5 w-5 text-slate-400" />
                            <div>
                                <p className="font-medium text-slate-800 dark:text-white">Newsletter</p>
                                <p className="text-sm text-slate-500">Noticias y actualizaciones del producto.</p>
                            </div>
                        </div>
                        <input type="checkbox" className="accent-primary-600 h-4 w-4" defaultChecked />
                    </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                     <button className="px-4 py-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-lg font-medium hover:opacity-90 transition-opacity">
                        Guardar Preferencias
                     </button>
                </div>
            </Card>
        </div>
    );
};