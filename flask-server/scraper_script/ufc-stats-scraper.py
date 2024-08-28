import time
from lxml import etree
import requests
from bs4 import BeautifulSoup
import csv
import datetime


def get_html(url):
    response = requests.get(url)
    html_content = response.text
    return html_content

alphabet = ['b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']

for letter in alphabet:
    url = "http://www.ufcstats.com/statistics/fighters?char="+letter+"&page=all"
    html = get_html(url)
    soup = BeautifulSoup(html, 'html.parser')
    table_rows = soup.find_all('tr')
    print("LOG: " + datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S") + " - Getting all fighters starting with '"+letter+"'...")
    for row in table_rows:
        time.sleep(6)
        td_list = row.find_all('td')
        if len(td_list) > 1 :
            if td_list[0].a['href']:
                fighter_url = td_list[0].a['href']
                fighter_page = get_html(fighter_url)
                fighter_soup = BeautifulSoup(fighter_page, 'html.parser')
                fighter_name = fighter_soup.select('h2 span.b-content__title-highlight')[0].text.strip()
                print("LOG: " + datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S") + " - Getting data for fighter: " + fighter_name)
                fighter_record = fighter_soup.select('h2 span.b-content__title-record')[0].text.strip().replace(" ", "").replace("Record:","").replace("\n","")
                fighter_height = fighter_soup.select('div.b-list__info-box:nth-child(1) > ul:nth-child(1) > li:nth-child(1)')[0].text.strip().replace(" ", "").replace("Height:","").replace("\n","")
                fighter_weight = fighter_soup.select('div.b-list__info-box:nth-child(1) > ul:nth-child(1) > li:nth-child(2)')[0].text.strip().replace(" ", "").replace("Weight:","").replace("\n","")
                fighter_reach = fighter_soup.select('div.b-list__info-box:nth-child(1) > ul:nth-child(1) > li:nth-child(3)')[0].text.strip().replace(" ", "").replace("Reach:","").replace("\n","")
                fighter_stance = fighter_soup.select('div.b-list__info-box:nth-child(1) > ul:nth-child(1) > li:nth-child(4)')[0].text.strip().replace(" ", "").replace("Stance:","").replace("\n","")
                figter_dob = fighter_soup.select('div.b-list__info-box:nth-child(1) > ul:nth-child(1) > li:nth-child(5)')[0].text.strip().replace(" ", "").replace("DOB:","").replace("\n","")
                fighter_slpm = fighter_soup.select('ul.b-list__box-list:nth-child(2) > li:nth-child(1)')[0].text.strip().replace(" ", "").replace("SLpM:","").replace("\n","")
                fighter_str_acc = fighter_soup.select('ul.b-list__box-list:nth-child(2) > li:nth-child(2)')[0].text.strip().replace(" ", "").replace("Str.Acc.:","").replace("\n","")
                fighter_sapm = fighter_soup.select('ul.b-list__box-list:nth-child(2) > li:nth-child(3)')[0].text.strip().replace(" ", "").replace("SApM:","").replace("\n","")
                fighter_str_def = fighter_soup.select('ul.b-list__box-list:nth-child(2) > li:nth-child(4)')[0].text.strip().replace(" ", "").replace("Str.Def:","").replace("\n","")
                fighter_td_avg = fighter_soup.select('ul.b-list__box-list_margin-top:nth-child(1) > li:nth-child(2)')[0].text.strip().replace(" ", "").replace("TDAvg.:","").replace("\n","")
                fighter_td_acc = fighter_soup.select('ul.b-list__box-list_margin-top:nth-child(1) > li:nth-child(3)')[0].text.strip().replace(" ", "").replace("TDAcc.:","").replace("\n","")
                fighter_td_def = fighter_soup.select('ul.b-list__box-list_margin-top:nth-child(1) > li:nth-child(4)')[0].text.strip().replace(" ", "").replace("TDDef.:","").replace("\n","")
                fighter_sub_avg = fighter_soup.select('ul.b-list__box-list_margin-top:nth-child(1) > li:nth-child(5)')[0].text.strip().replace(" ", "").replace("Sub.Avg.:","").replace("\n","")
                with open('fighter_data.csv', 'a', newline='') as file:
                    writer = csv.writer(file)
                    writer.writerow([fighter_name, fighter_record, fighter_height, fighter_weight, fighter_reach, fighter_stance, figter_dob, fighter_slpm, fighter_str_acc, fighter_sapm, fighter_str_def, fighter_td_avg, fighter_td_acc, fighter_td_def, fighter_sub_avg])
