const fetch = require('node-fetch');
const createHttpsProxyAgent = require('https-proxy-agent')

const username = '';
const password = '';
const proxy = '';

async function getHtml(url){
    const agent = createHttpsProxyAgent(
        `http://${username}:${password}@${proxy}`
    );
    const response = await fetch(url, {
        method: 'get',
        agent: agent,
    });
    return await response.text();
}

/*
async function test(){
    let html = await getHtml('https://slickdeals.net/forums/forumdisplay.php?f=9');
    console.log(html)
}

test();
*/

module.exports = {
    getHtml,
}