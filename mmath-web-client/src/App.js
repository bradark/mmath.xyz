import './App.css';
import {BrowserRouter as Router, 
        Routes,
        Route, } from "react-router-dom";
import Home from "./pages/Home";
import Predict from "./pages/Predict";
import Stats from "./pages/Stats";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="*" element={<NotFoundPage />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/predict" element={<Predict />}></Route>
          <Route path="/stats" element={<Stats />}></Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
