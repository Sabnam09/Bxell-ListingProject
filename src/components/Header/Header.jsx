/* eslint-disable no-const-assign */
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaCircleUser } from "react-icons/fa6";
import "./Header.css";
import AuthModal from '../AuthModal/AuthModal';
import headerLogo from '../../assets/Images/BXELL LOGO 3.PNG';
import { useDispatch, useSelector } from 'react-redux';
import { MdLogin } from 'react-icons/md';
import { LuUserPlus } from 'react-icons/lu';
import { userLogout } from '../../API/loginAction';
import { IoMdLogOut } from "react-icons/io";
import { IoLogIn } from "react-icons/io5";
import Swal from "sweetalert2";

function Header() {
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState(''); // Track which modal type to show
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLogin, userDetails } = useSelector((state) => state.loginReducer);

    // Function to open the login/signup modal with the correct tab type
    const handleShow = (type) => {
        setModalType(type); // Set modal type to 'login' or 'signup'
        setShowModal(true);
    };

    // Function to close login/signup modal
    const handleClose = () => setShowModal(false);

    const isActive = (path) => location.pathname === path ? 'active-link' : '';

    const handleLogout = async () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you really want to logout?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, logout!'
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(userLogout({ navigate, dispatch }));
            }
        });
    };

    const handleProfileClick = () => {
        if (isLogin) {
            navigate('/profile'); // Navigate to the profile page if the user is logged in
        } else {
            handleShow('login'); // Show login modal if not logged in
        }
    };

    return (
        <>
            <Navbar expand="lg" className="bg-body-tertiary sticky-top mainNav">
                <Container>
                    <Navbar.Brand as={Link} to='/'>
                        <img
                            src={headerLogo}
                            alt="Logo"
                            className="d-inline-block align-top"
                        />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Item className="navItemSpacing">
                                <Nav.Link as={Link} to='/' className={isActive('/')}>
                                    HOME
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="navItemSpacing">
                                <Nav.Link as={Link} to='/sell' className={isActive('/sell')}>
                                    SELL
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="navItemSpacing">
                                <Nav.Link as={Link} to='/buy' className={isActive('/buy')}>
                                    BUY
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="navItemSpacing">
                                <Nav.Link as={Link} to='/sell-business' className={isActive('/sell-business')}>
                                    SELL BUSINESS
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="navItemSpacing">
                                <Nav.Link as={Link} to='/sell-property' className={isActive('/sell-property')}>
                                    SELL PROPERTY
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="navItemSpacing">
                                <Nav.Link as={Link} to='/aboutUs' className={isActive('/aboutUs')}>
                                    ABOUT
                                </Nav.Link>
                            </Nav.Item>
                        </Nav>

                        <div className='navbarCorner'>
                            {/* {isLogin && (
                                <span className="numNavbar">
                                    {userDetails?.data[0].name || ''}
                                </span>
                            )} */}

                            {/* Login, Signup, and Logout Buttons */}
                            {isLogin ? (
                                <button onClick={handleLogout} className="headerButton headerSigninbtn">
                                    <IoMdLogOut size={20} /> LogOut
                                </button>
                            ) : (
                                <>
                                    <button onClick={() => handleShow('login')} className="headerButton headerSigninbtn">
                                        <IoLogIn size={20} /> Login
                                    </button>
                                    <button onClick={() => handleShow('signup')} className="headerButton headerSigninbtn">
                                        <LuUserPlus size={20} /> Signup
                                    </button>
                                </>
                            )}
                             {/* Profile Icon */}
                             <FaCircleUser
                                size={33}
                                className="headerUserProfile"
                                onClick={handleProfileClick}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* Pass modalType as a prop to AuthModal */}
            <AuthModal show={showModal} onHide={handleClose} modalType={modalType} />
        </>
    );
}

export default Header;
