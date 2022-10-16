const { getFighter, getPrefMethod } = require('./fighters.controller');
const { getAllFights } = require('./fights.controller');

let WEIGHT_FACT = 19;
let REACH_FACT = 6;
let RECORD_FACT = 20;

async function getRecordScore(fighterStats, weight){
    return new Promise((resolve, reject) => {
        let splitRec = (fighterStats.record).split('-');
        let wins = parseInt(splitRec[0]);
        let losses = parseInt(splitRec[1]);
        let wlScore = wins - losses;
        let expScore = wins + losses;
        let score = weight * (wlScore + expScore);
        resolve(score);
    });
}

async function getWeightScore(fighterStats, weightFactor){
    return new Promise( async (resolve, reject) => {
        let weight = parseInt((fighterStats.weight).replace('lbs.',''));
        resolve(weightFactor * weight);
    });
}

async function getReachScore(fOne, fTwo, weight){
    return new Promise((resolve, reject) => {
        let rScore = 0;
        if(fOne.reach == "--" || fTwo.reach == "--"){
            resolve(0);
        }else{
            if(parseInt(fOne.reach.replace('\"','')) > parseInt(fTwo.reach.replace('\"',''))){
                rScore = rScore + parseInt(fOne.reach.replace('\"','')) / 2;
            }else{
                rScore = rScore + parseInt(fOne.reach.replace('\"',''));
            }
        }
        rScore = rScore * weight;
        resolve(rScore);
    });
}

async function predict(fighterOne, fighterTwo){
    return new Promise( async (resolve, reject) => {
        let fOneScore = 0;
        let fTwoScore = 0;
        let fighterOneStats = await getFighter(fighterOne);
        let fighterTwoStats = await getFighter(fighterTwo);
        fOneScore = fOneScore + await getWeightScore(fighterOneStats, WEIGHT_FACT);
        fOneScore = fOneScore + await getRecordScore(fighterOneStats, RECORD_FACT);
        fOneScore = fOneScore + await getReachScore(fighterOneStats, fighterTwoStats, REACH_FACT);
        fTwoScore = fTwoScore + await getWeightScore(fighterTwoStats, WEIGHT_FACT);
        fTwoScore = fTwoScore + await getRecordScore(fighterTwoStats, RECORD_FACT);
        fTwoScore = fTwoScore + await getReachScore(fighterTwoStats, fighterOneStats, REACH_FACT);
        //console.log(`${fighterOne} => score => ${fOneScore}`);
        //console.log(`${fighterTwo} => score => ${fTwoScore}`);
        if(fOneScore > fTwoScore){
            resolve(fighterOne);
        }else{
            resolve(fighterTwo);
        }
    });
}

async function testAccuracy(req, res){
    let fights = await getAllFights();
    let corPred = 0;
    let totalPred = 0;
    for(let i = 0; i < 250; i++){
        let fOne = await fights[i].winner;
        let fTwo = await fights[i].loser;
        let pWinner = await predict(fOne, fTwo);
        if(pWinner.toLowerCase() == fOne.toLowerCase()){
            await corPred++;
        }
        await totalPred++;
    }
    let accScore = await corPred / totalPred;
    console.log(accScore);
    res.send({accuracy_score: accScore});
}

async function testAccWithFact(){
    return new Promise( async (resolve, reject) => {
        let fights = await getAllFights();
        let corPred = 0;
        let totalPred = 0;
        for(let i = 0; i < 250; i++){
            let fOne = await fights[i].winner;
            let fTwo = await fights[i].loser;
            let pWinner = await predict(fOne, fTwo);
            if(pWinner.toLowerCase() == fOne.toLowerCase()){
                await corPred++;
            }
            await totalPred++;
        }
        let accScore = await corPred / totalPred;
        console.log(accScore);
        resolve(accScore);
    });
}

async function findBestFactors(req, res){
    let bestAcc = 0;
    let bestFact = ``;
    for(let i = 0; i < 50; i++){
        for(let j = 0; j < 50; j++){
            for(let k = 0; k < 50; k++){
                WEIGHT_FACT = i;
                REACH_FACT = j;
                RECORD_FACT = k;
                let acc = await testAccWithFact();
                if(acc > bestAcc){
                    bestAcc = acc;
                    bestFact = `${i} - ${j} - ${k}`;
                }
                console.log(`${i}, ${j}, ${k}  => accuracy: ${acc}  => best_accuracy: ${bestAcc}`);
            }
        }
    }
    res.send({best_factors: bestFact, accuracy: bestAcc});
    
}

async function predictFight(req, res){
    let prediction = await predict(req.params.fighterone, req.params.fightertwo);
    let method = await getPrefMethod(prediction);
    res.send({pred:prediction, meth:method});
}

module.exports = {
    predictFight,
    testAccuracy,
    findBestFactors,
}