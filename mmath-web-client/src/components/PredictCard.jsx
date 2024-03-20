import React, {useState, useEffect} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import VersusLine from "./VersusLine";

var fighterData = require('../data/fighters.json'); 

const API = "localhost";

function PredictCard(props){
    const [fighterOne, setFighterOne] = useState("");
    const [fighterTwo, setFighterTwo] = useState("");
    const [prediction, setPrediction] = useState("");
    const [confidence, setConfidence] = useState("")
    const [vs, toggleVs] = useState("");

    async function searchFighterData(str){
        /*
        fetch(`http://127.0.0.1:5000/get_fighter/${str}`, {
            method: "GET",
          })
            .then((response) => {
              if (response.status === 200) return response.json();
              throw new Error("req failed!");
            })
            .then((resObject) => {
              console.log(resObject);
              setPrediction(`${resObject.pred} By ${resObject.meth}`);  
            })
            .catch((err) => {
              //console.log(err);
            });
            */
        console.log(str)
        let result = "";
        for(let i = 0; i < fighterData.length; i++){
            if(fighterData[i].fighter.toLowerCase().includes(str.toLowerCase())){
                result = (fighterData[i].fighter)
                console.log(fighterData[i]);
            }
        }
        if(result == ""){
            result = "CANNOT FIND"
    }
        return result;
    }

    async function handleFOneChange(event){
        let searchResult = await searchFighterData(event.target.value);
        setFighterOne(searchResult);
        toggleVs("Vs.");
    }

    async function handleFTwoChange(event){
        let searchResult = await searchFighterData(event.target.value);
        setFighterTwo(searchResult);
    }

    async function handlePredict(event){
        fetch(`http://127.0.0.1:5000/predict_winner/${fighterOne}/${fighterTwo}`, {
            method: "GET",
          })
            .then((response) => {
              if (response.status === 200) return response.json();
              throw new Error("req failed!");
            })
            .then((resObject) => {
              console.log(resObject);
              setPrediction(`${resObject.winner}`);  
              setConfidence(`Confidence: %${resObject.confidence}`);
            })
            .catch((err) => {
              //console.log(err);
            });
        /*
        fetch(`http://${API}:3007/predict/predict-fight/${fighterOne}/${fighterTwo}`, {
            method: "GET",
          })
            .then((response) => {
              if (response.status === 200) return response.json();
              throw new Error("req failed!");
            })
            .then((resObject) => {
              console.log(resObject);
              setPrediction(`${resObject.pred} By ${resObject.meth}`);  
            })
            .catch((err) => {
              //console.log(err);
            });
  */  
        }

    return(
        <div>
            <Container className="predictCard m-25">
                <Row>
                    <Col>
                        <h4 className="m-25 solid-txt white-txt">Predict</h4>
                        <p className="white-txt">Entered names will auto-fill. </p>
                        <InputGroup className="mb-2 mw-5 m-auto">
                            <InputGroup.Text className="fighter-input bg-blue">Fighter One</InputGroup.Text>
                            <Form.Control className="fighter-input bg-blue opac-75" onChange={handleFOneChange} aria-label="fighter-one" />
                        </InputGroup>
                        <InputGroup className="mb-2 mw-5 m-auto">
                            <InputGroup.Text className="fighter-input bg-red">Fighter Two</InputGroup.Text>
                            <Form.Control className="fighter-input bg-red opac-75" onChange={handleFTwoChange} aria-label="fighter-two" />
                        </InputGroup>
                        <button onClick={handlePredict} className="predictBtn m-auto bg-orange">Predict</button>
                        <VersusLine fighterOne={fighterOne} fighterTwo={fighterTwo} vs={vs}/>
                        <h4 className="mr-1 bg-green">{prediction}</h4>
                        <h4 className="mr-1 bg-green">{confidence}</h4>
                    </Col>
                </Row>
            </Container>
        </div>   
    );
}

export default PredictCard;