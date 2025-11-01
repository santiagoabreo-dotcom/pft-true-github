// Sidebar con módulos del proyecto ASUR
import Image from 'next/image';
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

interface MenuItem {
  name: string;
  icon: any;
  href: string;
}

const menuItems: MenuItem[] = [
  { name: 'Dashboard', icon: faChartLine, href: '/dashboard' },
  { name: 'Gestión de Usuarios', icon: faUsers, href: '/usuarios' },
  { name: 'Gestión de Perfiles', icon: faUserTag, href: '/perfiles' },
  { name: 'Gestión de Funcionalidades', icon: faCogs, href: '/funcionalidades' },
  { name: 'Auditoría', icon: faClipboardList, href: '/auditoria' },
  { name: 'Gestión de Actividades', icon: faCalendarAlt, href: '/actividades' },
  { name: 'Gestión de Espacios', icon: faBuilding, href: '/espacios' },
];

type Props = {
  isOpen?: boolean;
  onClose?: () => void;
};

export default function Sidebar({ isOpen = false, onClose }: Props) {
  return (
    <>
      {/* Sidebar container */}
      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 w-64 bg-gray-800 text-white flex flex-col transform transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
      {/* Logo ASUR */}
      <div className="p-6 border-b border-gray-700">
        <div className="text-center">
          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mx-auto mb-2 p-2">
            <Image 
              src="/asur-logo.png" 
              alt="ASUR Logo" 
              width={48} 
              height={48}
              className="object-contain"
            />
          </div>
          <p className="text-sm text-gray-300">Sistema de Gestión</p>
        </div>
      </div>

      {/* Menú de módulos */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="flex items-center px-4 py-3 hover:bg-gray-700 cursor-pointer transition-colors text-white no-underline"
          >
            <FontAwesomeIcon icon={item.icon} className="mr-3 w-4 h-4" />
            <span className="text-sm">{item.name}</span>
          </a>
        ))}
      </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700">
          <p className="text-xs text-gray-400 text-center">Proyecto Final - UTEC 2025</p>
        </div>
      </aside>
    </>
  );
}