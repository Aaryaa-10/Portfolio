import './App.css';
import Home from './Home';
import Resume from './Resume';
import About from './About';
import Projects from './Projects';
import NavBar from './NavBar';
import './style.css';
import {BrowserRouter as Router,Routes, Route  } from 'react-router-dom';
function App(){
  return (
    <>
    <Router>
      <NavBar/>
      
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/resume' element={<Resume/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/projects' element={<Projects/>}></Route>
        
      </Routes>
    </Router>
    
    </>
  )
}
export default App;

  
