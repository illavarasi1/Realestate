'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../hooks/useAuth';
import Input from '../../../components/Input';
import Button from '../../../components/Button';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role !== 'admin') { setError('Access denied. Admin credentials required.'); return; }
      router.push('/admin/dashboard');
    } catch { setError('Invalid credentials'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background:'#3a4352' }}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🛡️</div>
          <h1 className="text-xl font-bold text-gray-800">Admin Login</h1>
          <p className="text-gray-500 text-sm">RealEstate Administration Panel</p>
        </div>
        {error && <div className="alert alert-danger mb-4">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <Input label="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          <Input label="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
          <Button type="submit" disabled={loading} className="w-full">{loading ? 'Signing in…' : 'Sign In'}</Button>
        </form>
        <p className="text-center text-sm text-gray-400 mt-6"><Link href="/" className="hover:text-gray-700">← Back to Home</Link></p>
      </div>
    </div>
  );
}
