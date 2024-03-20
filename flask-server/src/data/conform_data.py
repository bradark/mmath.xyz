import json
import random

with open('C:/Users/Bradley/Documents/GitHub/mmath.xyz/flask-server/src/data/fights.json', 'r') as f:
    fight_data = json.load(f)

with open('C:/Users/Bradley/Documents/GitHub/mmath.xyz/flask-server/src/data/fighters.json', 'r') as f:
    fighter_data = json.load(f)

list_of_fights = []

#{"slpm":"0.00","stracc":"0%","sapm":"0.00","strdef":"0%","tdavg":"0.00","tdacc":"0%","tddef":"0%","subavg":"0.0","record":"5-3-0"}

for fight in fight_data:
    winner = fight['winner']
    loser = fight['loser']
    for fighter in fighter_data:
        if fighter['height'] == "--" or fighter['weight'] == "--" or fighter['reach'] == "--": continue
        if fighter['fighter'] == winner:
            winner_weight = int(fighter['weight'].strip("lbs."))
            winner_height = int(fighter['height'].strip("\"").strip("\'").strip("\\").replace("'",""))
            winner_reach = int(fighter['reach'].replace("\\", "").replace('"',""))
            winner_slpm = float(fighter['slpm'])
            winner_stracc = int(fighter['stracc'].strip("%"))
            winner_sapm = float(fighter['sapm'])
            winner_strdef = int(fighter['strdef'].strip("%"))
            winner_tdavg = float(fighter['tdavg'])
            winner_tdacc = int(fighter['tdacc'].strip("%"))
            winner_tddef = int(fighter['tddef'].strip("%"))
            winner_subavg = float(fighter['subavg'])
            winner_record = int(fighter['record'].split("-")[0])
        if fighter['fighter'] == loser:
            loser_weight = int(fighter['weight'].strip("lbs."))
            loser_height = int(fighter['height'].strip("\"").strip("\'").strip("\\").replace("'",""))
            loser_reach = int(fighter['reach'].replace("\\", "").replace('"',""))
            loser_slpm = float(fighter['slpm'])
            loser_stracc = int(fighter['stracc'].strip("%"))
            loser_sapm = float(fighter['sapm'])
            loser_strdef = int(fighter['strdef'].strip("%"))
            loser_tdavg = float(fighter['tdavg'])
            loser_tdacc = int(fighter['tdacc'].strip("%"))
            loser_tddef = int(fighter['tddef'].strip("%"))
            loser_subavg = float(fighter['subavg'])
            loser_record = int(fighter['record'].split("-")[0])
            
    random_num = random.randint(0, 2)
    if random_num < 1:
        row = {
            "fighter1_name":winner,
            "fighter1_weight":winner_weight,
            "fighter1_height":winner_height,
            "fighter1_reach":winner_reach,
            "fighter1_slpm":winner_slpm,
            "fighter1_stracc":winner_stracc,
            "fighter1_sapm":winner_sapm,
            "fighter1_strdef":winner_strdef,
            "fighter1_tdavg":winner_tdavg,
            "fighter1_tdacc":winner_tdacc,
            "fighter1_tddef":winner_tddef,
            "fighter1_subavg":winner_subavg,
            "fighter1_record":winner_record,
            "fighter2_name":loser,
            "fighter2_weight":loser_weight,
            "fighter2_height":loser_height,
            "fighter2_reach":loser_reach,
            "fighter2_slpm":loser_slpm,
            "fighter2_stracc":loser_stracc,
            "fighter2_sapm":loser_sapm,
            "fighter2_strdef":loser_strdef,
            "fighter2_tdavg":loser_tdavg,
            "fighter2_tdacc":loser_tdacc,
            "fighter2_tddef":loser_tddef,
            "fighter2_subavg":loser_subavg,
            "fighter2_record":loser_record,
            "winner":"fighter1"
        }
    else:
        row = {
            "fighter1_name":loser,
            "fighter1_weight":loser_weight,
            "fighter1_height":loser_height,
            "fighter1_reach":loser_reach,
            "fighter1_slpm":loser_slpm,
            "fighter1_stracc":loser_stracc,
            "fighter1_sapm":loser_sapm,
            "fighter1_strdef":loser_strdef,
            "fighter1_tdavg":loser_tdavg,
            "fighter1_tdacc":loser_tdacc,
            "fighter1_tddef":loser_tddef,
            "fighter1_subavg":loser_subavg,
            "fighter1_record":loser_record,
            "fighter2_name":winner,
            "fighter2_weight":winner_weight,
            "fighter2_height":winner_height,
            "fighter2_reach":winner_reach,
            "fighter2_slpm":winner_slpm,
            "fighter2_stracc":winner_stracc,
            "fighter2_sapm":winner_sapm,
            "fighter2_strdef":winner_strdef,
            "fighter2_tdavg":winner_tdavg,
            "fighter2_tdacc":winner_tdacc,
            "fighter2_tddef":winner_tddef,
            "fighter2_subavg":winner_subavg,
            "fighter2_record":winner_record,
            "winner":"fighter2"
        }
    list_of_fights.append(row)

with open('C:/Users/Bradley/Documents/GitHub/mmath.xyz/flask-server/src/data/conformed_fights.json', 'w') as f:
    json.dump(list_of_fights, f, indent=4)

list_of_fighters = []

for fighter in fighter_data:
    if fighter['reach'] == '--': fighter['reach'] = "0"
    if fighter['height'] == '--': fighter['height'] = "0"
    if fighter['weight'] == '--': fighter['weight'] = "0"
    winner_weight = int(fighter['weight'].strip("lbs."))
    winner_height = int(fighter['height'].strip("\"").strip("\'").strip("\\").replace("'",""))
    winner_reach = int(fighter['reach'].replace("\\", "").replace('"',""))
    winner_slpm = float(fighter['slpm'])
    winner_stracc = int(fighter['stracc'].strip("%"))
    winner_sapm = float(fighter['sapm'])
    winner_strdef = int(fighter['strdef'].strip("%"))
    winner_tdavg = float(fighter['tdavg'])
    winner_tdacc = int(fighter['tdacc'].strip("%"))
    winner_tddef = int(fighter['tddef'].strip("%"))
    winner_subavg = float(fighter['subavg'])
    winner_record = int(fighter['record'].split("-")[0])
    row = {
        "fighter":fighter['fighter'],
        "weight":winner_weight,
        "height":winner_height,
        "reach":winner_reach,
        "slpm":winner_slpm,
        "stracc":winner_stracc,
        "sapm":winner_sapm,
        "strdef":winner_strdef,
        "tdavg":winner_tdavg,
        "tdacc":winner_tdacc,
        "tddef":winner_tddef,
        "subavg":winner_subavg,
        "record":winner_record
    }
    list_of_fighters.append(row)

with open('C:/Users/Bradley/Documents/GitHub/mmath.xyz/flask-server/src/data/conformed_fighters.json', 'w') as f:
    json.dump(list_of_fighters, f, indent=4)

