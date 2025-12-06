// public/scripts/app.js

// Importation de la référence à la base de données depuis firebase.js
import { db } from './firebase.js';

let currentUserRole = ''; // Sera 'admin' ou 'user'

// --- A. LOGIQUE DE CONNEXION ---
export function initLogin() {
    // Cette fonction sera appelée depuis index.html

    const adminUser = document.getElementById('admin-user');
    const adminPass = document.getElementById('admin-pass');
    const loginError = document.getElementById('login-error');

    // On utilise les valeurs par défaut pour faciliter le test
    const ADMIN_USER = "admin";
    const ADMIN_PASS = "admin123";

    window.simulateLogin = (role) => {
        if (role === 'user') {
            localStorage.setItem('userRole', 'user');
            window.location.href = 'dashboard.html';
        } else if (role === 'admin') {
            if (adminUser.value === ADMIN_USER && adminPass.value === ADMIN_PASS) {
                localStorage.setItem('userRole', 'admin');
                window.location.href = 'dashboard.html';
            } else {
                loginError.style.display = 'block';
            }
        }
    }
}

// --- B. INITIALISATION DU DASHBOARD ---
export function initDashboard() {
    currentUserRole = localStorage.getItem('userRole');
    if (!currentUserRole) {
        // Sécurité : si pas de rôle, on redirige vers le login
        window.location.href = 'index.html';
        return;
    }
    
    // 1. Mise à jour de l'interface selon le rôle
    updateInterfaceByRole();

    // 2. Initialisation des gestionnaires de navigation (par exemple, au clic sur les boutons du menu)
    setupNavigation();

    // 3. Charger les données au démarrage
    loadChantiers();
    loadStock();
}

// --- C. GESTION DES RÔLES ET VUES ---
function updateInterfaceByRole() {
    const adminElements = document.querySelectorAll('.admin-only');
    const appTitle = document.getElementById('app-title');
    
    if (currentUserRole === 'admin') {
        adminElements.forEach(el => el.style.display = 'block');
        appTitle.textContent = "Gestion Stock CB - ADMIN";
    } else {
        adminElements.forEach(el => el.style.display = 'none');
        appTitle.textContent = "Gestion Stock CB - Utilisateur";
    }
    
    // Afficher la page d'accueil par défaut
    showPage('home');
}

// --- D. GESTION DE LA NAVIGATION ---
function setupNavigation() {
    window.showPage = (pageId) => {
        // Masquer toutes les pages
        document.querySelectorAll('#main-content > div').forEach(p => p.classList.add('hidden'));
        
        // Afficher la page demandée
        const targetPage = document.getElementById(`page-${pageId}`);
        if (targetPage) {
            targetPage.classList.remove('hidden');
        }

        // Charger les données spécifiques à la vue
        if (pageId === 'chantiers') renderChantiers();
        if (pageId === 'stock') loadAndRenderStock(); 
    };

    window.logout = () => {
        localStorage.removeItem('userRole');
        window.location.href = 'index.html';
    };
}

// --- E. EXEMPLES DE FONCTIONS FIREBASE ---

// Charger les chantiers (Exemple)
let currentChantiers = {}; 

function loadChantiers() {
    // Écouter les changements en temps réel (on)
    db.ref('chantiers').on('value', (snapshot) => {
        currentChantiers = snapshot.val() || {};
        renderChantiers(); 
        // Mettre à jour les listes déroulantes, etc.
    });
}

function renderChantiers() {
    // Logique pour afficher les chantiers dans le tableau de la page 'chantiers'
    // ... à compléter ...
}

// Ajouter un chantier (Exemple ADMIN)
window.addChantier = (name) => {
    if (currentUserRole === 'admin' && name) {
        // Ajouter un nouveau chantier avec une clé unique générée par push()
        db.ref('chantiers').push(name) 
          .then(() => alert("Chantier ajouté !"))
          .catch(error => console.error("Erreur Firebase:", error));
    }
};

// ... autres fonctions pour le stock et les transferts à compléter ...

let currentStock = {};

function loadStock() {
    // Écouter le stock
    db.ref('stock').on('value', (snapshot) => {
        currentStock = snapshot.val() || {};
        loadAndRenderStock(); 
    });
}

function loadAndRenderStock() {
    // Logique pour afficher le stock, les filtres, etc.
    // ... à compléter ...
}

// On exporte uniquement les fonctions initiales
// Pour index.html: 
if (document.getElementById('login-screen')) {
    initLogin();
}
// Pour dashboard.html:
if (document.getElementById('app-screen')) {
    initDashboard();
}