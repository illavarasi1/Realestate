import './globals.css';
import { AuthProvider } from '../hooks/useAuth';

export const metadata = {
  title: 'RealEstate – Find Your Dream Property',
  description: 'Buy, Rent and Sell properties across India. Browse thousands of verified listings.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
