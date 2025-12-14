import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "apply_track",
  port: 3307  // ⚠️ Vérifie que c'est bien 3306 et non 307
});

db.connect((err) => {
  if (err) console.log("Erreur de connexion :", err);
  else console.log("Connecté à MariaDB !");
});

export default db;  // ✅ IMPORTANT : export default, PAS module.exports