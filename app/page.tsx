export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-600">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white">
          AgendaDrive
        </h1>

        <p className="mt-4 text-xl text-blue-100">
          Todo el control de tu escuela de manejo, en un solo lugar.
        </p>

        <button className="mt-10 rounded-xl bg-white px-8 py-3 text-lg font-semibold text-blue-600 hover:bg-gray-100 transition">
          Iniciar sesión
        </button>
      </div>
    </main>
  );
}