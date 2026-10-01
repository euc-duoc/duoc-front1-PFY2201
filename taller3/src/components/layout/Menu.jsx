function Menu() {
    return <div className="navbar navbar-expand-sm bg-body-tertiary py-0">
        <div className="container-fluid">
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mx-auto me-auto mb-2 mb-lg-0">
                    <li className="nav-item ">
                        <a className="nav-link active fs-5 fw-bold" aria-current="page" href="#">Novelas</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link active fs-5 fw-bold" aria-current="page" href="#">Autoayuda</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link active fs-5 fw-bold" aria-current="page" href="#">Novelas</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link active fs-5 fw-bold text-decoration-underline" aria-current="page" href="#">Otros</a>
                    </li>                           
                </ul>
            </div>
        </div>
    </div>
}

export default Menu