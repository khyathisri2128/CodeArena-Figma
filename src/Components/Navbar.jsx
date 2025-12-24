import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
    const location = useLocation();
    const underlineRef = useRef(null);
    const navRefs = useRef({});

    const navItems = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Coding", path: "/coding" },
        { name: "MCQ'S", path: "/mcqs" },
    ];

    const activePath = location.pathname;

    useEffect(() => {
        const current = navRefs.current[activePath];
        if (current && underlineRef.current) {
            underlineRef.current.style.width = `${current.offsetWidth}px`;
            underlineRef.current.style.left = `${current.offsetLeft}px`;
        }
    }, [activePath]);

    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm fixed-top py-3">
            <div className="container-fluid px-4">

                {/* LOGO */}
                <Link className="navbar-brand" to="/">
                    <div className="brand-wrapper">
                        <img
                            src="https://codegnan.com/wp-content/uploads/2025/04/cropped-Codegnan-Destination-New-Logo-e1745992388557.png"
                            alt="Codegnan"
                            className="codegnan-logo"
                        />
                        <div className="brand-text">
                            <span className="brand-code">Code</span>
                            <span className="brand-arena">Arena</span>
                        </div>
                    </div>
                </Link>

                {/* TOGGLE */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* NAV CONTENT */}
                <div className="collapse navbar-collapse" id="mainNavbar">

                    <ul className="navbar-nav mx-auto position-relative">
                        {navItems.map((item) => (
                            <li className="nav-item px-lg-3" key={item.path}>
                                <Link
                                    ref={(el) => (navRefs.current[item.path] = el)}
                                    to={item.path}
                                    className={`nav-link ${activePath === item.path ? "active-link" : ""
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                        <span ref={underlineRef} className="moving-underline"></span>
                    </ul>

                    {/* BUTTONS ONLY ON HOME */}
                    {activePath === "/" && (
                        <div className="d-flex gap-3">
                            <Link to="/signup" className="btn btn-outline-custom">
                                Signup
                            </Link>
                            <Link to="/login" className="btn btn-outline-custom">
                                Login
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
