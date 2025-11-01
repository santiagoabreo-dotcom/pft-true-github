// Página principal - ASUR (Asociación de Sordos del Uruguay)
// Proyecto Final de Tecnicatura - UTEC

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50">
      {/* Header simple */}
      <header className="bg-white shadow-sm p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">ASUR</h1>
          <nav className="space-x-4">
            <a href="#" className="text-gray-600 hover:text-blue-600">Inicio</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Eventos</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-4xl mx-auto p-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Asociación de Sordos del Uruguay
          </h2>
          <p className="text-xl text-gray-600">
            Bienvenidos a nuestra plataforma digital
          </p>
        </div>

        {/* Secciones simples */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">📅 Eventos</h3>
            <p className="text-gray-600">
              Consulta nuestros próximos eventos y actividades
            </p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Ver eventos
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-3 text-green-600">👥 Comunidad</h3>
            <p className="text-gray-600">
              Conecta con otros miembros de la comunidad
            </p>
            <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Conocer más
            </button>
          </div>
        </div>

        {/* Acceso al dashboard */}
        <div className="text-center mb-8">
          <div className="bg-white p-6 rounded-lg shadow max-w-md mx-auto">
            <h3 className="text-xl font-semibold mb-3 text-purple-600">🏢 Dashboard</h3>
            <p className="text-gray-600 mb-4">
              Accede al panel de administración
            </p>
            <a 
              href="/dashboard" 
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Ir al Dashboard
            </a>
          </div>
        </div>

        {/* Footer simple */}
        <footer className="text-center text-gray-500">
          <p>Proyecto Final de Tecnicatura - UTEC 2025</p>
        </footer>
      </main>
    </div>
  );
}
