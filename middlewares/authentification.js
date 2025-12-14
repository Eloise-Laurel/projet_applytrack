import jwt from 'jsonwebtoken';

const JWT_SECRET = "SECRET_TOKEN"; // ⚠️ À mettre dans .env plus tard

export const authentificationMiddleware = (req, res, next) => {

    const token = req.headers['x-api-key'];
    
    if (!token) {
        return res.status(401).json({ message: "Token requis" });
    }

    try {
        // Vérifier et décoder le token
        const decoded = jwt.verify(token, JWT_SECRET);
        console.log('Token décodé:', decoded);

        // Ajouter les infos utilisateur à la requête
        req.userId = decoded.id;
        
        next();
    } catch (err) {
        console.error('Erreur JWT:', err.message);
        return res.status(401).json({ message: "Token invalide ou expiré" });
    }
};