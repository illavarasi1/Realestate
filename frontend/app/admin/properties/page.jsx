'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminLayout from '../../../components/admin/AdminLayout';
import api from '../../../services/api';
import { Loader } from '../../../components/Loader';

function fmt(p) {
  if (p >= 10000000) return `₹${(p/10000000).toFixed(1)} Cr`;
  if (p >= 100000) return `₹${(p/100000).toFixed(1)} L`;
  return `₹${p?.toLocaleString('en-IN')}`;
}

export default function AdminPropertiesPage() {
  const [props, setProps] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProps = () => api.get('/admin/properties').then(res => setProps(res.data.data)).catch(console.error).finally(() => setLoading(false));
  useEffect(() => { fetchProps(); }, []);

  const del = async (id) => { if (!confirm('Delete property?')) return; await api.delete(`/properties/${id}`); fetchProps(); };

  return (
    <AdminLayout title="Properties">
      {loading ? <Loader /> : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead><tr><th>Title</th><th>Owner</th><th>City</th><th>Type</th><th>Price</th><th>Actions</th></tr></thead>
            <tbody>
              {props.map(p => (
                <tr key={p.id}>
                  <td><Link href={`/properties/${p.id}`} className="font-medium" style={{ color:'#2962ff' }}>{p.title}</Link></td>
                  <td>{p.owner_name}</td><td>{p.city}</td>
                  <td><span className="badge badge-primary">{p.property_type}</span></td>
                  <td className="font-semibold" style={{ color:'#2962ff' }}>{fmt(p.price)}</td>
                  <td><button onClick={()=>del(p.id)} className="btn btn-danger btn-sm">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
