function CardCarousel () {
    return ( 
    <>
    <div className="card m-4 float-end">
    <div id="carouselExampleIndicators" className="carousel slide">
        <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div className="carousel-inner">
        <div className="carousel-item active">
        <img src="/assets/Nanashi_Mumei3D.jpg" className="mx-auto d-block" alt="..."/>
        <div className="carousel-caption d-none d-md-block"><h5>3D Model</h5></div>
        </div>
        <div className="carousel-item">
        <img src="/assets/Nanashi_Mumei2D.png" className="mx-auto d-block" alt="..."/>
        <div className="carousel-caption d-none d-md-block"><h5>2D Model</h5></div>
        </div>
        <div className="carousel-item">
        <img src="/assets/Nanashi_Mumei_BEEGSmols.png" className="mx-auto d-block" alt="..."/>
        <div className="carousel-caption d-none d-md-block"><h5>BEEGSmols</h5></div>
        </div>
    </div>
    </div>

    <div className="card-body text-center">
        <h5 className="card-title">Nanashi Mumei</h5>
    </div>
        <ul className="list-group list-group-flush">
            <li className="list-group-item"><strong>Occupation: </strong> Guardian of Civilization</li>
            <li className="list-group-item"><strong>Bday: </strong>4 August</li>
            <li className="list-group-item"><strong>Groups: </strong>Council, Promise, HoloTori, SNOT</li>
        </ul>
    </div>
    </>
    );
}

export default CardCarousel;