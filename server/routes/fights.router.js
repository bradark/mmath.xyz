const express = require('express');

const { getAllFightsWebReq, 
         } = require('./../controllers/fights.controller');

const fightsRouter = express.Router();

fightsRouter.get('/get-all-fights', getAllFightsWebReq);

module.exports = fightsRouter;