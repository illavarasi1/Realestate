'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { getImageUrl } from '../../services/api';
import { inquiryService } from '../../services/inquiry.service';
import { Loader, EmptyState } from '../../components/Loader';

export default function InquiriesPage() {
  const [tab, setTab] = useState('sent');
  const [sent, setSent] = useState([]);
  const [received, setReceived] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const fetchAll = () => {
    Promise.all([inquiryService.getMySent(), inquiryService.getReceived()])
      .then(([s,r]) => { setSent(s); setReceived(r); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };
  useEffect(() => { fetchAll(); }, []);

  const markStatus = async (id, status) => {
    await inquiryService.updateStatus(id, status);
    fetchAll();
  };

  const badgeClass = { pending:'badge-pending', read:'badge-read', replied:'badge-replied' };

  return (
    <>
      <Navbar />
      <div className="page-header">
        <div className="max-w-5xl mx-auto"><h1 className="text-2xl font-bold">My Inquiries</h1></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          <button onClick={()=>setTab('sent')} className={`btn ${tab==='sent' ? 'btn-primary' : 'btn-outline'}`}>Sent ({sent.length})</button>
          <button onClick={()=>setTab('received')} className={`btn ${tab==='received' ? 'btn-primary' : 'btn-outline'}`}>Received ({received.length})</button>
        </div>

        {loading ? <Loader /> : tab === 'sent' ? (
          sent.length === 0 ? <EmptyState icon="📩" title="No inquiries sent yet" /> : (
            <div className="space-y-4">
              {sent.map(i => (
                <div key={i.id} className="card p-5 flex gap-4">
                  <div className="w-24 h-20 bg-gray-100 rounded flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
                    {i.property_image ? <img src={getImageUrl(i.property_image)} alt="" className="w-full h-full object-cover" /> : '🏠'}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <Link href={`/properties/${i.property_id}`} className="font-bold hover:underline" style={{ color:'#2962ff' }}>{i.property_title}</Link>
                      <span className={`badge ${badgeClass[i.status]} capitalize`}>{i.status}</span>
                    </div>
                    <p className="text-gray-500 text-sm mb-2">📍 {i.city} • Owner: {i.owner_name}</p>
                    <p className="bg-gray-50 rounded p-3 text-sm text-gray-600">{i.message}</p>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          received.length === 0 ? <EmptyState icon="📬" title="No inquiries received yet" /> : (
            <div className="space-y-4">
              {received.map(i => (
                <div key={i.id} className="card overflow-hidden">
                  <div className="p-5 flex justify-between items-center cursor-pointer" onClick={()=>setExpanded(expanded===i.id?null:i.id)}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0" style={{ background:'#2962ff' }}>{i.sender_name?.charAt(0)}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-800">{i.sender_name}</span>
                          <span className={`badge ${badgeClass[i.status]} capitalize`}>{i.status}</span>
                        </div>
                        <p className="text-xs text-gray-400">{i.property_title}</p>
                      </div>
                    </div>
                    <button className="btn btn-outline btn-sm">View</button>
                  </div>
                  {expanded === i.id && (
                    <div className="border-t bg-gray-50 p-5 space-y-3">
                      <p className="text-sm"><strong>Email:</strong> {i.sender_email} &nbsp; <strong>Phone:</strong> {i.phone||'—'}</p>
                      <p className="bg-white border rounded p-3 text-sm">{i.message}</p>
                      <div className="flex gap-2">
                        {i.status==='pending' && <button onClick={()=>markStatus(i.id,'read')} className="btn btn-info btn-sm">Mark as Read</button>}
                        {i.status!=='replied' && <button onClick={()=>markStatus(i.id,'replied')} className="btn btn-success btn-sm">Mark as Replied</button>}
                        <a href={`mailto:${i.sender_email}`} className="btn btn-primary btn-sm">Reply via Email</a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        )}
      </div>
      <Footer />
    </>
  );
}
