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
                <Row>
                    <Col>
                    </Col>
                    <Col>
                        <h5 className="mr-1 error-txt">{props.fighterOne}</h5>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.vs}</h5>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.fighterTwo}</h5>
                    </Col>
                    <Col>
                    </Col>
                </Row>
            </div>   
        );
    }else if(props.fighterTwo == "CANNOT FIND"){
        return(
            <div>
                <Row>
                    <Col>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.fighterOne}</h5>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.vs}</h5>
                    </Col>
                    <Col>
                        <h5 className="mr-1 error-txt">{props.fighterTwo}</h5>
                    </Col>
                    <Col>
                    </Col>
                </Row>
            </div>   
        );
    }else{
        return(
            <div>
                <Row>
                    <Col>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.fighterOne}</h5>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.vs}</h5>
                    </Col>
                    <Col>
                        <h5 className="mr-1 white-txt">{props.fighterTwo}</h5>
                    </Col>
                    <Col>
                    </Col>
                </Row>
            </div>   
        );
    }

}

export default VersusLine;