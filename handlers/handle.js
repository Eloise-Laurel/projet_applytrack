import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../database/db.js';  // ✅ Import de db

// ✅ Convertir en handlers Express (req, res)
export const register = async (req, res) => {
    try {
        const { username, password } = req.body;  // ✅ Extraire du body

        if (!username || !password) {
            return res.status(400).json({ message: "Données invalides" });
        }

        const hashed = await bcrypt.hash(password, 10);

        db.query(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            [username, hashed],
            (err) => {
                if (err) {
                    return res.status(500).json({ message: err.sqlMessage });
                }

                res.status(201).json({ message: "Utilisateur créé avec succès" });
            }
        );
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;  // ✅ Extraire du body

        db.query(
            "SELECT * FROM users WHERE username = ?",
            [username],
            async (err, users) => {
                if (err) {
                    return res.status(500).json({ message: err.sqlMessage });
                }

                if (users.length === 0) {
                    return res.status(404).json({ message: "Utilisateur inconnu" });
                }

                const user = users[0];

                const match = await bcrypt.compare(password, user.password);

                if (!match) {
                    return res.status(401).json({ message: "Mot de passe incorrect" });
                }

                const token = jwt.sign(
                    { id: user.id, username: user.username },
                    "SECRET_TOKEN", // ⚠️ À mettre dans une variable d'environnement
                    { expiresIn: "2h" }
                );

                res.status(200).json({
                    token,
                    user: {
                        id: user.id,
                        username: user.username
                    }
                });
            }
        );
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const registerCompany = async (req, res) => {
    try {
        const userId = req.userId;
        const { name, address, postal_code } = req.body;  

            db.query('INSERT INTO compagnies (name, adress, city, postal_code, user_id) VALUES (?, ?, ?, ?, ?)',
            [name, address, "", postal_code, userId],  
            (err) => {
                if (err) {
                    return res.status(500).json({ message: err.sqlMessage });
                }

                res.status(201).json({ message: "Entreprise créée avec succès" });
            })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const listCompagny = async (req, res) => {
    db.query(
    `SELECT id ,name, adress, postal_code FROM compagnies WHERE user_id=?`,
    [req.userId],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows.map(row => ({
        ...row,
        address: row.adress
      })));
    }
  );
}

export const detailsCompagny = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM compagnies WHERE id = ?",
        [id],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ message: err.sqlMessage });
            }

            if (rows.length === 0) {
                return res.status(404).json({ message: "Entreprise non trouvée" });
            }

            res.json(rows[0]); }
    );
};

export const updateCompagny = (req, res) => {
  const { name, adress, city, postal_code } = req.body;

  db.query(
    `UPDATE compagnies
     SET name=?, adress=?, city=?, postal_code=?
     WHERE id=?`,
    [name, adress, city, postal_code, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Entreprise modifiée" });
    }
  );
};

export const removeCompagny = (req, res) => {
  db.query("DELETE FROM compagnies WHERE id=?", [req.params.id], () => {
    res.json({ message: "Entreprise supprimée" });
  });
};

export const createContact = (req, res) => {
  const { first_name, last_name, email, phone, job_title } = req.body;

  db.query(
    `INSERT INTO contacts (company_id, first_name, last_name, email, phone, job_title)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [req.params.company_id, first_name, last_name, email, phone, job_title],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({ id: result.insertId });
    }
  );
};

export const detailsContact = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM contacts WHERE id = ?",
        [id],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ message: err.sqlMessage });
            }

            if (rows.length === 0) {
                return res.status(404).json({ message: "Contact non trouvé" });
            }

            res.json(rows[0]); }
    );
};

export const removeContact = (req, res) => {
  db.query("DELETE FROM contacts WHERE id=?", [req.params.id], () => {
    res.json({ message: "Contact supprimé" });
  });
};

export const createInteraction = (req, res) => {
  const { date, type, description } = req.body;

  db.query(
    `INSERT INTO interactions (company_id, date, type, description)
     VALUES (?, ?, ?, ?)`,
    [req.params.company_id, date, type, description],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({ id: result.insertId });
    }
  );
};

export const detailsInteraction = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM interactions WHERE id = ?",
        [id],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ message: err.sqlMessage });
            }

            if (rows.length === 0) {
                return res.status(404).json({ message: "Contact non trouvé" });
            }

            res.json(rows[0]); }
    );
};