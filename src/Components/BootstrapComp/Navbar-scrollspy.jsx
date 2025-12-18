function ScrollSpy({ children }) {
    return (
        <div data-bs-spy="scroll" data-bs-target="#navbar-scroll" data-bs-root-margin="0px 0px -40%" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex="0">
            {children}
        </div>
    );
}

export default ScrollSpy;
