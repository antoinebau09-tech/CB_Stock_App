// public/scripts/firebase.js

// ⚠️ REMPLACEZ TOUTES LES VALEURS PAR VOTRE CONFIGURATION FIREBASE RÉELLE ⚠️
const firebaseConfig = {
  apiKey: "AIzaSyASvVHX2J6OX3EpGa2JzDAzXmFmh0Cr6NM",
  authDomain: "cbconstruction-4d3b9.firebaseapp.com",
  projectId: "cbconstruction-4d3b9",
  storageBucket: "cbconstruction-4d3b9.firebasestorage.app",
  messagingSenderId: "898654115612",
  appId: "1:898654115612:web:b00d1cec347b9cf4ad8cd9",
  measurementId: "G-M20Y23REK1"
};
// --------------------------------------------------------------------------

// 1. Initialiser Firebase
firebase.initializeApp(firebaseConfig);

// 2. Références à la base de données
// 'db' sera notre point d'entrée pour lire et écrire les données
export const db = firebase.database();

// 3. Fonctions d'aide pour lire et écrire dans la base de données
// Par exemple, pour lire tous les chantiers : db.ref('chantiers').once('value')

// Remarque: Les fonctions CRUD (Create, Read, Update, Delete) seront dans app.js