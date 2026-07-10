import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import AuthModal from '@/features/auth/AuthModal';

export type LayoutContext = { openAuth: () => void };

function Layout() {
    const [isAuthOpen, setIsAuthOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background text-white">
            <Header onLoginClick={() => setIsAuthOpen(true)} />
            <main className="mx-auto max-w-7xl px-6 py-5">
                <Outlet context={{ openAuth: () => setIsAuthOpen(true) } satisfies LayoutContext} />
            </main>
            <AuthModal open={isAuthOpen} onOpenChange={setIsAuthOpen} />
        </div>
    );
}

export default Layout;