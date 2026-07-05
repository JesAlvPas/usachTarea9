import logo from '../../assets/img/header/Logo.svg'

function Menu() {
    return (
        <header className="header">
            <nav className="header__nav">
                <img className="header__logo" src={logo} alt="Imagen de logo"/>
                    <ul className="header__list">
                        <li className="header__items">Inicio</li>
                        <li className="header__items">Contenido</li>
                        <li className="header__items">Nosotros</li>
                    </ul>
                    <div className="dropdown ">
                        <button className="dropdown__btn bg-transparent btn btn-secondary dropdown-toggle" type="button"
                            data-bs-toggle="dropdown" aria-expanded="false">
                            Menu
                        </button>
                        <ul className="dropdown-menu">
                            <li><a className="dropdown-item" href="#">Inicio</a></li>
                            <li><a className="dropdown-item" href="#">Contenido</a></li>
                            <li><a className="dropdown-item" href="#">Nosotros</a></li>
                        </ul>
                    </div>
            </nav>
            <div className="header__container">
                <h2 className="header__title">Start your unforgettable
                    journey with us</h2>
            </div>
        </header>
    );
}

export default Menu;