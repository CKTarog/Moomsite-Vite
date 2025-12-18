const NavKaraoke = () => {
    return (
    <>
        <button type="button" class="btn" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Back
        </button>
        <li class="nav-item">
        <a class="nav-link" href="#Archived">Archived</a>
        </li>
        <li class="nav-item">
        <a class="nav-link" href="#Unarchived">Unarchived</a>
        </li>
        <li class="nav-item">
        <a class="nav-link" href="#Collab">Collab</a>
        </li>
        <li class="nav-item">
        <a class="nav-link" href="/members">CouncilRyS</a>
        </li>
        <div class="input-group mx-5 my-2" role="search">
            <input class="form-control" type="search" placeholder="Search" aria-label="Search"/>
            <button class="btn" type="submit" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom" aria-controls="offcanvasBottom">Search</button>
        </div>
    </>
    );
}

export default NavKaraoke;