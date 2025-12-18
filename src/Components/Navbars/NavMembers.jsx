function NavMembers() {
    return (
    <>
        <button type="button" className="btn" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Back
        </button>
        <li className="nav-item">
        <a className="nav-link" href="#Council">Council</a>
        </li>
        <li className="nav-item">
        <a className="nav-link" href="#CouncilRyS">CouncilRyS</a>
        </li>
        <li className="nav-item">
        <a className="nav-link" href="#Promise">Promise</a>
        </li>
        <li className="nav-item dropdown">
        <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" role="button" aria-expanded="false">Members</a>
        <ul className="dropdown-menu" id="members-dropdown">
            <li><a className="dropdown-item" href="#Sana">Tsukumo Sana</a></li>
            <li><a className="dropdown-item" href="#Fauna">Ceres Fauna</a></li>
            <li><a className="dropdown-item" href="#Kronii">Ouro Kronii</a></li>
            <li><a className="dropdown-item" href="#Mumei">Nanashi Mumei</a></li>
            <li><a className="dropdown-item" href="#Bae">Hakos Baelz</a></li>
            <li><a className="dropdown-item" href="#IRyS">IRyS</a></li>
        </ul>
        </li>
    </>
    );
}

export default NavMembers;