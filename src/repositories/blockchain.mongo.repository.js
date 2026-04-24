// blockchain.mongo.repository.js
// MongoDB repository implementation (prepared for future integration)


const { MongoClient } = require('mongodb');
const BlockchainRepository = require('./blockchain.repository');

const URI = 'mongodb://localhost:27017';
const DB_NAME = 'blockchain_db';
const COLLECTION = 'chain';

class MongoBlockchainRepository extends BlockchainRepository {

    constructor() {
        super();
        this.client = new MongoClient(URI);
        this.db = null;
        this.collection = null;
    }

    async connect() {
        if (!this.db) {
            await this.client.connect();
            this.db = this.client.db(DB_NAME);
            this.collection = this.db.collection(COLLECTION);
        }
    }

    async save(blockchain) {
        try {
            await this.connect();

            // estrategia simple: un solo documento
            await this.collection.deleteMany({});

            await this.collection.insertOne({
                chain: blockchain.chain,
                difficulty: blockchain.difficulty
            });

        } catch (error) {
            console.error("Mongo save error:", error.message);
            throw error;
        }
    }

    async load() {
        try {
            await this.connect();

            const data = await this.collection.findOne({});

            return data || null;

        } catch (error) {
            console.error("Mongo load error:", error.message);
            return null;
        }
    }
}

module.exports = MongoBlockchainRepository;

// Implementé el patrón repository con una implementación funcional basada en archivos y preparé una alternativa para MongoDB. El diseño permite intercambiar la fuente de persistencia sin modificar la lógica de negocio.