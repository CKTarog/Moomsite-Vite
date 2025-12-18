import { useEffect, useState } from 'react';
import '/src/App.css'

function Header({title}) {
    const [count, setCount] = useState(0);
    const [darkTheme, setTheme] = useState(false);
    const OhHI = new Audio('/assets/HI.mp3');
    const Screech = new Audio('/assets/owlscreech.mp3');

    useEffect(() => {
        if (darkTheme) {
            document.body.classList.add('darkmode');
        } else {
            document.body.classList.remove('darkmode');
        }
    }, [darkTheme]);

    const Berries = () => {
        if (count < 25) {
            OhHI.play();
            setCount(count + 1);
        } else {
            Screech.play();
            alert("THATS ENOUGHHH");
            setCount(0);
        }
    }
    return (
    <header className="container-fluid ps-4 p-3 d-flex align-items-center">
        <a className="navbar-brand d-flex align-items-center me-auto" href="https://www.youtube.com/channel/UC3n5uGu18FoCy23ggWWp8tA" target="_blank" id="Top">
            <img src="/assets/shestare.png" alt="Logo" width="60" height="60" className="d-inline-block align-text-top"/>
            {title}
        </a>
        <div className="d-flex align-items-center mt-3 me-2">
            <button className="btn btn-sm" onClick={Berries}><img src="/assets/sweetberries.png" width="20px" height="20px"/></button>
            <p className="mb-0">{count === 0 ? "-" : count}</p>
        </div>
        <button className="btn btn-sm mt-3 float-end" id="themebtn" onClick={() => setTheme(!darkTheme)}>{darkTheme ? "Light" : "Dark"}</button>
    </header>
    );
}

export default Header;