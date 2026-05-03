import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAfmO19-VN3AOOU1gOjfxWn8Fmx3FS9Lww",
  authDomain: "preloadtest-d4540.firebaseapp.com",
  projectId: "preloadtest-d4540",
  storageBucket: "preloadtest-d4540.firebasestorage.app",
  messagingSenderId: "947387403915",
  appId: "1:947387403915:web:e577eb95db90be5fb30e8e",
  measurementId: "G-RT9896T4SG"
};

// Initialize Firebase only if it hasn't been initialized yet
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };
