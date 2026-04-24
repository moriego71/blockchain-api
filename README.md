# Blockchain API (Node.js) — Proyecto 3

API REST construida en Node.js que implementa una blockchain simplificada con arquitectura en capas, persistencia desacoplada y reconstrucción de entidades desde almacenamiento.


Descripción

Este proyecto simula el comportamiento de una blockchain desde el backend:

- Recepción de datos vía HTTP
- Generación de hash (SHA-256)
- Creación de bloques
- Encadenamiento mediante `previousHash`
- Validación de integridad
- Persistencia en archivo JSON
- Reconstrucción de objetos (hydration)


Arquitectura

El sistema está diseñado con una **arquitectura en capas**:

src/
├── controllers/ # Manejo de requests HTTP
├── services/ # Casos de uso (lógica de negocio)
├── domain/ # Modelo (Block / Blockchain)
├── repositories/ # Persistencia desacoplada
├── routes/ # Definición de endpoints
├── app.js # Configuración de Express
└── server.js # Entry point

data/
└── blockchain.json # Persistencia


Flujo de una request:

HTTP Request
↓
Route
↓
Controller
↓
Service
↓
Domain (Blockchain)
↓
Repository
↓
Response



Funcionalidades:

Crear bloque

	- Recibe datos
	- Genera hash SHA-256
	- Ejecuta Proof of Work
	- Agrega el bloque a la cadena
	- Persiste el estado


Obtener blockchain

    Devuelve:
	- lista de bloques
	- hashes
	- dificultad



Validar integridad

    Verifica:

	- consistencia de hashes
	- encadenamiento correcto



Proof of Work

    Cada bloque se mina buscando un hash que cumpla:

	hash.startsWith("000...")
    
    Esto se logra iterando sobre un `nonce` hasta encontrar un valor válido.

	- Generación computacionalmente costosa
	- Verificación rápida



Persistencia

    Se implementa el patrón **Repository** para desacoplar la lógica de negocio:

	- Implementación activa: archivo JSON (`fs`)
	- Implementación alternativa: MongoDB (no integrada aún)

    El diseño permite intercambiar la fuente de datos sin modificar el service.



Hydration (reconstrucción)

    Los datos almacenados en JSON se transforman nuevamente en objetos de dominio:

js
Block.fromJSON(data)
   
    Esto permite recuperar comportamiento (métodos) además del estado.



API Endpoints

- Agregar datos:
 
POST /api/blockchain/data
Content-Type: application/json

{
  "data": "hola blockchain"
}


- Obtener cadena:

GET /api/blockchain/chain


- Validar blockchain

GET /api/blockchain/validate


Ejemplo con curl:
  
curl -X POST http://localhost:3000/api/blockchain/data \
-H "Content-Type: application/json" \
-d "{\"data\":\"hola blockchain\"}"


Decisiones técnicas:
- Arquitectura en capas
	separación clara de responsabilidades
- Repository pattern
	desacople entre lógica y persistencia
- Hydration
	evita pérdida de comportamiento al reconstruir objetos
- Proof of Work simplificado
	simula el costo computacional del minado



Limitaciones:
Este proyecto es una simulación educativa:

- No hay red distribuida
- No hay consenso entre nodos
- No hay firmas criptográficas
- No hay validación por múltiples participantes


Roadmap:

Proyecto 4
- Integración con MongoDB
- Persistencia asincrónica
- Manejo de errores de base de datos

Proyecto 5
- Simulación de red distribuida
- Múltiples nodos
- Consenso básico


Tecnologías:
- Node.js
- Express
- crypto (SHA-256)
- fs (persistencia)


Objetivo:
Proyecto orientado a construir un perfil profesional en backend blockchain, con foco en:

- diseño de arquitectura
- comprensión conceptual
- capacidad de implementación



Instalación:

npm install

Ejecutar:

node src/server.js



Autor: Diego Moreno
(Proyecto desarrollado como práctica profesional para portfolio técnico).



