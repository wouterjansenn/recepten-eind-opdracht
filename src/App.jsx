import './App.css'
import {Routes, Route} from 'react-router-dom';
import Navigation from "./componets/Navigation.jsx";
import HomePage from "./pages/homepage/HomePage.jsx";

function App() {
  return (
    <>
        <Navigation/>
      <Routes>
          <Route path="/" element={<HomePage/>}/>
      </Routes>
    </>
  )
}

export default App
