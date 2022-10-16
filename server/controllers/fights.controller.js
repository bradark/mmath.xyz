//const mongojs = require("mongojs");
const fs = require('fs');
const fightsData = require('./../data/fights.json');

async function getAllFightsWebReq(req, res){
    res.send(fightsData);
}

async function getAllFights(){
    return new Promise((resolve, reject) => {
        resolve(fightsData);
    });
}

module.exports = { getAllFightsWebReq, getAllFights }