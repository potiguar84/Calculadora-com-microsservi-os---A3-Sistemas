#!/bin/bash

echo "🚀 Iniciando a Calculadora Distribuída..."

# Construir as imagens
echo "📦 Construindo imagens Docker..."
docker-compose build

# Subir os containers
echo "🐳 Subindo containers..."
docker-compose up -d

# Aguardar serviços iniciarem
echo "⏳ Aguardando serviços iniciarem..."
sleep 5

echo "✅ Sistema iniciado com sucesso!"
echo "🌐 Acesse: http://localhost:3000"
echo ""
echo "Comandos úteis:"
echo "  Ver logs: docker-compose logs -f"
echo "  Parar tudo: docker-compose down"
echo "  Parar um serviço: docker stop calculadora-distribuida-servico-divisao-1"