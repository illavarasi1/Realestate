'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FilterSidebar from '../../components/FilterSidebar';
import PropertyCard from '../../components/PropertyCard';
import Pagination from '../../components/Pagination';
import { SkeletonCard, EmptyState } from '../../components/Loader';
import { useProperties } from '../../hooks/useProperties';

function PropertiesContent() {
  const searchParams = useSearchParams();
  const initial = Object.fromEntries(searchParams.entries());
  const { properties, pagination, loading, search, changePage } = useProperties({ ...initial, limit:10 });

  return (
    <>
      <Navbar />
      <div className="page-header">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold">All Properties</h1>
          <p className="opacity-90 text-sm mt-1">{loading ? 'Searching…' : `Showing ${properties.length} of ${pagination.total} properties`}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <FilterSidebar filters={initial} onChange={search} />
        </div>
        <div className="md:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">{Array(6).fill(0).map((_,i)=><SkeletonCard key={i} />)}</div>
          ) : properties.length === 0 ? (
            <EmptyState icon="🔍" title="No properties found" desc="Try adjusting your filters" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {properties.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
          <Pagination pagination={pagination} onPageChange={changePage} />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default function PropertiesPage() {
  return <Suspense><PropertiesContent /></Suspense>;
}
