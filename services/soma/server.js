const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

app.post('/somar', (req, res) => {
    const { num1, num2 } = req.body;
    console.log(`Somando ${num1} + ${num2}`)
    
    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Dois números são obrigatórios' });
    }
    
    const resultado = parseFloat(num1) + parseFloat(num2);
    res.json({ resultado });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', servico: 'soma' });
});

app.listen(PORT, () => {
    console.log(`Serviço de SOMA rodando na porta ${PORT}`);
});