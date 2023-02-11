const express = require('express');
const cors = require('cors');

const fightersRouter = require('./../routes/fighters.router.js');
const predictRouter = require('./../routes/predict.router');
const fightsRouter = require('./../routes/fights.router');
const getUpcomingFightsRouter = require('./../routes/upcoming_fights.router');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/fighters', fightersRouter);
app.use('/fights', fightsRouter);
app.use('/predict', predictRouter);
app.use('/upcomingfight', getUpcomingFightsRouter)

module.exports = app;