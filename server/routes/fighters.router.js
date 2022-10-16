const express = require('express');

const { getFighterWebReq, 
        getAllFighters,
        getPrefMethodWebReq, } = require('./../controllers/fighters.controller');

const fightersRouter = express.Router();

fightersRouter.get('/get-fighter/:fighter', getFighterWebReq);
fightersRouter.get('/get-all-fighters', getAllFighters);
fightersRouter.get('/get-method/:fighter', getPrefMethodWebReq);

module.exports = fightersRouter;