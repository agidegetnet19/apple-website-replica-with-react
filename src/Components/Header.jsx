import React from 'react';
import logo from '../images/icons/logo-sm.png';
import search from '../images/icons/search-icon-sm.png';
import cart from '../images/icons/cart-sm.png';
import { Link } from 'react-router-dom';


function Header() {
    return (
        <div className="nav-wrapper fixed-top">
            <div className="container">
                <nav className="navbar navbar-expand-md">
                    <Link className="navbar-brand mx-auto" to="/">
                        <img src={logo} alt="logo icon" />
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav nav-justified w-100 nav-fill">
                            <li className="nav-item"><Link className="nav-link" to="/mac">Mac</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/iphone">iPhone</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/ipad">iPad</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/watch">Watch</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/tv">TV</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/music">Music</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/support">Support</Link></li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/search">
                                    <img src={search} alt="search icon" />
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/cart">
                                    <img src={cart} alt="cart icon" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </div>
    );
}

export default Header;