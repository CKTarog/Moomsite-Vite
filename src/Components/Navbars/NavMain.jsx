const NavMain = () => {
    return (
    <>
        <li className="nav-item">
        <a className="nav-link" href="#Hoo" id="myText" onClick={() => setPage('MainPage')}>Hoo?</a>
        </li>
        <li className="nav-item">
        <a className="nav-link" href="#LikesnDislikes">Likes/Dislikes</a>
        </li>
        <li className="nav-item">
        <a className="nav-link" href="#Hobbies">Hobbies</a>
        </li>
        <li className="nav-item">
        <a className="nav-link" href="/karaoke">Karaokes</a>
        </li>
        <li className="nav-item">
        <a className="nav-link" href="/members">CouncilRyS</a>
        </li>
    </>
    );
}
export default NavMain;