import React from "react";
import Navbar from "./../components/Navbar";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import StatsCard from "../components/StatsCard";
import PredictCard from "../components/PredictCard";

function Home(){
    return(
        <div>
            <Navbar />
            <Container>
                <Row>
                    <Col>
                        <PredictCard />
                    </Col>
                    <Col>
                        <StatsCard />
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Home;
