const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// Middleware
app.use(cors()); // Permite peticiones desde el frontend
app.use(express.json());

// --- Base de Datos Simulada (In-Memory) ---

const USERS = [
  {
    username: 'admin',
    password: 'password', // En producción, esto debe estar hasheado
    name: 'Admin Usuario',
    email: 'admin@lumina.com',
    role: 'Administrador',
    avatar: 'https://picsum.photos/200',
  }
];

const STATS = {
  overview: [
    { label: 'Ingresos Totales', value: '$45,231.89', change: '+20.1%', type: 'money' },
    { label: 'Usuarios Activos', value: '+2,350', change: '+180.1%', type: 'users' },
    { label: 'Ventas', value: '+12,234', change: '+19%', type: 'sales' },
    { label: 'Actividad', value: '+573', change: '+201 desde ayer', type: 'activity' },
  ],
  analytics: [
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
};

const MESSAGES = [
  { id: 1, sender: 'Ana García', avatar: 'https://picsum.photos/201', content: '¿Podemos revisar los reportes de Q3 mañana?', time: '10:30 AM', unread: true },
  { id: 2, sender: 'Carlos López', avatar: 'https://picsum.photos/202', content: 'Te envié los archivos adjuntos que pediste.', time: '09:15 AM', unread: true },
  { id: 3, sender: 'Equipo de Diseño', avatar: 'https://picsum.photos/203', content: 'Nuevos mockups listos para revisión.', time: 'Ayer', unread: false },
  { id: 4, sender: 'Marta Díaz', avatar: 'https://picsum.photos/204', content: 'Gracias por la ayuda con la integración.', time: 'Ayer', unread: false },
];

const NOTIFICATIONS = [
  { id: 1, title: "Nuevo Inicio de Sesión", message: "Detectamos un inicio de sesión desde un nuevo dispositivo.", time: "Hace 5 min", read: false, type: 'warning' },
  { id: 2, title: "Meta Alcanzada", message: "Has alcanzado tu objetivo de ventas semanal.", time: "Hace 2 horas", read: false, type: 'success' },
  { id: 3, title: "Actualización del Sistema", message: "Lumina se actualizará esta noche a las 02:00 AM.", time: "Ayer", read: true, type: 'info' },
];

// --- Endpoints de la API ---

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simulación de delay de red
  setTimeout(() => {
    const user = USERS.find(u => u.username === username && u.password === password);
    
    if (user) {
      // Excluir password de la respuesta
      const { password, ...userWithoutPass } = user;
      res.json({ success: true, user: userWithoutPass });
    } else {
      res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }
  }, 1000);
});

// Obtener datos del Dashboard
app.get('/api/overview', (req, res) => {
  res.json(STATS.overview);
});

// Obtener datos de Analíticas
app.get('/api/analytics', (req, res) => {
  res.json({
    chart: STATS.analytics,
    traffic: STATS.traffic
  });
});

// Obtener Mensajes
app.get('/api/messages', (req, res) => {
  res.json(MESSAGES);
});

// Obtener Notificaciones
app.get('/api/notifications', (req, res) => {
  res.json(NOTIFICATIONS);
});

// Actualizar Perfil (Simulado)
app.put('/api/profile', (req, res) => {
  setTimeout(() => {
    res.json({ success: true, message: 'Perfil actualizado correctamente' });
  }, 1000);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Backend de Lumina ejecutándose en http://localhost:${PORT}`);
});