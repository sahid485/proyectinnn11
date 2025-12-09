import { User, Message, Notification } from './types';

const API_BASE_URL = 'http://localhost:3001/api';

// --- MOCK DATA FOR FALLBACK ---
// Estos datos se usan si el servidor no está corriendo, para que la demo no se rompa.
const MOCK_DATA = {
  user: {
    username: 'admin',
    name: 'Admin Usuario (Demo)',
    email: 'admin@lumina.com',
    role: 'Administrador',
    avatar: 'https://picsum.photos/200',
  },
  overview: [
    { label: 'Ingresos Totales', value: '$45,231.89', change: '+20.1%', type: 'money' },
    { label: 'Usuarios Activos', value: '+2,350', change: '+180.1%', type: 'users' },
    { label: 'Ventas', value: '+12,234', change: '+19%', type: 'sales' },
    { label: 'Actividad', value: '+573', change: '+201 desde ayer', type: 'activity' },
  ],
  analytics: {
    chart: [
      { name: 'Lun', uv: 4000, pv: 2400 },
      { name: 'Mar', uv: 3000, pv: 1398 },
      { name: 'Mie', uv: 2000, pv: 9800 },
      { name: 'Jue', uv: 2780, pv: 3908 },
      { name: 'Vie', uv: 1890, pv: 4800 },
      { name: 'Sab', uv: 2390, pv: 3800 },
      { name: 'Dom', uv: 3490, pv: 4300 },
    ],
    traffic: [
      { name: 'Directo', value: 400 },
      { name: 'Social', value: 300 },
      { name: 'Referral', value: 300 },
      { name: 'Organic', value: 200 },
    ]
  },
  messages: [
    { id: 1, sender: 'Ana García', avatar: 'https://picsum.photos/201', content: '¿Podemos revisar los reportes de Q3 mañana?', time: '10:30 AM', unread: true },
    { id: 2, sender: 'Carlos López', avatar: 'https://picsum.photos/202', content: 'Te envié los archivos adjuntos que pediste.', time: '09:15 AM', unread: true },
    { id: 3, sender: 'Equipo de Diseño', avatar: 'https://picsum.photos/203', content: 'Nuevos mockups listos para revisión.', time: 'Ayer', unread: false },
  ],
  notifications: [
    { id: 1, title: "Nuevo Inicio de Sesión", message: "Detectamos un inicio de sesión desde un nuevo dispositivo.", time: "Hace 5 min", read: false, type: 'warning' },
    { id: 2, title: "Meta Alcanzada", message: "Has alcanzado tu objetivo de ventas semanal.", time: "Hace 2 horas", read: false, type: 'success' },
  ]
};

// Helper para manejar fetch con timeout y fallback
async function fetchWithFallback<T>(endpoint: string, fallbackData: T, options?: RequestInit): Promise<T> {
  try {
    // Controller para cancelar la petición si tarda mucho (ej. 2 segundos)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`Backend connection failed for ${endpoint}. Using fallback data.`, error);
    // Simular un pequeño delay para que la UI no parpadee instantáneamente
    await new Promise(resolve => setTimeout(resolve, 500));
    return fallbackData;
  }
}

export const api = {
  login: async (username: string, password: string): Promise<User> => {
    // Para login, si falla el backend, permitimos login 'demo' si los campos no estan vacios
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        if (!response.ok) throw new Error('Login failed');
        const data = await response.json();
        return data.user;
    } catch (e) {
        console.warn("Backend login failed, using demo auth");
        await new Promise(resolve => setTimeout(resolve, 800)); // Fake network delay
        if (username && password) return { ...MOCK_DATA.user, username };
        throw new Error("Credenciales inválidas");
    }
  },

  getOverview: () => fetchWithFallback('/overview', MOCK_DATA.overview),
  
  getAnalytics: () => fetchWithFallback('/analytics', MOCK_DATA.analytics),
  
  getMessages: () => fetchWithFallback('/messages', MOCK_DATA.messages),
  
  getNotifications: () => fetchWithFallback<Notification[]>('/notifications', MOCK_DATA.notifications as Notification[]),
  
  updateProfile: async (data: any) => {
      // Simular POST
      return fetchWithFallback('/profile', { success: true }, {
          method: 'PUT',
          body: JSON.stringify(data)
      });
  }
};