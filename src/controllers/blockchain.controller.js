// blockchain.controller.js
// Recibe requests HTTP, valida/extrae datos y delega al service

const service = require('../services/blockchain.service');

const addData = async (req, res, next) => {
    try {
        const { data } = req.body;

        if (!data || typeof data !== 'string') {
            return res.status(400).json({
                error: true,
                message: "Invalid data"
            });
        }

        const block = await service.addData(data);

        res.status(201).json({
            success: true,
            block
        });

    } catch (error) {
        next(error);
    }
};

const validate = (req, res) => {
    res.json({ valid: service.validate() });
};

const getChain = (req, res) => {
    res.json({
        success: true,
        data: service.getChain()
    });
};

module.exports = {
    addData,
    getChain,
    validate
};