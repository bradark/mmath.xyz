from sklearn.calibration import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score
from sklearn.preprocessing import StandardScaler
import numpy as np
import pandas as pd
import pickle
import json
import os
from pathlib import Path

# All data files live next to this module; the model path can be overridden with MODEL_PATH.
DATA_DIR = Path(__file__).resolve().parent
MODEL_PATH = Path(os.environ.get('MODEL_PATH', DATA_DIR / 'model.pkl'))

label_encoder = LabelEncoder()

class DataUtility:
    def __init__(self):
        with open(DATA_DIR / 'conformed_fights.json', 'r') as f:
            data = json.load(f)
        self.data = pd.DataFrame(data)
        with open(DATA_DIR / 'conformed_fighters.json', 'r') as f:
            data = json.load(f)
        self.fighter_data = data
        #data
        self.scaler = StandardScaler()
        self.fit_scaler()
        with open(MODEL_PATH, 'rb') as f:
            self.model = pickle.load(f)
        #self.model = self.train_model()


    def get_fighter_info(self, fighter_name):
        with open(DATA_DIR / 'conformed_fighters.json', 'r') as f:
            self.fighter_data = json.load(f)
        for fighter in self.fighter_data:
            if fighter['fighter'] == fighter_name:
                print(fighter)
                return fighter

    def fit_scaler(self):
        # One-hot encode 'winner' and 'loser' features
        X = pd.get_dummies(self.data[['fighter1_weight', 'fighter1_height', 'fighter1_reach', 'fighter1_slpm', 'fighter1_stracc', 'fighter1_sapm', 'fighter1_strdef', 'fighter1_tdavg', 'fighter1_tdacc', 'fighter1_tddef', 'fighter1_subavg', 'fighter1_record', 'fighter2_weight', 'fighter2_height', 'fighter2_reach', 'fighter2_slpm', 'fighter2_stracc', 'fighter2_sapm', 'fighter2_strdef', 'fighter2_tdavg', 'fighter2_tdacc', 'fighter2_tddef', 'fighter2_subavg', 'fighter2_record']])
        self.scaler = StandardScaler().fit(X)

    def preprocess(self, features):
        # One-hot encode features and scale
        #features = pd.get_dummies(pd.DataFrame([features], columns=['winner', 'loser']))
        features = np.array(self.scaler.transform(features)).reshape(1, -1)
        return features

    def train_model(self):
        X = self.data[['fighter1_weight', 'fighter1_height', 'fighter1_reach', 'fighter1_slpm', 'fighter1_stracc', 'fighter1_sapm', 'fighter1_strdef', 'fighter1_tdavg', 'fighter1_tdacc', 'fighter1_tddef', 'fighter1_subavg', 'fighter1_record', 'fighter2_weight', 'fighter2_height', 'fighter2_reach', 'fighter2_slpm', 'fighter2_stracc', 'fighter2_sapm', 'fighter2_strdef', 'fighter2_tdavg', 'fighter2_tdacc', 'fighter2_tddef', 'fighter2_subavg', 'fighter2_record']]
        y = self.data[['winner']]

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.1, random_state=45)

        X_train = self.scaler.transform(X_train)
        X_test = self.scaler.transform(X_test)

        parameters = {
        'n_estimators': [100, 200, 500],
        'max_depth': [None, 5, 10, 15, 20],
        'min_samples_split': [2, 5, 10, 20],
        'min_samples_leaf': [1, 2, 5, 10],
        }

        model = RandomForestClassifier()
        grid_search = GridSearchCV(model, parameters, cv=5)
        grid_search.fit(X_train, y_train.values.ravel())

        model = grid_search.best_estimator_

        with open(MODEL_PATH, 'wb') as f:
            pickle.dump(model, f)

        predictions = model.predict(X_test)
        print("Accuracy: ", accuracy_score(y_test, predictions))

        return model

    def predict_winner(self, fighter1, fighter2):
        # Extract features for each fighter
        features1 = [fighter1['fighter1_weight'], fighter1['fighter1_height'], fighter1['fighter1_reach'], fighter1['fighter1_slpm'], fighter1['fighter1_stracc'], fighter1['fighter1_sapm'], fighter1['fighter1_strdef'], fighter1['fighter1_tdavg'], fighter1['fighter1_tdacc'], fighter1['fighter1_tddef'], fighter1['fighter1_subavg'], fighter1['fighter1_record']]
        features2 = [fighter2['fighter2_weight'], fighter2['fighter2_height'], fighter2['fighter2_reach'], fighter2['fighter2_slpm'], fighter2['fighter2_stracc'], fighter2['fighter2_sapm'], fighter2['fighter2_strdef'], fighter2['fighter2_tdavg'], fighter2['fighter2_tdacc'], fighter2['fighter2_tddef'], fighter2['fighter2_subavg'], fighter2['fighter2_record']]

        # Combine features into a single list and reshape into a 2D array
        features = np.array(features1 + features2).reshape(1, -1)

        # Preprocess features
        features = self.preprocess(features)

        # Predict winner
        prediction = self.model.predict(features)
        probabilities = self.model.predict_proba(features)

        print(f'prediction: {prediction}')
        print(f'confidence in fighter1: {probabilities[0][0]}')
        print(f'confidence in fighter2: {probabilities[0][1]}')

        # If the prediction is 0, the first fighter wins. If the prediction is 1, the second fighter wins.
        if prediction == ['fighter1']:
            print(fighter1['name'])
            print("Confidence: ", probabilities[0][0])
            return [fighter1['name'],  "{:.2f}".format(probabilities[0][0] * 100)]
        elif prediction == ['fighter2']:
            print(fighter2['name'])
            print("Confidence: ", probabilities[0][1])
            return [fighter2['name'],  "{:.2f}".format(probabilities[0][1] * 100)]
        else:
            print('Error: prediction not found')
            return('Error: prediction not found')

        # Combine features into a single list and reshape into a 2D array
        #features = np.array(features1 + features2).reshape(1, -1)

        # Preprocess features
        #features = self.preprocess(features)

        # Predict winner
        #prediction = self.model.predict(features)
        #probabilities = self.model.predict_proba(features)

        #prediction = label_encoder.inverse_transform(prediction)

        #print(f'prediction: {prediction}')

        #if prediction == fighter1['name']:
        #    print(fighter1['name'])
        #    print("Confidence: ", probabilities[0][0])
        #    return fighter1['name']
        #else:
        #    print(fighter2['name'])
        #    print("Confidence: ", probabilities[0][1])
        #    return fighter2['name']
        
