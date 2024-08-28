import {Box, Card, CardContent} from '@mui/material';
import React, { useState, useEffect } from 'react';
function NextFightCard() {

    const [upcomingFights, setUpcomingFights] = useState([]);

    useEffect(() => {
        const response = fetch(`http://127.0.0.1:5000/get_next_fights`);
        response.then((res) => res.json()).then((data) => {
            setUpcomingFights(data.upcoming_fights);
        });
    }, []);

    return(
        <div>
        <Card sx={{ minWidth: 275, borderTop: '4px solid rgb(189, 38, 40)', marginBottom: '50px' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <h2>Upcoming Fights</h2>
                {upcomingFights.map((fight, index) => (
                    <Card key={index} sx={{ margin: '10px', width: '90%'}}>
                        <CardContent>
                            <h4>{fight.fight_title}</h4>
                            <p>{fight.fight_date}</p>
                            <p>{fight.fight_location}</p>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Card>
        </div>
    )
}

export default NextFightCard;