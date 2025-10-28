// Sidebar con módulos del proyecto ASUR
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChartLine, 
  faUsers, 
  faUserTag, 
  faCogs, 
  faClipboardList, 
  faCalendarAlt, 
  faBuilding 
} from '@fortawesome/free-solid-svg-icons';

const menuItems = [
  { name: 'Dashboard', icon: faChartLine },
  { name: 'Gestión de Usuarios', icon: faUsers },
  { name: 'Gestión de Perfiles', icon: faUserTag },
  { name: 'Gestión de Funcionalidades', icon: faCogs },
  { name: 'Auditoría', icon: faClipboardList },
  { name: 'Gestión de Actividades', icon: faCalendarAlt },
  { name: 'Gestión de Espacios', icon: faBuilding },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Logo ASUR */}
      <div className="p-6 border-b border-gray-700">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2">
            <span className="text-white font-bold text-lg">ASUR</span>
          </div>
          <p className="text-sm text-gray-300">Sistema de Gestión</p>
        </div>
      </div>

      {/* Menú de módulos */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item) => (
          <div
            key={item.name}
            className="flex items-center px-4 py-3 hover:bg-gray-700 cursor-pointer transition-colors"
          >
            <FontAwesomeIcon icon={item.icon} className="mr-3 w-4 h-4" />
            <span className="text-sm">{item.name}</span>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700">
        <p className="text-xs text-gray-400 text-center">
          Proyecto Final - UTEC 2025
        </p>
      </div>
    </div>
  );
}