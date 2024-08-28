import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box, Menu, MenuItem, Autocomplete, TextField } from '@mui/material';
import PredictionCard from './PredictionCard';
import NextFightCard  from './NextFightCard';

function App() {

  return (
    <div>
      <AppBar position="static" style={{ backgroundColor: 'rgb(189, 38, 40)' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', marginRight: '10px'}}>
            <img src="/icons8-boxing-64.png" alt="boxing" style={{ marginRight: '10px', width:'50px', height:'50px'}} />
            <Typography variant="h6" style={{ flexGrow: 1, fontWeight: 'bold' }}>
              MMA Math  
              <sub style={{ fontSize: '0.5em' }}> Powered by AI</sub>
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>
      <Container sx={{marginTop: '50px'}}>
        <PredictionCard />
        <p></p>
        <p></p>
        <NextFightCard />
      </Container>
    </div>
  );
}

export default App;