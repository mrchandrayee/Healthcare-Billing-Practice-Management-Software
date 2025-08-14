'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '../contexts/AuthContext';
import { Toaster } from 'sonner';
import "./globals.css";
import { useState } from 'react';
import { CONFIG } from '../config-global';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  }));

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>{CONFIG.site.name}</title>
        <meta name="description" content={`${CONFIG.site.name} - Healthcare practice management system`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-background font-primary antialiased">
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <div id="__next">
              {children}
            </div>
            <Toaster 
              position="top-right"
              toastOptions={{
                style: {
                  background: 'white',
                  border: '1px solid hsl(var(--border))',
                  color: 'hsl(var(--foreground))',
                },
              }}
            />
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
