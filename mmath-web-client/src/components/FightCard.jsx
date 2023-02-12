import React, {useState, useEffect} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

var fightData = require('../data/upcoming_fight.json'); 

const API = "localhost";

function FightCard(props){

    const [fights, setFights] = useState(fightData);

    useEffect(() => {
        const getUpcomingFights = () => {
          fetch(`http://${API}:3007/upcomingfight/getfight`, {
            method: "GET",
          })
            .then((response) => {
              if (response.status === 200) return response.json();
              throw new Error("authentication has been failed!");
            })
            .then((resObject) => {
                console.log(resObject)
              setFights(resObject) 
            })
            .catch((err) => {
              console.log(err);
            });
        };
        getUpcomingFights();
      }, []);

    return(
        <div>
            <Container className="predictCard m-25 bottom-m-25">
                <Row>
                    <Col>
                        <h4 className="m-25 solid-txt white-txt">Upcoming Fight Card</h4>
                        <div className="overflow-auto main-fight-div">
                        {
                            
                            fights.map((data,key) => {
                                return(
                                    <div className="fightListItem">
                                        <p className="m-25 white-txt smallText" key={key}>
                                            {
                                                data.fight
                                            }
                                        </p>
                                    </div>
                                );
                            })
                            
                        }
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>   
    );
}

export default FightCard;