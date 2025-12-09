export enum ViewState {
  HOME = 'Inicio',
  ANALYTICS = 'Estadísticas',
  MESSAGES = 'Mensajes',
  NOTIFICATIONS = 'Notificaciones',
  PROFILE = 'Perfil',
  SETTINGS = 'Configuración',
}

export interface User {
  username: string;
  email: string;
  name: string;
  avatar: string;
  role: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Message {
  id: number;
  sender: string;
  avatar: string;
  content: string;
  time: string;
  unread: boolean;
}
