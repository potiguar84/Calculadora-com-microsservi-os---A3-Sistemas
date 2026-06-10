async function calcular(operacao) {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultDiv = document.getElementById('resultValue');
    
    if (!num1 || !num2) {
        resultDiv.innerHTML = '❌ Preencha ambos os números';
        resultDiv.style.color = '#dc3545';
        return;
    }
    
    resultDiv.innerHTML = '⏳ Calculando...';
    resultDiv.style.color = '#667eea';
    
    try {
        const response = await fetch('http://localhost:3000/api/calcular', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                num1: parseFloat(num1),
                num2: parseFloat(num2),
                operacao: operacao
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            resultDiv.innerHTML = `✅ ${data.resultado}`;
            resultDiv.style.color = '#28a745';
        } else {
            resultDiv.innerHTML = `❌ ${data.error}`;
            resultDiv.style.color = '#dc3545';
        }
    } catch (error) {
        resultDiv.innerHTML = '❌ Erro de comunicação com o servidor';
        resultDiv.style.color = '#dc3545';
    }
}

async function atualizarStatus() {
    try {
        const response = await fetch('http://localhost:3000/api/health');
        const status = await response.json();
        
        for (const [servico, estado] of Object.entries(status)) {
            const elemento = document.getElementById(`status-${servico}`);
            if (elemento) {
                elemento.innerHTML = estado === 'online' ? '🟢 Online' : '🔴 Offline';
                elemento.className = estado === 'online' ? 'online' : 'offline';
            }
        }
    } catch (error) {
        console.error('Erro ao verificar status:', error);
    }
}

// Atualizar status a cada 5 segundos
setInterval(atualizarStatus, 10000);
atualizarStatus();
