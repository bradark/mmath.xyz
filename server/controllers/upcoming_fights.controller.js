const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const { getHtml } = require('./../scraper/web_scraper');

const scrapeEventLinks = async (url) => {
	try {
		const data = await getHtml(url)
		const $ = cheerio.load(data);
		const links = []
		$('body > section > div > div > div > div.b-statistics__sub-inner > div > table > tbody > tr').each((index, element) => {
			links.push({link:$(element).find('a').attr('href')});
		}) 
		return links
	} catch (error) {
		throw error
	}
}

async function getUpcomingFightLink(){
    var links = await scrapeEventLinks('http://ufcstats.com/statistics/events/completed?page=all')
    return links[1];
}

async function buildUpcomingFightList(fights){
    let fight_list = [];
    for(let i = 0; i < fights.length; i=i+2){
        let fight = ""+fights[i]+ " Vs. " + fights[i+1];
        let fightData = {
            "fight":fight
        }
        fight_list.push(fightData)
    }
    return fight_list;
}

async function getEventFights(url) {
    try {
		var fights = [];
		const data = await getHtml(url)
		const $ = cheerio.load(data);
		$('body > section > div > div > table > tbody > tr').each((index, element) => {
			$(element).find('a').each((index, element) => {
                if(!($(element).text().trim().includes("View Matchup"))){
                    fights.push($(element).text().trim())
                }
			});
		})
        return fights;
		return 1
	} catch (error) {
		throw error
	}
}

async function getUpcomingFight(req, res){
    var nextEvent = await getUpcomingFightLink();
    let fights = await getEventFights(nextEvent.link);
    let fight_list = await buildUpcomingFightList(fights);
    res.send(fight_list);
}

module.exports = {getUpcomingFight,}