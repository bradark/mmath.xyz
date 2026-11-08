import os
from flask import Flask
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
from data.data_util import DataUtility

data_util = DataUtility()

app = Flask(__name__)

CORS(app)  

@app.route('/poke')
def poke():
    return {'msg': "Poke!"}

@app.route('/get_fighter/<fighter_name>')
def get_fighter(fighter_name):
    return data_util.get_fighter_info(fighter_name)

@app.route('/predict_winner/<fighter1>/<fighter2>')
def predict_winner(fighter1, fighter2):
    if fighter1[0] < fighter2[0]:
        f_copy = fighter1
        fighter1 = fighter2
        fighter2 = f_copy
    fighter1 = data_util.get_fighter_info(fighter1)
    fighter2 = data_util.get_fighter_info(fighter2)
    fighter1_info = fighter1
    fighter2_info = fighter2
    if isinstance(fighter1_info['weight'], int) == False: fighter1_info['weight'] = 0
    else: fighter1_info['weight'] = fighter1_info['weight']
    if isinstance(fighter1_info['height'], int) == False: fighter1_info['height'] = 0
    else: fighter1_info['height'] = fighter1_info['height']
    if isinstance(fighter1_info['reach'], int) == False: fighter1_info['reach'] = 0
    else: fighter1_info['reach'] = fighter1_info['reach']
    if isinstance(fighter1_info['slpm'], float) == False: fighter2_info['weight'] = 0
    else: fighter1_info['slpm'] = fighter1_info['slpm']
    if isinstance(fighter1_info['stracc'], int) == False: fighter1_info['stracc'] = 0
    else: fighter1_info['stracc'] = fighter1_info['stracc']
    if isinstance(fighter1_info['sapm'], float) == False: fighter1_info['sapm'] = 0
    else: fighter1_info['sapm'] = fighter1_info['sapm']
    if isinstance(fighter1_info['strdef'], int) == False: fighter1_info['strdef'] = 0
    else: fighter1_info['strdef'] = fighter1_info['strdef']
    if isinstance(fighter1_info['tdavg'], float) == False: fighter1_info['tdavg'] = 0
    else: fighter1_info['tdavg'] = fighter1_info['tdavg']
    if isinstance(fighter1_info['tdacc'], int) == False: fighter1_info['tdacc'] = 0
    else: fighter1_info['tdacc'] = fighter1_info['tdacc']
    if isinstance(fighter1_info['tddef'], int) == False: fighter1_info['tddef'] = 0
    else: fighter1_info['tddef'] = fighter1_info['tddef']
    if isinstance(fighter1_info['subavg'], float) == False: fighter1_info['subavg'] = 0
    else: fighter1_info['subavg'] = fighter1_info['subavg']
    if isinstance(fighter1_info['record'], int) == False: fighter1_info['record'] = 0
    else: fighter1_info['record'] = fighter1_info['record']

    if isinstance(fighter2_info['weight'], int) == False: fighter2_info['weight'] = 0
    else: fighter2_info['weight'] = fighter2_info['weight']
    if isinstance(fighter2_info['height'], int) == False: fighter2_info['height'] = 0
    else: fighter2_info['height'] = fighter2_info['height']
    if isinstance(fighter2_info['reach'], int) == False: fighter2_info['reach'] = 0
    else: fighter2_info['reach'] = fighter2_info['reach']
    if isinstance(fighter2_info['slpm'], float) == False: fighter2_info['weight'] = 0
    else: fighter2_info['slpm'] = fighter2_info['slpm']
    if isinstance(fighter2_info['stracc'], int) == False: fighter2_info['stracc'] = 0
    else: fighter2_info['stracc'] = fighter2_info['stracc']
    if isinstance(fighter2_info['sapm'], float) == False: fighter2_info['sapm'] = 0
    else: fighter2_info['sapm'] = fighter2_info['sapm']
    if isinstance(fighter2_info['strdef'], int) == False: fighter2_info['strdef'] = 0
    else: fighter2_info['strdef'] = fighter2_info['strdef']
    if isinstance(fighter2_info['tdavg'], float) == False: fighter2_info['tdavg'] = 0
    else: fighter2_info['tdavg'] = fighter2_info['tdavg']
    if isinstance(fighter2_info['tdacc'], int) == False: fighter2_info['tdacc'] = 0
    else: fighter2_info['tdacc'] = fighter2_info['tdacc']
    if isinstance(fighter2_info['tddef'], int) == False: fighter2_info['tddef'] = 0
    else: fighter2_info['tddef'] = fighter2_info['tddef']
    if isinstance(fighter2_info['subavg'], float) == False: fighter2_info['subavg'] = 0
    else: fighter2_info['subavg'] = fighter2_info['subavg']
    if isinstance(fighter2_info['record'], int) == False: fighter2_info['record'] = 0
    else: fighter2_info['record'] = fighter2_info['record']

    fighter_one_json_data = {'name': fighter1_info['fighter'], 'fighter1_weight': fighter1_info['weight'], 'fighter1_height': fighter1_info['height'], 'fighter1_reach': fighter1_info['reach'], 'fighter1_slpm': fighter1_info['slpm'], 'fighter1_stracc': fighter1_info['stracc'], 'fighter1_sapm': fighter1_info['sapm'], 'fighter1_strdef': fighter1_info['strdef'], 'fighter1_tdavg': fighter1_info['tdavg'], 'fighter1_tdacc': fighter1_info['tdacc'], 'fighter1_tddef': fighter1_info['tddef'], 'fighter1_subavg': fighter1_info['subavg'], 'fighter1_record': fighter1_info['record']}
    fighter_two_json_data = {'name': fighter2_info['fighter'], 'fighter2_weight': fighter2_info['weight'], 'fighter2_height': fighter2_info['height'], 'fighter2_reach': fighter2_info['reach'], 'fighter2_slpm': fighter2_info['slpm'], 'fighter2_stracc': fighter2_info['stracc'], 'fighter2_sapm': fighter2_info['sapm'], 'fighter2_strdef': fighter2_info['strdef'], 'fighter2_tdavg': fighter2_info['tdavg'], 'fighter2_tdacc': fighter2_info['tdacc'], 'fighter2_tddef': fighter2_info['tddef'], 'fighter2_subavg': fighter2_info['subavg'], 'fighter2_record': fighter2_info['record']}
    print(fighter_one_json_data, fighter_two_json_data)
    prediction = data_util.predict_winner(fighter_one_json_data, fighter_two_json_data)
    return {'winner':prediction[0], 'confidence':prediction[1]}

@app.route('/get_next_fights')
def get_next_fight():
    html = requests.get("http://www.ufcstats.com/statistics/events/upcoming")
    html_content = html.content
    soup = BeautifulSoup(html_content, 'html.parser')
    table_rows = soup.find_all('tr', class_='b-statistics__table-row')
    trimmed_rows = table_rows[2:]
    upcoming_fights = []
    for row in trimmed_rows:
        fight_title = row.find('a')
        if fight_title: 
            fight_title_text = fight_title.text.strip()
            fight_date_text = row.find('span', class_='b-statistics__date').text.strip()
            fight_location_text = row.find_all('td')[1].text.strip()
        else: 
            fight_title_text = ''
            fight_date_text = ''
            fight_location_text = ''
        print(f'fight_title: {fight_title_text}')
        print(f'fight_date: {fight_date_text}')
        print(f'fight_location: {fight_location_text}')
        upcoming_fights.append({'fight_title': fight_title_text, 'fight_date': fight_date_text, 'fight_location': fight_location_text})
    return {'upcoming_fights': upcoming_fights}

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=os.environ.get('FLASK_DEBUG') == '1')
