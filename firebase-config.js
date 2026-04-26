// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Your web app's Firebase configuration
// MOCK CONFIGURATION - Replace with real keys for full deployment
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-project.firebaseapp.com",
  projectId: "mock-project",
  storageBucket: "mock-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Initialize Firebase only if the user wants real connectivity.
// Wrapped in try/catch to ensure the app doesn't break if keys are invalid.
let db;
try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    console.log("Firebase initialized.");
} catch (e) {
    console.warn("Firebase could not be initialized (likely using mock keys). Falling back to local logging.", e);
}

// Global function exposed for app.js to use
window.saveToFirestore = async (userData) => {
    if (!db) {
        console.log("Mock Firestore Save: ", userData);
        return;
    }
    
    try {
        const docRef = await addDoc(collection(db, "userSessions"), {
            ...userData,
            timestamp: new Date()
        });
        console.log("Document written with ID: ", docRef.id);
    } catch (e) {
        console.error("Error adding document: ", e);
    }
};
