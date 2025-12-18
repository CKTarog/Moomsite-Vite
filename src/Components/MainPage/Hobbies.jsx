function Hobbies({children}) {
    return (
        <div id="Hobbies" className="m-2 p-4">
        <h2>Hobbies</h2>
            <p>Moom loves to <mark>sing</mark> and draw the most.</p>
            {children}
        </div>
    );
}

export default Hobbies;