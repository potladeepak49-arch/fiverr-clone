'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from './ui/button';

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const checkAuth = () => {
    // This effect runs only on the client, preventing hydration mismatch
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    checkAuth();
    
    window.addEventListener('storage', checkAuth);

    return () => {
        window.removeEventListener('storage', checkAuth);
    }
  }, []);

  const handleInteraction = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isLoggedIn) {
      e.preventDefault();
      e.stopPropagation();
      setShowDialog(true);
    }
  };

  const handleClose = () => {
    setShowDialog(false);
  };

  const handleLogin = () => {
    router.push('/login');
  };

  const handleSignup = () => {
    router.push('/signup');
  };

  return (
    <>
      <div onClickCapture={handleInteraction}>
        {children}
      </div>
      <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Authentication Required</AlertDialogTitle>
            <AlertDialogDescription>
              Please log in or create an account to continue.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={handleClose}>Cancel</Button>
            <Button variant="secondary" onClick={handleSignup}>Sign Up</Button>
            <Button onClick={handleLogin}>Login</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
