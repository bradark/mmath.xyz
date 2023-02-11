const express = require('express');

const { getUpcomingFight } = require('./../controllers/upcoming_fights.controller');

const getUpcomingFightsRouter = express.Router();

getUpcomingFightsRouter.get('/getfight', getUpcomingFight);

module.exports = getUpcomingFightsRouter;