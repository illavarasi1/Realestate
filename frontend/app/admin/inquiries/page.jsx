'use client';
import { useEffect, useState } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import api from '../../../services/api';
import { Loader } from '../../../components/Loader';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInq = () => api.get('/admin/inquiries').then(res => setInquiries(res.data.data)).catch(console.error).finally(() => setLoading(false));
  useEffect(() => { fetchInq(); }, []);

  const del = async (id) => { if (!confirm('Delete inquiry?')) return; await api.delete(`/admin/inquiries/${id}`); fetchInq(); };

  const badgeClass = { pending:'badge-pending', read:'badge-read', replied:'badge-replied' };

  return (
    <AdminLayout title="Inquiries">
      {loading ? <Loader /> : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead><tr><th>Property</th><th>Sender</th><th>Owner</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {inquiries.map(i => (
                <tr key={i.id}>
                  <td className="font-medium">{i.property_title}</td>
                  <td>{i.sender_name}<br/><span className="text-xs text-gray-400">{i.sender_email}</span></td>
                  <td>{i.owner_name}</td>
                  <td><span className={`badge ${badgeClass[i.status]} capitalize`}>{i.status}</span></td>
                  <td className="text-xs text-gray-400">{new Date(i.created_at).toLocaleDateString('en-IN')}</td>
                  <td><button onClick={()=>del(i.id)} className="btn btn-danger btn-sm">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
