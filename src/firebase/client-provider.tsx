'use client';

import React, { ReactNode, useMemo } from 'react';
import { FirebaseProvider } from './provider';
import { initializeFirebase } from './index';

/**
 * FirebaseClientProvider handles the initialization of Firebase on the client.
 * It ensures that initializeFirebase is only called once and provides the 
 * instances to the rest of the application.
 */
export const FirebaseClientProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  // Memoize the initialization so it only happens once per client-side mount
  const { firebaseApp, firestore, auth } = useMemo(() => initializeFirebase(), []);

  return (
    <FirebaseProvider firebaseApp={firebaseApp} firestore={firestore} auth={auth}>
      {children}
    </FirebaseProvider>
  );
};
