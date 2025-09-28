import './style.css';
function Projects(){
    const details=[
        {
            id:1,
            name:'Movie-Mania',
            image: 'mm.png',
            github: 'https://github.com/Aaryaa-10/Movie-Mania',
            demo: "https://celadon-longma-0b2e63.netlify.app/",
        },
        {
            id:2,
            name:'Cine-Match',
            image: 'cine.png',
            github: 'https://github.com/Aaryaa-10/Cine-Match',
            demo: "https://aaryaa-10.github.io/Cine-Match/",

        },
         {
            id:3,
            name:'Fits-Galleria',
            image: 'fits.png',
            github: 'https://github.com/Aaryaa-10/Fits-Gallery',
            demo: "https://elaborate-halva-c04a37.netlify.app/",

        },
         {
            id:4,
            name:'BookVilla',
            image: 'book.png',
            github: 'https://github.com/Aaryaa-10/Book-Villa',
            demo: "https://idyllic-gingersnap-434d55.netlify.app/",

        }
    ];
    return(
        <div>
            <div className='container'>
            {
                details.map((data)=>(
                    <div key={data.id} className='card'>
                        <h1 className='pro-name'>{data.name}</h1>
                        <img className='pro-img' src={`/images/${data.image}`} alt={data.id} />

                        <div className='btn-grp'>

                        <a
                            href={data.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                            
                        >
                            GitHub
                        </a>

                        <a
                            href={data.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                            
                        >
                            Demo
                        </a>
                        </div>
                    </div>
                )
                    
                )
            }
            </div>
            
        </div>
    )
}
export default Projects;