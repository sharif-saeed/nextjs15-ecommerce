"use client"

import '../styles/globals.css';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Spinner from '@/components/Spinner';
import { CartProvider } from '@/contexts/CartContex';
import {SessionProvider} from 'next-auth/react';
import { Suspense } from 'react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <CartProvider>
              <Header />
                <Suspense fallback={<Spinner/>}>
                  <main className="main-content">{children}</main>              
                </Suspense>
              <Footer />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
