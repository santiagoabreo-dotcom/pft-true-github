// Dashboard principal ASUR - Solo estructura
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faCalendarAlt, faBuilding } from '@fortawesome/free-solid-svg-icons';

export default function Dashboard() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard ASUR</h1>
        <p className="text-gray-600">Sistema de Gestión - Asociación de Sordos del Uruguay</p>
      </div>

      {/* Resumen de módulos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FontAwesomeIcon icon={faUsers} className="text-blue-600 w-6 h-6 mr-3" />
            <h3 className="text-lg font-semibold text-gray-700">Usuarios</h3>
          </div>
          <p className="text-2xl font-bold text-blue-600">--</p>
          <p className="text-sm text-gray-500">Próximamente</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FontAwesomeIcon icon={faCalendarAlt} className="text-green-600 w-6 h-6 mr-3" />
            <h3 className="text-lg font-semibold text-gray-700">Actividades</h3>
          </div>
          <p className="text-2xl font-bold text-green-600">--</p>
          <p className="text-sm text-gray-500">Próximamente</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <FontAwesomeIcon icon={faBuilding} className="text-purple-600 w-6 h-6 mr-3" />
            <h3 className="text-lg font-semibold text-gray-700">Espacios</h3>
          </div>
          <p className="text-2xl font-bold text-purple-600">--</p>
          <p className="text-sm text-gray-500">Próximamente</p>
        </div>
      </div>
    </div>
  );
}