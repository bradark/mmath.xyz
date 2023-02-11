import React from "react";
import Navbar from "./../components/Navbar";
import StatsCard from "../components/StatsCard";

function Stats(){
    return(
        <div>
            <Navbar activeNav={"Stats"}/>
            <StatsCard />
        </div>
    );
}

export default Stats;
