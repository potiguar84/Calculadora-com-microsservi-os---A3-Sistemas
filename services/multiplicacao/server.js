const express = require('express');
const app = express();
const PORT = 3003;

app.use(express.json());

app.post('/multiplicar', (req, res) => {
    const { num1, num2 } = req.body;
    console.log(`Multiplicando ${num1} * ${num2}`)

    if (num1 === undefined || num2 === undefined) {
        return res.status(400).json({ error: 'Dois números são obrigatórios' });
    }

    const resultado = parseFloat(num1) * parseFloat(num2);
    res.json({ resultado });
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', servico: 'multiplicacao' });
});

app.listen(PORT, () => {
    console.log(`Serviço de MULTIPLICAÇÃO rodando na porta ${PORT}`);
});
