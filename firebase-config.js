// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-project.firebaseapp.com",
  projectId: "mock-project",
  storageBucket: "mock-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Initialize Firebase only if the user wants real connectivity.
let db;
let auth;

try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    console.log("Firebase initialized.");
    
    signInAnonymously(auth)
        .then(() => console.log("Anonymous user authenticated"))
        .catch(() => console.log("Anonymous auth failed (mock mode)"));
} catch (e) {
    console.log("Firebase could not be initialized (likely using mock keys). Falling back to local logging.");
}

window.fetchLatestSession = async () => {
    console.log("Fetching latest session using ordered query");
    if (!db) return null;
    
    try {
        const q = query(
            collection(db, "sessions"),
            orderBy("createdAt", "desc"),
            limit(1)
        );
        const snapshot = await getDocs(q);
        const doc = snapshot.docs[0];
        
        return doc ? doc.data() : null;
    } catch (e) {
        console.log("Firestore read failed (mock mode)");
        return null;
    }
};

window.saveToFirestore = async (userData) => {
    if (!db) {
        console.log("Mock Firestore Save: ", userData);
        return;
    }
    
    try {
        const docRef = await addDoc(collection(db, "sessions"), {
            ...userData,
            userId: auth?.currentUser?.uid || 'anonymous',
            createdAt: serverTimestamp(),
            lastUpdated: new Date().toISOString(),
            source: "web-client",
            version: "v3"
        });
        console.log("Session stored in Firestore");
        console.log("Cloud sync complete");
    } catch (e) {
        console.log("Error adding document (mock mode)");
    }
};
