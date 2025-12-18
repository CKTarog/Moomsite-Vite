function Songs(){
    return (
        <div className="songs">
            <h3>Songs</h3>
            <p>Original Songs</p>
            <section className="imagelinks px-3">
            <div className="row">
            <div className="column">
                <a href="https://www.youtube.com/watch?v=oA0CpI0vCK4" target="_blank">
                <img src="/assets/mumei.jpg"/><div className="overlay"><div className="text">mumei</div></div></a>
            </div>
            <div className="column">
                <a href="https://www.youtube.com/watch?v=xxzw7-sCdnQ" target="_blank">
                <img src="/assets/itsnotaphase.jpg"/><div className="overlay"><div className="text">It's Not a Phase</div></div></a>
            </div>
            <div className="column">
                <a href="https://www.youtube.com/watch?v=Py21QCndbxc" target="_blank">
                <img src="/assets/anewstart.jpg"/><div className="overlay"><div className="text">A New Start</div></div></a>
            </div>
            </div>
            </section>
            <p>Some Cover Songs</p>
            <section className="imagelinks px-3">
            <div className="row">
            <div className="column">
                <a href="https://www.youtube.com/watch?v=RRq4-uktHiI" target="_blank">
                <img src="/assets/dandandondon.jpg"/><div className="overlay"><div className="text">Dan Dan Don Don</div></div></a>
            </div>
            <div className="column">
                <a href="https://www.youtube.com/watch?v=HMRbQT5QEvY" target="_blank"> 
                <img src="/assets/onevoice.jpg"/><div className="overlay"><div className="text">One Voice</div></div></a>
            </div>
            <div className="column">
                <a href="https://www.youtube.com/watch?v=3n1AThmEii8" target="_blank">
                <img src="/assets/bestfriend.jpg"/><div className="overlay"><div className="text">Best Friend</div></div></a>
            </div>
            </div>
            </section>
        </div>
    );
}

export default Songs;