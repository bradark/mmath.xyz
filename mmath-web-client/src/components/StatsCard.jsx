import React, {useState, useEffect} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

var fighterData = require('../data/fighters.json'); 

const API = "localhost";

function StatsCard(props){

    const [fighter, setFighter] = useState("");
    const [fighterRecord, setFighterRecord] = useState("");
    const [fighterHeight, setHeight] = useState("");
    const [fighterWeight, setWeight] = useState("");
    const [fighterReach, setReach] = useState("");
    const [fighterStance, setStance] = useState("");
    const [fighterDOB, setDOB] = useState("");
    const [fighterSLPM, setSLPM] = useState("");
    const [fighterSTRA, setSTRA] = useState("");
    const [fighterSAPM, setSAPM] = useState("");

    async function searchFighterData(str){
        console.log(str)
        let result = "";
        for(let i = 0; i < fighterData.length; i++){
            if(fighterData[i].fighter.toLowerCase().includes(str.toLowerCase())){
                result = (fighterData[i].fighter)
                console.log(fighterData[i]);
            }
        }
        return result;
    }

    async function handleFighterChange(event){
        let searchResult = await searchFighterData(event.target.value);
        setFighter(searchResult);
    }

    async function handleGetStats(event){
        fetch(`http://${API}:3007/fighters/get-fighter/${fighter}`, {
            method: "GET",
          })
            .then((response) => {
              if (response.status === 200) return response.json();
              throw new Error("req failed!");
            })
            .then((resObject) => {
              console.log(resObject);
              setHeight(`Height: ${resObject.height}`);
              setWeight(`Weight: ${resObject.weight}`);
              setReach(`Reach: ${resObject.reach}`);
              setStance(`Stance: ${resObject.stance}`);
              setFighterRecord(`Record: ${resObject.record}`)
              setDOB(`DOB: ${resObject.dob}`);
              setSAPM(`SAPM: ${resObject.sapm}`);
              setSTRA(`STRA: ${resObject.stracc}`);
              setSLPM(`SLPM: ${resObject.slpm}`);
            })
            .catch((err) => {
              //console.log(err);
            });
    }

    return (
        <div>
            <Container className="predictCard m-25">
                <Row>
                    <Col>
                        <h4 className="m-25 solid-txt white-txt">Fighter Stats</h4>
                        <p className="white-txt">Entered names will auto-fill.</p>
                        <InputGroup className="mb-2 mw-5 m-auto">
                            <InputGroup.Text className="fighter-input bg-blue">Fighter</InputGroup.Text>
                            <Form.Control className="fighter-input bg-blue opac-75" onChange={handleFighterChange} aria-label="fighter-one" />
                        </InputGroup>
                        <button onClick={handleGetStats} className="predictBtn m-auto bg-orange">Get Stats</button>
                    </Col>
                </Row>
                <Row>
                    <h4 className="mr-1 bg-green">{fighter}</h4>
                    <Col>
                        <p className="white-txt">{fighterHeight}</p>
                        <p className="white-txt">{fighterWeight}</p>
                        <p className="white-txt">{fighterSAPM}</p>
                    </Col>
                    <Col>
                        <p className="white-txt">{fighterReach}</p>
                        <p className="white-txt">{fighterStance}</p>
                        <p className="white-txt">{fighterSLPM}</p>
                    </Col>
                    <Col>
                        <p className="white-txt">{fighterRecord}</p>
                        <p className="white-txt">{fighterDOB}</p>
                        <p className="white-txt">{fighterSTRA}</p>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default StatsCard;