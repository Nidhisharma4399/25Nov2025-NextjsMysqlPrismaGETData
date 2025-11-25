// src/app/data/page.js
import prisma from '@/lib/prisma';
import Bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

async function getData() {
  const [categories, businesses, cities] = await Promise.all([
    prisma.bussiness_tbl.findMany(),
    prisma.bussinesscategories_tbl.findMany(),
    prisma.cities_tbl.findMany(),
  ]);
  return { categories, businesses, cities };
}

export default async function DataPage() {
  const { categories, businesses, cities } = await getData();

  // Helper to render any table dynamically
  const DataTable = ({ data, title }) => {
    if (!data || data.length === 0) return <p className="text-gray-400">No data</p>;

    const columns = Object.keys(data[0]);

    return (
    <div className="mb-5 table-responsive">
        <h2 className="fs-2 fw-bold mb-4 text-warning">
            {title} ({data.length} rows)
        </h2>

        <div className="bg-dark rounded shadow-lg overflow-hidden">
            <table className="table table-dark table-hover table-striped align-middle mb-0">
            <thead className="bg-primary bg-gradient">
                <tr>
                {columns.map((col) => (
                    <th key={col} className="text-uppercase fw-bold">
                    {col}
                    </th>
                ))}
                </tr>
            </thead>
            <tbody className="">
                {data.map((row, i) => (
                <tr key={i}>
                    {columns.map((col) => (
                    <td key={col} className="">
                        {row[col] !== null && row[col] !== undefined ? String(row[col]) : "—"}
                    </td>
                    ))}
                </tr>
                ))}
            </tbody>
            </table>
        </div>
    </div>

    );
  };

  return (
   <div className="min-vh-100 bg-black text-white p-5">
        <h1 className="display-3 fw-bold text-center mb-5">
            <span className="bg-gradient">
            JustDial_DB — Complete Raw Tables
            </span>
        </h1>
        <DataTable data={categories} title="businesscategories_tbl" />
        <DataTable data={businesses} title="businesses_tbl" />
        <DataTable data={cities} title="cities_tbl" />
    </div>

  );
}