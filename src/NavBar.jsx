import {Link} from 'react-router-dom';
import './style.css';
function NavBar(){
    return (
        <div className='nav'>
            <Link className='links' to='/'>Home</Link>
            <Link className='links' to='/about'>About</Link>
            <Link className='links' to='/projects'>Projects</Link>
            <Link className='links' to='/resume'>Resume</Link>
            
        </div>
    )
}
export default NavBar;