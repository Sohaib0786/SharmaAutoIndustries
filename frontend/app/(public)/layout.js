import { Navbar, Footer } from '@/components/layout/Navbar';

export default function PublicLayout({ children }) {

  return (
  <>
  <Navbar />
    <main>
       {children}
       </main>
       <Footer />
       
       </>);
}
