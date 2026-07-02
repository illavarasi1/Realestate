'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '../../../../components/Navbar';
import Footer from '../../../../components/Footer';
import PropertyForm from '../../../../components/PropertyForm';
import { Loader } from '../../../../components/Loader';
import { propertyService } from '../../../../services/property.service';

export default function EditPropertyPage() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    propertyService.getById(id).then(setProperty).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  return (
    <>
      <Navbar />
      <div className="page-header">
        <div className="max-w-4xl mx-auto"><h1 className="text-2xl font-bold">Edit Property</h1></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {loading ? <Loader /> : <PropertyForm existing={property} />}
      </div>
      <Footer />
    </>
  );
}
