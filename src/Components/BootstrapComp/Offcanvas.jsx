function Offcanvas(){
    return (
        <div class="offcanvas offcanvas-bottom" tabindex="-1" id="offcanvasBottom" aria-labelledby="offcanvasBottomLabel">
        <div class="offcanvas-header text-center">
            <h5 class="offcanvas-title" id="offcanvasBottomLabel">Search not found</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body small text-center">
            Your search was not found.
        </div>
        </div>
    );
}

export default Offcanvas;