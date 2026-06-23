/**
 * GovAssist India - Firebase Configuration & Initialization
 */

const firebaseConfig = {
  apiKey: "AIzaSyChumgmpzb7T9kXo3C6HaqopKrbsmc-IKo",
  authDomain: "smartbuild-estimator-33aeb.firebaseapp.com",
  projectId: "smartbuild-estimator-33aeb",
  storageBucket: "smartbuild-estimator-33aeb.firebasestorage.app",
  messagingSenderId: "48516029568",
  appId: "1:48516029568:web:a9d2f11b3cf1c6ee0f1a65"
};

let auth;
let db;
let isFirebaseAvailable = false;

try {
  // Check if firebase script is loaded and configured
  if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    auth = firebase.auth();
    db = firebase.firestore();
    isFirebaseAvailable = true;
    console.log("Firebase initialized successfully in GovAssist India.");
  } else {
    console.warn("Firebase SDK not detected. Operating in mock mode.");
  }
} catch (error) {
  console.error("Failed to initialize Firebase:", error);
}

// Assign to window for global access
window.auth = auth;
window.db = db;
window.isFirebaseAvailable = isFirebaseAvailable;
