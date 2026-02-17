import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAT_RU_I4HpTYcgpC_fGvJHgRr4F1dv8q8",
  authDomain: "athlyze-b1a39.firebaseapp.com",
  projectId: "athlyze-b1a39",
  storageBucket: "athlyze-b1a39.firebasestorage.app",
  messagingSenderId: "1014695408851",
  appId: "1:1014695408851:web:f84d1a32b6a90dbb879026",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore with modern persistent cache and multi-tab support
// Initialize Firestore with a persistent local cache when possible. Some browsers
// or environments may not support the required IndexedDB features or may have
// another tab already owning persistence; in those cases fall back to an
// in-memory Firestore instance to avoid crashing the app.
let _db: ReturnType<typeof initializeFirestore>;
try {
  if (typeof window !== "undefined" && typeof (window as any).indexedDB !== "undefined") {
    try {
      // Prefer multi-tab manager for synchronized persistence across tabs
      _db = initializeFirestore(app, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      });
    } catch (err) {
      console.warn(
        "persistentLocalCache with multi-tab manager failed, retrying without tab manager:",
        err
      );
      // Retry without tab manager (single-tab local cache)
      try {
        _db = initializeFirestore(app, {
          localCache: persistentLocalCache(),
        });
      } catch (err2) {
        console.warn(
          "persistentLocalCache without tab manager failed, falling back to memory cache:",
          err2
        );
        _db = initializeFirestore(app, {});
      }
    }
  } else {
    // Not a browser environment (SSR or indexedDB not available)
    _db = initializeFirestore(app, {});
  }
} catch (finalErr) {
  console.warn(
    "Could not initialize persistent Firestore cache, using in-memory instance:",
    finalErr
  );
  _db = initializeFirestore(app, {});
}

export const db = _db;

// Initialize Firebase Storage
export const storage = getStorage(app);
