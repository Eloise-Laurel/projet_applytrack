import express from 'express';
import { register, login, registerCompany, listCompagny, detailsCompagny, updateCompagny, removeCompagny, createContact, detailsContact, removeContact, createInteraction, detailsInteraction } from './handlers/handle.js';
import { authentificationMiddleware } from './middlewares/authentification.js';
import cors from "cors";


const app = express();
const PORT = 3000;

app.use(cors());

app.use(express.json());

app.get('/profile', authentificationMiddleware, (req, res) => {
    res.json({ 
        message: "Route protégée", 
        user: req.user 
    });
});

// ADD a POST route for register
// Required schema: {username: string, password: string}
app.post('/register', register);

app.post('/login', login);

app.post('/companies', registerCompany);
app.get('/companies', authentificationMiddleware, listCompagny);
app.get('/companies/:id', authentificationMiddleware, detailsCompagny);
app.put('/companies/:id', authentificationMiddleware, updateCompagny);
app.delete('/companies/:id', authentificationMiddleware, removeCompagny);

app.post('/companies/:companyId/contacts', authentificationMiddleware, createContact);
app.get('/companies/:companyId/contacts', authentificationMiddleware, detailsContact);
app.delete('/companies/:companyId/contacts', authentificationMiddleware, removeContact);

app.post('/companies/:companyId/interactions', authentificationMiddleware, createInteraction);
app.get('/companies/:companyId/interactions', authentificationMiddleware, detailsInteraction);





app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);  // ✅ Afficher le PORT
});