import './style.css';
function Home(){
    return(
        <div className='home-intro'>
            <div>
            <h1 className='hy'>Hello!</h1>
            <h2 className='name'>I'm Arya Amoriya</h2>
            <h2 className='role'>Front-End React Developer</h2>
            <p>Based in Delhi-NCR</p>
        </div>
        <div >
            <img  className='me' src="\images\me.jpg" alt="me" />
        </div>
        </div>
        
    )
}
export default Home;