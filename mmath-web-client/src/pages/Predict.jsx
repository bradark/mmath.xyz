import React from "react";
import Navbar from "./../components/Navbar";
import PredictCard from "./../components/PredictCard";

function Predict(){
    return(
        <div>
            <Navbar activeNav={"Predict"}/>
            <PredictCard />
        </div>
    );
}

export default Predict;
