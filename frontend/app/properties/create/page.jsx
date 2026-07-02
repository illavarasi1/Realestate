import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import PropertyForm from '../../../components/PropertyForm';

export const metadata = { title: 'Add Property | RealEstate' };

export default function CreatePropertyPage() {
  return (
    <>
      <Navbar />
      <div className="page-header">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold">Add Property</h1>
          <p className="opacity-90 text-sm mt-1">List your property and reach thousands of buyers</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <PropertyForm />
      </div>
      <Footer />
    </>
  );
}
