# AtelierCV - Plateforme Collaborative de Communication Visuelle

## 📋 Vue d'ensemble

**AtelierCV** est une plateforme web moderne conçue pour la classe de communication visuelle CVA1. Elle centralise les travaux des étudiants, facilite les critiques constructives et offre un espace de progression commune.

**Créée par Eudoxe Freeman**

---

## 🎨 Stack Technique

- **Frontend** : HTML5, Tailwind CSS
- **Backend** : Firebase (Authentication, Firestore, Storage)
- **Design** : Esthétique "Studio" - Fond Crème/Ivoire (#F6F1EB), Typographies Serif pour titres et Sans-serif pour le corps

---

## 🔐 Système d'Accès

### Login (index.html)
- **Champs** : "Nom complet" et "Mot de passe"
- **Mot de passe unique** : `CVA1 2026`
- **Sécurité** : Le nom complet est stocké en localStorage pour identifier les uploads
- **Message d'erreur** : "Accès réservé à la classe CVA1"

---

## 📁 Structure des Fichiers

```
AtelierCV/
├── index.html              # Page de connexion
├── profil.html             # Espace privé / Dashboard utilisateur
├── home.html               # Galerie publique et manifeste
├── gallery.html            # Galerie simple (optionnel)
├── firebase-config.js      # Configuration Firebase
└── README.md               # Ce fichier
```

---

## 🚀 Fonctionnalités Principales

### 1️⃣ Page de Connexion (index.html)
- Design épuré avec Tailwind CSS
- Stockage sécurisé du nom utilisateur en localStorage
- Redirection automatique vers le profil si déjà connecté

### 2️⃣ Profil Utilisateur (profil.html)
- **Header** : Affiche "Bonjour, [Nom]" avec bouton Déconnexion
- **Dashboard** : Bouton "Ajouter une réalisation"
  - Support des formats : JPG, PNG, PSD, ZIP
  - Titre et description obligatoires
  - Upload vers Firebase Storage
- **Gestion des projets** : 
  - Liste des projets personnels
  - Boutons Télécharger et Supprimer
  - Filtrage automatique par utilisateur

### 3️⃣ Galerie Publique (home.html)
- **Section Hero** : Grand cadre arrondi pour photo de classe
- **Manifeste** : Explication de la vision d'AtelierCV
- **Galerie interactive** :
  - Grille affichant les créations de tous les étudiants
  - Bouton "Télécharger" pour récupérer les fichiers originaux
  - Système de Like/Dislike
  - **Mode Annotation** : 
    - Cliquez sur une image pour placer un point (coordonnées x, y)
    - Ajoutez des commentaires précis
    - Les annotations sont sauvegardées dans Firestore

### 4️⃣ Footer
- Présent sur toutes les pages
- Mention : "Site créé par Eudoxe Freeman"

---

## 🔧 Installation et Configuration

### Étape 1 : Créer un projet Firebase

1. Accédez à [Firebase Console](https://console.firebase.google.com)
2. Cliquez sur "Créer un projet"
3. Nommez-le "AtelierCV"
4. Acceptez les conditions et créez le projet

### Étape 2 : Activer les services Firebase

#### Authentication
- Dans le menu gauche, sélectionnez "Authentication"
- Cliquez sur "Commencer"
- Pour cette démo, l'authentification est gérée via un mot de passe unique

#### Firestore
- Dans le menu gauche, sélectionnez "Firestore Database"
- Cliquez sur "Créer une base de données"
- Sélectionnez votre région (ex: `europe-west1`)
- Démarrez en mode test (à adapter pour la production)

#### Storage
- Dans le menu gauche, sélectionnez "Storage"
- Cliquez sur "Commencer"
- Acceptez les règles par défaut

### Étape 3 : Copier la configuration Firebase

1. Dans Firebase Console, accédez à Settings (⚙️)
2. Allez dans "Vos applications" → "Web"
3. Copiez la config Firebase
4. Remplacez les valeurs dans `firebase-config.js` et dans les balises `<script>` des fichiers HTML

### Étape 4 : Configurer les règles Firestore

Dans **Firestore** → **Rules**, remplacez le contenu par :

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{document=**} {
      allow read, write: if true;
    }
    match /annotations/{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Étape 5 : Configurer les règles Storage

Dans **Storage** → **Rules**, remplacez le contenu par :

```storage
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /projects/{allPaths=**} {
      allow read, write: if true;
    }
  }
}
```

### Étape 6 : Déployer les fichiers

Téléchargez les fichiers HTML sur un serveur web (Netlify, Firebase Hosting, Vercel, etc.) ou ouvrez `index.html` localement pour tester.

---

## 📱 Utilisation

### Pour les Étudiants

1. **Connexion** :
   - Entrez votre nom complet
   - Entrez le mot de passe : `CVA1 2026`

2. **Ajouter une création** (profil.html) :
   - Cliquez sur "Ajouter une réalisation"
   - Remplissez le titre et la description
   - Sélectionnez un fichier (JPG, PNG, PSD, ZIP)
   - Cliquez sur "Ajouter une réalisation"

3. **Consulter la galerie** (home.html) :
   - Visualisez toutes les créations de la classe
   - Cliquez sur "Télécharger" pour récupérer un fichier
   - Cliquez sur "❤️" pour aimer une création
   - Cliquez sur "Mode Annotation" pour laisser des commentaires précis

---

## 🔒 Sécurité

### Pour la production

Les règles actuelles permettent la lecture/écriture libre. Pour sécuriser :

1. Implémentez une vraie authentification (Firebase Auth)
2. Limitez les droits d'accès à chaque collection
3. Utilisez des rules de sécurité basées sur l'authentification

Exemple :
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{userId}/projects/{document=**} {
      allow read: if true;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

---

## 📊 Structure Firestore

### Collection `projects`
```json
{
  "title": "Affiche pour le festival",
  "description": "Une affiche colorée et dynamique",
  "fileUrl": "https://...",
  "fileName": "affiche.png",
  "uploader": "Jean Dupont",
  "timestamp": "2026-05-12T...",
  "storagePath": "projects/Jean Dupont/..."
}
```

### Collection `annotations`
```json
{
  "projectId": "docId",
  "author": "Marie Martin",
  "comment": "Beau travail! La couleur est géniale",
  "x": 45.5,
  "y": 62.3,
  "timestamp": "2026-05-12T..."
}
```

---

## 🎯 Améliorations Futures

- Système de commentaires en temps réel
- Filtrage par catégorie/type de projet
- Système de notation des projets
- Sauvegarde de brouillons
- Notifications pour les commentaires
- Historique des modifications
- Export en PDF des annotations

---

## 📞 Support

Pour toute question ou rapport de bug, contactez Eudoxe Freeman.

---

## 📄 Licence

Projet créé pour la classe CVA1 - Tous droits réservés.

---

**Dernière mise à jour** : 12 mai 2026
