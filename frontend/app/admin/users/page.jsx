'use client';
import { useEffect, useState } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import api from '../../../services/api';
import { Loader } from '../../../components/Loader';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => api.get('/admin/users').then(res => setUsers(res.data.data)).catch(console.error).finally(() => setLoading(false));
  useEffect(() => { fetchUsers(); }, []);

  const toggleUser = async (id) => { await api.patch(`/admin/users/${id}/toggle`); fetchUsers(); };
  const deleteUser = async (id) => { if (!confirm('Delete this user?')) return; await api.delete(`/admin/users/${id}`); fetchUsers(); };

  return (
    <AdminLayout title="Users">
      {loading ? <Loader /> : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Properties</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td className="font-medium">{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone||'—'}</td>
                  <td><span className="badge badge-primary capitalize">{u.role}</span></td>
                  <td><span className={`badge ${u.is_active ? 'badge-success' : 'badge-danger'}`}>{u.is_active ? 'Active' : 'Blocked'}</span></td>
                  <td>{u.property_count}</td>
                  <td>
                    <button onClick={()=>toggleUser(u.id)} className="btn btn-warning btn-sm mr-1">{u.is_active ? 'Block' : 'Unblock'}</button>
                    <button onClick={()=>deleteUser(u.id)} className="btn btn-danger btn-sm">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
