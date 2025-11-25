// src/app/data/page.js
import prisma from '@/lib/prisma';  // This is the key fix

async function getData() {
  try {
    const [categories, businesses, cities] = await Promise.all([
      prisma.bussinesscategories_tbl.findMany(),
      prisma.bussiness_tbl.findMany(),
      prisma.cities_tbl.findMany(),
    ]);

    return { categories, businesses, cities };
  } catch (error) {
    console.error('Database query error:', error);
    return { categories: [], businesses: [], cities: [], error: error.message };
  }
}

export default async function DataPage() {
  const { categories, businesses, cities, error } = await getData();

  if (error) {
    return (
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold text-red-600">Database Connection Failed</h1>
        <pre className="bg-red-100 p-4 rounded mt-4">{error}</pre>
        <p className="mt-4">Check if XAMPP MySQL is running and DATABASE_URL is correct in .env</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">JustDial Database Data</h1>

      {/* Business Categories */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Business Categories ({categories.length})</h2>
        {categories.length === 0 ? (
          <p>No data in businesscategories_tbl</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  {/* Update these headers based on your actual columns */}
                  <th className="py-2 px-4 border">ID</th>
                  <th className="py-2 px-4 border">Name</th>
                  {/* Add more columns as per your table */}
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id}>
                    <td className="py-2 px-4 border">{cat.id}</td>
                    <td className="py-2 px-4 border">{cat.name || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Repeat similar blocks for businesses_tbl and cities_tbl */}
      {/* I'll give you one more as example */}

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Businesses ({businesses.length})</h2>
        {businesses.length === 0 ? (
          <p>No data in businesses_tbl</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 border">ID</th>
                  <th className="py-2 px-4 border">Name</th>
                  <th className="py-2 px-4 border">Category ID</th>
                  <th className="py-2 px-4 border">City ID</th>
                </tr>
              </thead>
              <tbody>
                {businesses.map((bus) => (
                  <tr key={bus.id}>
                    <td className="py-2 px-4 border">{bus.id}</td>
                    <td className="py-2 px-4 border">{bus.name || '—'}</td>
                    <td className="py-2 px-4 border">{bus.category_id || '—'}</td>
                    <td className="py-2 px-4 border">{bus.city_id || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Cities */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Cities ({cities.length})</h2>
        {cities.length === 0 ? (
          <p>No data in cities_tbl</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 border">ID    </th>
                  <th className="py-2 px-4 border">City Name</th>
                </tr>
              </thead>
              <tbody>
                {cities.map((city) => (
                  <tr key={city.id}>
                    <td className="py-2 px-4 border">{city.id}</td>
                    <td className="py-2 px-4 border">{city.name || city.city_name || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}