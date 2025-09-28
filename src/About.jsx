import { FaReact, FaJava, FaHtml5, FaCss3Alt, FaJsSquare } from "react-icons/fa";
function About(){
    return(
        <div>
            <h1 className="about">About Me!</h1>
            <p className="para1">I'm Arya — a Computer Science student, frontend developer, and creative enthusiast.
                I love building modern, interactive web applications that blend technology with creativity. 
                I specialize in React, JavaScript, and crafting intuitive user experiences. Currently, I'm looking for opportunities to apply my skills in impactful projects and grow as a developer.</p>
           <p className="para3">Beyond tech, I'm passionate about dance, movies, and exploring creative ideas. I believe in staying curious, experimenting, and always learning something new.</p>
            <h3 className="prof">Professional Skillset</h3>
               <div className="skill-container">
                <div className='skill-card'><h1>REACT</h1> <FaReact id='icon'/></div>
                <div className='skill-card'><h1>JAVA</h1> <FaJava id='icon'/></div>
                <div  className='skill-card'><h1>JS</h1>  <FaJsSquare id='icon'/> </div>
                <div  className='skill-card'><h1>HTML</h1> <FaHtml5 id='icon'/></div>
                <div  className='skill-card'><h1>CSS</h1> <FaCss3Alt id='icon'/></div>
                </div>
           
        </div>
    )
}
export default About;