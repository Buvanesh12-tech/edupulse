
"use client";

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, DocumentData } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<DocumentData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      if (user) {
        setUser(user);
        
        // Check if user is a student
        let docRef = doc(db, 'students', user.uid);
        let docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserData({ ...docSnap.data(), role: 'student' });
          if (pathname.startsWith('/dashboard/student') || pathname === '/dashboard') {
             // allow
          } else if (!pathname.startsWith('/dashboard/student')) {
            // router.replace('/dashboard/student');
          }
        } else {
          // Check if user is a mentor
          docRef = doc(db, 'mentors', user.uid);
          docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData({ ...docSnap.data(), role: 'mentor' });
             if (pathname.startsWith('/dashboard')) {
                // allow
             } else {
                // router.replace('/dashboard');
             }
          } else {
             // Not found in students or mentors, could be admin or an error
             setUserData(null);
             // router.replace('/login');
          }
        }
      } else {
        setUser(null);
        setUserData(null);
        if (!['/login', '/register', '/'].some(p => pathname.startsWith(p))) {
            router.replace('/login');
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [pathname, router]);

  return { user, userData, loading };
}
