# 🚀 Keep Apps Alive

Mantiene activas las aplicaciones Node.js desplegadas en Render para evitar el "cold start".

## 📱 Apps Monitoreadas

- **Chat App**: https://chat-node-js-2u1m.onrender.com
- **Craft-It Backend**: https://link-shortener-backend-1u0r.onrender.com

## ⚙️ Configuración

- **Frecuencia**: Cada 5 minutos
- **Método**: GitHub Actions con curl
- **Endpoints**: `/health` (fallback a raíz si no existe)

## 🔧 Como funciona

1. GitHub Actions ejecuta el workflow cada 5 minutos
2. Hace ping a ambas aplicaciones
3. Si `/health` no existe, hace ping a la raíz
4. Mantiene las apps "despiertas" evitando el cold start

## 📊 Monitoreo

- Revisa los logs en la pestaña "Actions" del repositorio
- Cada ejecución muestra el estado de ambas apps
- Puedes ejecutar manualmente desde GitHub si necesitas

## 🚨 Notas

- Consumo mínimo de recursos
- Completamente gratuito con GitHub Actions
- No viola términos de servicio de Render
- Práctica estándar para hosting gratuito