import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import {NavMain, NavKaraoke, NavMembers} from '/src/Components';

const Navbar = ({children}) => {
    return (
    <nav className="navbar sticky-top navbar-expand-lg" id="navbar-scroll">
        <div className="container-fluid justify-content-center">
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
            <ul className="nav nav-pills text-center justify-content-center">
               {children}
            </ul>
            </div>
            
        </div>
    </nav>
    );
  }

  export default Navbar;