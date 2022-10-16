//const mongojs = require("mongojs");
const fs = require('fs');
const fighterData = require('./../data/fighters.json');
const fightData = require('./../data/fights.json');
//var dburl = '127.0.0.1:27017/Fighter-Bot';

//var collections = ['fighter-stats', 'fight-stats'];

//var DBRef = mongojs(dburl, collections);

async function getAllFightersFromDB(callback){
    try{
		DBRef.collection('fighter-stats').find(function(err, result){
			if (err){
				console.log(err);
			}else{
				return callback(result);
			}
		})
	} catch (error){
		return callback (0);
	}
}

async function getFighterFromDB(name, callback){
    try{
		DBRef.collection('fighter-stats').findOne({fighter: name}, function(err, result){
			if (err){
				console.log(err);
			}else{
				return callback(result);
			}
		})
	} catch (error){
		return callback (0);
	}
}

async function getFighterWebReq(req, res){
	for(f in fighterData){
		if(fighterData[f].fighter.toLowerCase() == req.params.fighter.toLowerCase()){
			res.send(fighterData[f]);
		}
	}
	/*
    await getFighterFromDB(req.params.fighter, async (fighterDocs) => {
        console.log(fighterDocs);
        res.send(fighterDocs);
    });
	*/
}

async function getFighter(fighter){
    return new Promise( async (resolve, reject) => {
		for(f in fighterData){
			if(fighterData[f].fighter.toLowerCase() == fighter.toLowerCase()){
				resolve(fighterData[f]);
			}
		}
		
		/*
        await getFighterFromDB(fighter, async (fighterDocs) => {
            console.log(fighterDocs);
            resolve(fighterDocs);
        });
		*/
    });
}

async function getPrefMethod(fighter){
	let subs = 0;
	let koTko = 0;
	let dec = 0;
	let ret = "";
	for(f in fightData){
		if(fightData[f].winner.toLowerCase() == fighter.toLowerCase()){
			if(fightData[f].method.toLowerCase().includes("dec")){
				dec++;
			}
			if(fightData[f].method.toLowerCase().includes("ko/tko")){
				koTko++;
			}
			if(fightData[f].method.toLowerCase().includes("sub")){
				subs++;
			}
		}
	}
	if(subs > koTko){
		if(subs > dec){
			ret = "Submission";
		}else if(subs <= dec){
			ret = "Decision";
		}
	}else if(subs <= koTko){
		if(koTko > dec){
			ret = "KO / TKO";
		}else if(koTko <= dec){
			ret = "Decision";
		}
	}
	return(ret);
}

async function getPrefMethodWebReq(req, res){
	let fighter = req.params.fighter;
	let subs = 0;
	let koTko = 0;
	let dec = 0;
	let ret = "";
	for(f in fightData){
		if(fightData[f].winner.toLowerCase() == fighter.toLowerCase()){
			if(fightData[f].method.toLowerCase().includes("dec")){
				dec++;
			}
			if(fightData[f].method.toLowerCase().includes("ko/tko")){
				koTko++;
			}
			if(fightData[f].method.toLowerCase().includes("sub")){
				subs++;
			}
		}
	}
	if(subs > koTko){
		if(subs > dec){
			ret = "Submission";
		}else if(subs <= dec){
			ret = "Decision";
		}
	}else if(subs <= koTko){
		if(koTko > dec){
			ret = "KO / TKO";
		}else if(koTko <= dec){
			ret = "Decision";
		}
	}
	res.send(ret);
}

async function getAllFighters(req, res){
    res.send(fighterData);
}

async function createFData(docs){
	fs.writeFile("fighters.json", JSON.stringify(docs), err => {
		console.log('created fighter data');
	});
}

module.exports = {
    getFighterWebReq,
    getFighter,
    getAllFighters,
	getPrefMethodWebReq,
	getPrefMethod,
}