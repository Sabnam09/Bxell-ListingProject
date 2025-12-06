/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import "./MainBanner.css";
import { NavLink, useNavigate } from 'react-router-dom';
import { Button, Form, FormControl, Dropdown, DropdownButton, InputGroup } from 'react-bootstrap';
import { MdAddBusiness } from "react-icons/md";
import { LuTableProperties } from "react-icons/lu";
import { FaSearch } from "react-icons/fa";
import ListingLogo from '../../../assets/Images/greenLogo.png';

function MainBanner() {
    const options = [
        { text: 'SELL YOUR', keyword: 'BUSINESS', colorClass: 'business-color' },
        { text: 'SELL YOUR', keyword: 'PROPERTY', colorClass: 'property-color' },
        { text: 'BUY A', keyword: 'BUSINESS', colorClass: 'business-color' },
        { text: 'BUY A', keyword: 'PROPERTY', colorClass: 'property-color' }
    ];

    const [displayText, setDisplayText] = useState(''); // Tracks full text being typed
    const [currentColorClass, setCurrentColorClass] = useState(''); // Color class for keyword
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopIndex, setLoopIndex] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const [selectedCountry, setSelectedCountry] = useState('Select Country'); // State for selected country
    const navigate = useNavigate();

    const handleSell = () => navigate('/sell');
    const handleBuy = () => navigate('/buy');

    useEffect(() => {
        const handleTyping = () => {
            const { text, keyword, colorClass } = options[loopIndex % options.length];
            const fullText = `${text} ${keyword}`;

            if (isDeleting) {
                setDisplayText(prev => prev.slice(0, -1));
                setTypingSpeed(50);
            } else {
                setDisplayText(prev => fullText.slice(0, prev.length + 1));
                setCurrentColorClass(colorClass); // Update color class dynamically
                setTypingSpeed(150);
            }

            if (!isDeleting && displayText === fullText) {
                setTimeout(() => setIsDeleting(true), 1000); // Pause before deleting
            } else if (isDeleting && displayText === '') {
                setIsDeleting(false);
                setLoopIndex(prev => prev + 1);
            }
        };

        const typingInterval = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(typingInterval);
    }, [displayText, isDeleting, typingSpeed, loopIndex, options]);

    const handleSelectCountry = (country) => {
        setSelectedCountry(country);
    };

    return (
        <section className='homeBanner'>
            <div className="overlay"></div>
            <div className="container text-container">
                <div className="col-12 text-center">
                    {/* Typing Text */}
                    <h1 className="banner-title">
                        <span>
                            {displayText.split(' ').map((word, index) => (
                                index === displayText.split(' ').length - 1 ? (
                                    <span key={index} className={currentColorClass}>{word}</span>
                                ) : (
                                    <span key={index}>{word} </span>
                                )
                            ))}
                        </span>
                        <span className="blinking-cursor">|</span>
                    </h1>

                    {/* Sell and Buy Buttons */}
                    <div className='homeBannerSellBuyBtn row'>
                        <div className="buttonWithText homeSell col-md-5">
                            <p className="button-text">List your Business or Property for sale</p>
                            <Button variant="" className="headerSigninbtn" onClick={handleSell}>
                                SELL
                            </Button>
                        </div>
                        <div className="buttonWithText homeBuy col-md-5">
                            <p className="button-text">Discover Business and Property to buy</p>
                            <Button variant="" className="headerSigninbtn" onClick={handleBuy}>
                                BUY
                            </Button>
                        </div>
                        <div className='listingLogo'>
                            <div className="col-5 listingLogoCOL">
                                <img className='img-fluid' src={ListingLogo} alt='error load img' />
                                <div>
                                    <p className='listingLogoCOLP1'>INSTANT LISTING</p>
                                    <p className='listingLogoCOLP2'>ALL STATES</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Icons Section */}
                    <div className="row homeBannerRow">
                        <div className="col-5 col-md-2 boxxCol1">
                            {/* <div className="col-6 col-md-2 homeBannerCOL2"> */}
                            <NavLink to="/sell">
                                <div className='boxx'>
                                    <LuTableProperties />
                                    <h5>Business</h5>
                                </div>
                            </NavLink>
                        </div>
                        <div className="col-5 col-md-2 boxxCol2" >
                            {/* <div className="col-6 col-md-2 homeBannerCOL1" > */}
                            <NavLink to="/sell">
                                <div className='boxx'>
                                    <MdAddBusiness />
                                    <h5>Property</h5>
                                </div>
                            </NavLink>
                        </div>
                    </div>

                    {/* Home search Section */}
                    <Form className="search-form">
                        <div className="row formSearchRow">
                            <div className="col-md-3 col-4 formSearchCOL">
                                <DropdownButton
                                    id="dropdown-basic-button"
                                    title={selectedCountry} // Display selected country
                                    className="country-dropdown"
                                    onSelect={handleSelectCountry}
                                >
                                    <Dropdown.Item eventKey="United States">United States</Dropdown.Item>
                                    <Dropdown.Item eventKey="Canada">Canada</Dropdown.Item>
                                    <Dropdown.Item eventKey="United Kingdom">United Kingdom</Dropdown.Item>
                                    <Dropdown.Item eventKey="Australia">Australia</Dropdown.Item>
                                    {/* Add more countries as needed */}
                                </DropdownButton>
                            </div>
                            <div className="col-md-7 col-8 formSearchCOL">
                                <InputGroup>
                                    <FormControl
                                        type="text"
                                        placeholder="Search a Business , Property for you..."
                                        className="search-input"
                                    />
                                    <InputGroup.Text className="search-icon">
                                        <FaSearch />
                                    </InputGroup.Text>
                                </InputGroup>
                            </div>
                        </div>
                    </Form>
                </div>
            </div>
        </section>
    );
}

export default MainBanner;
