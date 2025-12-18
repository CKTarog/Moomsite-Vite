function LikesDislikes() {
    return (
         <div id="LikesnDislikes">
        <h2 className="m-2 p-4">Likes and Dislikes</h2>
        <div className="row justify-content-around pb-4">
        <div className="col-4">
        <h4>Likes</h4>
        <ul>
            <li>Obtaining knowledge</li>
            <li>Vegetable Broth</li>
            <li>Drawing stuff</li>
            <li><mark>Singing things</mark></li>
        </ul>
        </div>
        <div className="col-4">
        <h4>Dislikes</h4>
        <ul>
            <li>Forgetting Stuff</li>
            <li>Mud</li>
            <li style={{color: "rgb(87, 65, 38)", textShadow: `
            0 0 5px rgb(211, 171, 125),
            0 0 10px rgb(211, 171, 125),
            0 0 20px rgb(255, 205, 148)`}}>Printers</li>
            <li>Mosquitos</li>
        </ul>
        </div>
        </div>
    </div>
    );
}

export default LikesDislikes;