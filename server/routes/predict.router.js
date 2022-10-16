const express = require('express');

const { predictFight, testAccuracy, findBestFactors } = require('./../controllers/predict.controller');

const predictRouter = express.Router();

predictRouter.get('/predict-fight/:fighterone/:fightertwo', predictFight);
predictRouter.get('/accuracy-score', testAccuracy);
predictRouter.get('/train', findBestFactors);

module.exports = predictRouter;