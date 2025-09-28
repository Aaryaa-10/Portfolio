import './style.css';
function Resume() {
    return (
        <div>
            <a className='download-btn'
                href="/resume.pdf"
                download="Arya-Amoriya-Resume.pdf"> Download Resume </a>
            <div className="resume-con">
                <div className='resume'> <img src='\images\Resume1.png' alt="Resume1" /></div>
                <div className='resume'> <img src="\images\Resume2.png" alt="Resume1" /></div>
            </div>


        </div>


    )
}
export default Resume;