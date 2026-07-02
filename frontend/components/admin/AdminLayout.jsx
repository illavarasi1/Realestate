'use client';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { Loader } from '../Loader';

const navItems = [
  { href:'/admin/dashboard',  icon:'📊', label:'Dashboard' },
  { href:'/admin/users',      icon:'👥', label:'Users' },
  { href:'/admin/properties', icon:'🏠', label:'Properties' },
  { href:'/admin/inquiries',  icon:'📩', label:'Inquiries' },
];

export default function AdminLayout({ children, title }) {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => { if (!loading && (!user || user.role !== 'admin')) router.push('/admin/login'); }, [user, loading, router]);

  if (loading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader /></div>;

  return (
    <div className="flex min-h-screen" style={{ background:'#f4f5f7' }}>
      <aside className="w-60 flex flex-col fixed h-full z-10" style={{ background:'#3a4352' }}>
        <div className="px-5 py-5 border-b border-gray-600">
          <Link href="/" className="text-white font-bold text-lg flex items-center gap-2">🏠 RealEstate</Link>
          <p className="text-gray-400 text-xs mt-1">Admin Panel</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className={`sidebar-link ${pathname.startsWith(item.href) ? 'active' : ''}`}>
              <span>{item.icon}</span> {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-gray-600">
          <p className="text-gray-300 text-sm mb-2">👤 {user.name}</p>
          <button onClick={logout} className="text-red-300 hover:text-red-200 text-sm">🚪 Logout</button>
        </div>
      </aside>

      <div className="flex-1 ml-60">
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="font-semibold text-gray-700">{title}</h2>
          <span className="text-sm text-gray-500">{user.email}</span>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
