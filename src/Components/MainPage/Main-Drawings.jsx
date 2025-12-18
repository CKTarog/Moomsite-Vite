function Drawings() {
    return (
        <div className="row">
        <h3>Drawings</h3>
        <div className="col-md-4">
        <figure>
            <img src="/assets/nightmare.png"/>
            <figcaption>"Mistake"<time dateTime="2021-09-21 "> Sep 21, 2021</time></figcaption>
        </figure>
        </div>
        <div className="col-md-4">
        <figure>
            <img src="/assets/holoen.png"/>
            <figcaption>"HoloEn Illustrations"<time dateTime="2022-02-22 "> Feb 22, 2022</time></figcaption>
        </figure>
        </div>
        <div className="col-md-4">
        <figure>
            <img src="/assets/peacock.png"/>
            <figcaption>"Reine"<time dateTime="2021-08-31 "> Aug 31, 2021</time></figcaption>
        </figure>
        </div>
        </div>
    );
}

export default Drawings;