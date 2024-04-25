import React, {useState, useEffect} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

function VersusLine(props){

    if(props.fighterOne == "CANNOT FIND"){
        return(
            <div>
                <Col>
                    <Row>
                    </Row>
                    <Row>
                        <h5 className="mr-1 error-txt">{props.fighterOne}</h5>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.vs}</h5>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.fighterTwo}</h5>
                    </Row>
                    <Row>
                    </Row>
                </Col>
            </div>   
        );
    }else if(props.fighterTwo == "CANNOT FIND"){
        return(
            <div>
                <Col>
                    <Row>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.fighterOne}</h5>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.vs}</h5>
                    </Row>
                    <Row>
                        <h5 className="mr-1 error-txt">{props.fighterTwo}</h5>
                    </Row>
                    <Row>
                    </Row>
                </Col>
            </div>   
        );
    }else{
        return(
            <div>
                <Col>
                    <Row>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.fighterOne}</h5>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.vs}</h5>
                    </Row>
                    <Row>
                        <h5 className="mr-1 white-txt">{props.fighterTwo}</h5>
                    </Row>
                    <Row>
                    </Row>
                </Col>
            </div>   
        );
    }

}

export default VersusLine;