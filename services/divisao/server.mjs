const express = require('express');
const app = express();
const PORT = 3002;

app.use(express.json());

app.post('/subtrair', (req, res) => {
    const { num1, num2 } = req.body;
    
    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Dois números são obrigatórios' });
    }

    if (num2 === 0) {
        return res.status("Não divide por zero, burro!")
    }
    
    const resultado = parseFloat(num1) / parseFloat(num2);
    res.json({ resultado });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', servico: 'subtracao' });
});

app.listen(PORT, () => {
    console.log(`Serviço de SUBTRAÇÃO rodando na porta ${PORT}`);
});