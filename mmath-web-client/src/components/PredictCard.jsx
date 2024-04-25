import React, {useState, useEffect} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import VersusLine from "./VersusLine";

var fighterData = require('../data/fighters.json'); 

const API = "127.0.0.1:5000";

function PredictCard(props){
    const [fighterOne, setFighterOne] = useState("");
    const [fighterTwo, setFighterTwo] = useState("");
    const [prediction, setPrediction] = useState("");
    const [confidence, setConfidence] = useState("");
    const [fighterOneInputValue, setFighterOneInputValue] = useState('');
    const [fighterTwoInputValue, setFighterTwoInputValue] = useState('');
    const [fighterOneDropdownItems, setFighterOneDropdownItems] = useState([]);
    const [fighterTwoDropdownItems, setFighterTwoDropdownItems] = useState([]);
    const [dropdownData, setDropdownData] = useState(["james sdfh","dsfsd sdf","brady ahlkness"]); //["Fighter 1", "Fighter 2"
    const [vs, toggleVs] = useState("");

    function searchFighterData(str){
        console.log(str)
        let result = [];
        for(let i = 0; i < fighterData.length; i++){
            if(fighterData[i].fighter.toLowerCase().includes(str.toLowerCase())){
                result.push(fighterData[i].fighter)
            }
        }
        if(result.length === 0){
            result = []
    }
      result = result.slice(0, 10);
      return result;
    }

    async function handlePredict(event){
        fetch(`http://${API}/predict_winner/${fighterOne}/${fighterTwo}`, {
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
        }

    const handleFighterOneInputChange = async (event) => {
      let fighterOneSearchResult = searchFighterData(event.target.value);
      //if (searchResult === "CANNOT FIND"){return;}
      //let dropdownDataCopy = dropdownItems;
      //dropdownDataCopy.push(searchResult);
      //setDropdownItems(dropdownDataCopy);
      setFighterOneDropdownItems(fighterOneSearchResult);
      setFighterOneInputValue(fighterOneSearchResult);
      fighterOneDropdownItems.push(fighterOneSearchResult);
      
    };

    const handleFighterTwoInputChange = async (event) => {
      let fighterTwoSearchResult = searchFighterData(event.target.value);
      //if (searchResult === "CANNOT FIND"){return;}
      //let dropdownDataCopy = dropdownItems;
      //dropdownDataCopy.push(searchResult);
      //setDropdownItems(dropdownDataCopy);
      setFighterTwoDropdownItems(fighterTwoSearchResult);
      setFighterTwoInputValue(fighterTwoSearchResult);
      fighterTwoDropdownItems.push(fighterTwoSearchResult);
    }


    return(
      <div>
      <Container className="predictCard m-25">
        <Row>
        <Col>
          <h4 className="m-25 solid-txt white-txt">Predict</h4>
          <p className="white-txt">Entered names will auto-fill. </p>
            <Dropdown>
              <Dropdown.Toggle variant="secondary" id="dropdown-basic">
                <InputGroup className="mb-2 mw-5 m-auto">
                  <InputGroup.Text className="fighter-input bg-blue">Fighter One</InputGroup.Text>
                  <Form.Control className="fighter-input bg-blue opac-75" onChange={handleFighterOneInputChange} aria-label="fighter-one" 
                    onFocus={(e) => {Dropdown.Menu.show()}}
                  />
                </InputGroup>
              <h5>{fighterOne}</h5>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {fighterOneDropdownItems.map((item, index) => (
                  <Dropdown.Item key={index} value={item} onClick={() => setFighterOne(item)}>{item}</Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            <p></p>
            <Dropdown>
              <Dropdown.Toggle variant="secondary" id="dropdown-basic">
                <InputGroup className="mb-2 mw-5 m-auto">
                  <InputGroup.Text className="fighter-input bg-red">Fighter Two</InputGroup.Text>
                  <Form.Control className="fighter-input bg-red opac-75" onChange={handleFighterTwoInputChange} aria-label="fighter-two" 
                    onFocus={(e) => {Dropdown.Menu.show()}}
                  />
                </InputGroup>
              <h5>{fighterTwo}</h5>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {fighterTwoDropdownItems.map((item, index) => (
                  <Dropdown.Item key={index} value={item} onClick={() => setFighterTwo(item)}>{item}</Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
            <p></p>
            <button onClick={handlePredict} className="predictBtn m-auto bg-orange">Predict</button>
            <h4 className="mr-1 bg-green">{prediction}</h4>
            <h4 className="mr-1 bg-green">{confidence}</h4>
        </Col>
        </Row>
      </Container>
      </div>   
    );
}

export default PredictCard;