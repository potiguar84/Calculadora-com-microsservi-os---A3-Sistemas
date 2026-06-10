const express = require('express');
const app = express();
const PORT = 3004;

app.use(express.json());

app.post('/dividir', (req, res) => {
    const { num1, num2 } = req.body;
    console.log(`Divisando ${num1} / ${num2}`)

    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Dois números são obrigatórios' });
    }

    if (parseFloat(num2) === 0) {
        return res.status(400).json({ error: "Não é possível dividir por zero." });
    }

    const resultado = parseFloat(num1) / parseFloat(num2);
    res.json({ resultado });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', servico: 'divisao' });
});

app.listen(PORT, () => {
    console.log(`Serviço de DIVISÃO rodando na porta ${PORT}`);
});
