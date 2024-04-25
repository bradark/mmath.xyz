import React from "react";
import Navbar from "./../components/Navbar";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import StatsCard from "../components/StatsCard";
import PredictCard from "../components/PredictCard";
import FightCard from "../components/FightCard";

function Home(){
    return(
        <div>
            <Navbar activeNav={"Home"}/>
            <Container>
                <Row>
                    <Col>
                        <PredictCard />
                    </Col>
                    <Col>
                        <StatsCard />
                    </Col>
                </Row>
                {/*<FightCard />*/}
            </Container>
        </div>
    );
    
}

export default Home;
