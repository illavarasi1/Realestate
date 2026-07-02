'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '../../../components/admin/AdminLayout';
import { getImageUrl } from '../../../services/api';
import api from '../../../services/api';
import { Loader } from '../../../components/Loader';

function fmt(p) {
  if (p >= 10000000) return `₹${(p/10000000).toFixed(1)} Cr`;
  if (p >= 100000) return `₹${(p/100000).toFixed(1)} L`;
  return `₹${p?.toLocaleString('en-IN')}`;
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard').then(res => setData(res.data.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="Dashboard">
      {loading || !data ? <Loader /> : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { l:'Total Users', v:data.totalUsers, icon:'👥', href:'/admin/users' },
              { l:'Total Properties', v:data.totalProperties, icon:'🏠', href:'/admin/properties' },
              { l:'Total Inquiries', v:data.totalInquiries, icon:'📩', href:'/admin/inquiries' },
            ].map(s => (
              <Link key={s.l} href={s.href}>
                <div className="card p-6 flex items-center gap-4 hover:shadow-md transition cursor-pointer">
                  <span className="text-3xl">{s.icon}</span>
                  <div><p className="text-2xl font-bold text-gray-800">{s.v}</p><p className="text-sm text-gray-500">{s.l}</p></div>
                </div>
              </Link>
            ))}
          </div>

          <div className="card">
            <div className="card-header">Recent Properties</div>
            <table className="table">
              <thead><tr><th>Title</th><th>City</th><th>Price</th><th>Owner</th></tr></thead>
              <tbody>
                {data.recentProperties.map(p => (
                  <tr key={p.id}>
                    <td><Link href={`/properties/${p.id}`} className="font-medium" style={{ color:'#2962ff' }}>{p.title}</Link></td>
                    <td>{p.city}</td><td className="font-semibold" style={{ color:'#2962ff' }}>{fmt(p.price)}</td><td>{p.owner_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
