const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; 

app.use(cors()); 
app.use(express.json()); 

// Diz ao Express para entregar os arquivos estáticos (HTML, CSS, JS do front)
app.use(express.static(__dirname)); 

// Banco de dados simulado com hash Bcrypt
const usersDB = [
    { 
        email: 'admin@jatalis.com', 
        passwordHash: '$2b$10$7Z2ZgXwN3q9f3lGfGq7gO.uU9TfB/Y3zCshG8Xh7Z03V67g1X2mU6' // Senha original: Admin123!
    }
];

// Rota principal para servir o arquivo HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota de Login Corrigida e Finalizada
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // 1. Validação básica de campos vazios
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'E-mail e senha são obrigatórios.' });
    }

    try {
        // 2. Procura o usuário no banco de dados simulado
        const user = usersDB.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user) {
            // Mensagem genérica por motivos de segurança (evita enumeração de usuários)
            return res.status(401).json({ success: false, message: 'E-mail ou senha inválidos.' });
        }

        // 3. Compara a senha enviada com o hash salvo
        const passwordMatch = await bcrypt.compare(password, user.passwordHash);

        if (passwordMatch) {
            return res.json({ success: true, message: 'Login realizado com sucesso!' });
        } else {
            return res.status(401).json({ success: false, message: 'E-mail ou senha inválidos.' });
        }

    } catch (error) {
        console.error('Erro no servidor:', error);
        return res.status(500).json({ success: false, message: 'Erro interno no servidor.' });
    }
});

// Inicializa o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando com segurança na porta ${PORT}`);
});