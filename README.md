# projet_applytrack

📦 API CRM – Gestion des entreprises, contacts et interactions

API REST développée avec Node.js, Express et MySQL, permettant :

l’authentification des utilisateurs
la gestion d’entreprises
la gestion des contacts liés aux entreprises
la gestion des interactions (appels, mails, rendez-vous…)

🚀 Installation

Installer les dépendances
npm install


Dépendances principales :

express

bcrypt

jsonwebtoken

cors

mysql2

Configuration de la base de données

Créer une base MySQL avec les tables suivantes (exemple simplifié) :

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(255)
);

CREATE TABLE compagnies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  adress VARCHAR(255),
  city VARCHAR(100),
  postal_code VARCHAR(20),
  user_id INT
);

CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(30),
  job_title VARCHAR(100)
);

CREATE TABLE interactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT,
  date DATE,
  type VARCHAR(50),
  description TEXT
);


Configurer la connexion MySQL dans database/db.js.

Lancer le serveur
node index.js


📍 Le serveur démarre sur :

http://localhost:3000

🔐 Authentification

L’API utilise JWT.
Le token doit être envoyé dans le header :

x-api-key: VOTRE_TOKEN

📚 Documentation des routes
🔑 Authentification
➤ Inscription
POST /register


Body :

{
  "username": "eloise",
  "password": "password123"
}


Réponse :

{
  "message": "Utilisateur créé avec succès"
}

➤ Connexion
POST /login


Body :

{
  "username": "eloise",
  "password": "password123"
}


Réponse :

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "user": {
    "id": 1,
    "username": "eloise"
  }
}

➤ Route protégée (test JWT)
GET /profile


Header :

x-api-key: TOKEN

🏢 Entreprises
➤ Créer une entreprise
POST /companies


Body :

{
  "name": "OpenAI",
  "address": "1 rue de l'IA",
  "postal_code": "75000"
}

➤ Lister les entreprises de l’utilisateur
GET /companies

➤ Détails d’une entreprise
GET /companies/:id

➤ Modifier une entreprise
PUT /companies/:id


Body :

{
  "name": "OpenAI France",
  "adress": "2 rue de l'IA",
  "city": "Paris",
  "postal_code": "75001"
}

➤ Supprimer une entreprise
DELETE /companies/:id

👤 Contacts
➤ Ajouter un contact à une entreprise
POST /companies/:companyId/contacts


Body :

{
  "first_name": "Jean",
  "last_name": "Dupont",
  "email": "jean.dupont@mail.com",
  "phone": "0600000000",
  "job_title": "Responsable RH"
}

➤ Détails d’un contact
GET /companies/:companyId/contacts

➤ Supprimer un contact
DELETE /companies/:companyId/contacts

📞 Interactions
➤ Créer une interaction
POST /companies/:companyId/interactions


Body :

{
  "date": "2025-01-10",
  "type": "appel",
  "description": "Premier contact téléphonique"
}

➤ Détails d’une interaction
GET /companies/:companyId/interactions

🧪 Exemples Postman / Thunder Client

À inclure dans le rendu :

✅ Capture Register

✅ Capture Login + Token

✅ Capture Route protégée

✅ Capture CRUD Entreprise

✅ Capture Ajout Contact

✅ Capture Ajout Interaction

📌 Astuce : montrer le header x-api-key dans Postman.

✅ Technologies utilisées

Node.js

Express.js

MySQL

JWT

Bcrypt

Postman / Thunder Client
