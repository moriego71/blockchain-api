/// blockchain.service.js

/// Capa de servicio de la aplicación: orquesta los casos de uso y coordina la lógica del dominio con persistencia sin incorporar reglas de negocio.


const Blockchain = require('../domain/blockchain');
const Block = require('../domain/block');
const crypto = require('crypto');

// IMPORTAR REPOSITORY
const FileRepository = require('../repositories/blockchain.file.repository');
// const MongoRepository = require'../repositories/blockchain.mongo.repository');

// ELEGIR IMPLEMENTACIÓN
const repository = new FileRepository();

// INSTANCIA DEL BLOCKCHAIN
let blockchain = new Blockchain();


// CARGAR DATOS SI EXISTEN
const savedData = repository.load();
if (savedData) {
    blockchain.chain = savedData.chain.map(blockData =>
        Block.fromJSON(blockData)
    );

    blockchain.difficulty = savedData.difficulty;
}  
// Esto es HYDRATION :
// Convertir el Jason {index: 1, ...}  
// en: new Block(...)
// Es necesario porque JSON no tiene métodos:
// current.calculateHash()
// y si no hacemos HYDRATION ese metódo rompería el código



// AGREGAR DATA (Caso de Uso principal. Lo llama el Controller)
const addData = async (data) => {
    const hash = crypto.createHash('sha256').update(data).digest('hex');

    const block = await blockchain.addBlock({
        original: data,
        hash
    });      // No crea new Block directamente, lo delega en:
				//  blockchain.addBlock(...)

// Buena práctica: “No creo el bloque directamente en el service porque la lógica
// de construcción, minado, enlazado de bloques y validación pertenece al dominio.
// Uso blockchain.addBlock() para mantener encapsulación, evitar duplicar lógica
// y asegurar la integridad de la cadena.” 
             

    // GUARDAR EN ARCHIVO
    await repository.save(blockchain);

    return block;
};

const getChain = () => blockchain;  // devuelve estado completo

const validate = () => blockchain.isChainValid(); // delega en el dominio

module.exports = {
    addData,
    getChain,
    validate
};
// Node.js usa:
	// module.exports para exponer funciones
	// require() para importarlas


// Flujo completo:

// POST /data
//   ↓
// controller
//   ↓
// service.addData()
//   ↓
// blockchain.addBlock()
//   ↓
// repository.save()
//   ↓
// respuesta HTTP