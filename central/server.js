const express = require('express');
const path = require('path');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors('*'));
const PORT = 3000;

// Configurações dos microserviços
const services = {
    soma: { url: 'http://soma:3001/somar', port: 3001 },
    subtracao: { url: 'http://subtracao:3002/subtrair', port: 3002 },
    multiplicacao: { url: 'http://multiplicacao:3003/multiplicar', port: 3003 },
    divisao: { url: 'http://divisao:3004/dividir', port: 3004 }
};

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check para monitorar serviços
app.get('/api/health', async (req, res) => {
    const status = {};
    
    for (const [name, config] of Object.entries(services)) {
        try {
            await axios.get(`http://${config.url.split('//')[1].split('/')[0]}/health`, { timeout: 2000 });
            status[name] = 'online';
        } catch (error) {
            status[name] = 'offline';
        }
    }
    
    res.json(status);
});

// Rota principal para cálculos
app.post('/api/calcular', async (req, res) => {
    const { num1, num2, operacao } = req.body;
    
    if (!services[operacao]) {
        return res.status(400).json({ error: 'Operação inválida' });
    }
    
    try {
        const response = await axios.post(services[operacao].url, { num1, num2 }, { timeout: 5000 });
        res.json({ resultado: response.data.resultado });
    } catch (error) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
            res.status(503).json({ error: `Serviço de ${operacao} está indisponível no momento` });
        } else if (error.response) {
            res.status(error.response.status).json({ error: error.response.data.error });
        } else {
            res.status(500).json({ error: 'Erro interno no servidor' });
        }
    }
});

app.listen(PORT, () => {
    console.log(`Servidor central rodando na porta ${PORT}`);
});
