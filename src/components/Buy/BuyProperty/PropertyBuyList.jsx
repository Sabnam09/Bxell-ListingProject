/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import "./PropertyBuyList.css";
import BuyListsImg_1 from '../../../assets/Images/buy-1.jpg';
import BuyListsImg_2 from '../../../assets/Images/buy-4.jpg';
import BuyListsImg_3 from '../../../assets/Images/buy-2.jpg';
import Restaurent_1 from '../../../assets/Images/restaurant-939435_640.jpg';
import Restaurent_2 from '../../../assets/Images/restaurant-with-green-leaf-ceiling_763111-305022.avif';
import Sectots_1 from '../../../assets/Images/malll.jpg';
import Sectots_2 from '../../../assets/Images/technologyimgg.jpg';
import { IoLocation } from 'react-icons/io5';
import { FaHeart, FaPhoneAlt, FaRegHeart } from 'react-icons/fa'; // Added icons
import { NavLink } from 'react-router-dom';

function PropertyBuyList() {
    const [activeTab, setActiveTab] = useState('business');
    const [wishlist, setWishlist] = useState({}); // Store wishlist state for each item
    const [businessPrice, setBusinessPrice] = useState(0);  // State for business price range
    const [propertyPrice, setPropertyPrice] = useState(0);  // State for property price range

    // Handlers for price range changes
    const handleBusinessPriceChange = (event) => {
        setBusinessPrice(event.target.value);
    };

    const handlePropertyPriceChange = (event) => {
        setPropertyPrice(event.target.value);
    };

    const handleWishlistClick = (index) => {
        setWishlist((prevState) => ({
            ...prevState,
            [index]: !prevState[index] // Toggle the wishlist state (true/false)
        }));
    };

    const buyListing = [
        {
            to: "/beautiful-beach",
            img: Restaurent_1,
            title: "Running restaurant for sale",
            price: "82,00,000",
            city: "Bengaluru",
            interested: 10, // Added interested count
        },
        {
            to: "/beautiful-beach",
            img: Restaurent_2,
            title: "Running restaurant for sale",
            price: "2,81,00,000",
            city: "Mumbai",
            interested: 5,
        },
        {
            to: "/beautiful-beach",
            img: Restaurent_1,
            title: "Running restaurant for sale",
            price: "82,00,000",
            city: "Bengaluru",
            interested: 8,
        },
        {
            to: "/beautiful-beach",
            img: Restaurent_1,
            title: "Running restaurant for sale",
            price: "12,42,00,000",
            city: "Chennai",
            interested: 12,
        },
    ];

    const buyListingProperty = [
        {
            title: "1200SQ OFFICE SPACE for RENT",
            img: BuyListsImg_1,
            price: "2,00,000",
            city: "Bengaluru",
            sale: "N/A",
            interested: 3,
        },
        {
            img: BuyListsImg_2,
            title: "1200SQ OFFICE SPACE for RENT",
            price: "1,17,00,000",
            city: "Mumbai",
            sale: "N/A",
            interested: 7,
        },
        {
            img: BuyListsImg_3,
            title: "4BHK HOUSE for sale",
            price: "12,42,00,000",
            city: "Hydrabad",
            sale: "N/A",
            interested: 3,
        },
        {
            img: BuyListsImg_2,
            title: "1200SQ OFFICE SPACE for RENT",
            price: "1,17,00,000",
            city: "Mumbai",
            sale: "N/A",
            interested: 9,
        },
    ];

    const buyListingPropertySectors = [
        {
            title: "RETAIL",
            img: Sectots_1,
            price: "2,00,000",
            city: "Bengaluru",
            sale: "N/A",
            interested: 12,
        },
        {
            title: "TECHNOLOGY",
            img: Sectots_2,
            price: "1,17,00,000",
            city: "Mumbai",
            sale: "N/A",
            interested: 4,
        },
    ];

    return (
        <>
            <section className='propertyBuyListingSec'>
                <div className="container">
                    <div className="row">
                        <div className="col-3">
                            <div className="propertyBuyListingfilterBox">
                                <div className="tab-buttons">
                                    <button
                                        className={`tab-button ${activeTab === 'business' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('business')}
                                    >
                                        Business
                                    </button>
                                    <button
                                        className={`tab-button ${activeTab === 'property' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('property')}
                                    >
                                        Property
                                    </button>
                                </div>
                                <h6>Filter Options</h6>
                                {/* Filter Options for Business */}
                                {activeTab === 'business' && (
                                    <>
                                        <div className="filter-group">
                                            <label>Business Type</label>
                                            <select className="form-select" aria-label="Business Type">
                                                <option value="">Select Type</option>
                                                <option value="restaurant">Restaurant</option>
                                                <option value="retail">Retail</option>
                                                <option value="service">Service</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Open/Close</label>
                                            <select className="form-select" aria-label="Open/Close">
                                                <option value="">Select Status</option>
                                                <option value="open">Open</option>
                                                <option value="closed">Closed</option>
                                            </select>
                                        </div>

                                        <div className="filter-group">
                                            <label>State</label>
                                            <select className="form-select" aria-label="State">
                                                <option value="">Select State</option>
                                                <option value="california">California</option>
                                                <option value="texas">Texas</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Country</label>
                                            <select className="form-select" aria-label="Country">
                                                <option value="">Select Country</option>
                                                <option value="usa">USA</option>
                                                <option value="canada">Canada</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Location</label>
                                            <select className="form-select" aria-label="Location">
                                                <option value="">Select Location</option>
                                                <option value="bengaluru">Bengaluru</option>
                                                <option value="mumbai">Mumbai</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Price Range (Business)</label>
                                            <input
                                                type="range"
                                                min="0"
                                                max="1000000"
                                                step="10000"
                                                value={businessPrice}
                                                onChange={handleBusinessPriceChange}
                                                className="form-range"
                                            />
                                            <div className="price-value">Selected Price: ₹{businessPrice}</div>
                                        </div>
                                    </>
                                )}

                                {/* Filter Options for Property */}
                                {activeTab === 'property' && (
                                    <>
                                        <div className="filter-group">
                                            <label>Property Type</label>
                                            <select className="form-select" aria-label="Property Type">
                                                <option value="">Select Type</option>
                                                <option value="office">Office</option>
                                                <option value="house">House</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Open/Close</label>
                                            <select className="form-select" aria-label="Open/Close">
                                                <option value="">Select Status</option>
                                                <option value="open">Open</option>
                                                <option value="closed">Closed</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>State</label>
                                            <select className="form-select" aria-label="State">
                                                <option value="">Select State</option>
                                                <option value="california">California</option>
                                                <option value="texas">Texas</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Country</label>
                                            <select className="form-select" aria-label="Country">
                                                <option value="">Select Country</option>
                                                <option value="usa">USA</option>
                                                <option value="canada">Canada</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Location</label>
                                            <select className="form-select" aria-label="Location">
                                                <option value="">Select Location</option>
                                                <option value="bengaluru">Bengaluru</option>
                                                <option value="mumbai">Mumbai</option>
                                            </select>
                                        </div>
                                        <div className="filter-group">
                                            <label>Price Range (Property)</label>
                                            <input
                                                type="range"
                                                min="0"
                                                max="5000000"
                                                step="50000"
                                                value={propertyPrice}
                                                onChange={handlePropertyPriceChange}
                                                className="form-range"
                                            />
                                            <div className="price-value">Selected Price: ₹{propertyPrice}</div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="col-9">{activeTab === 'business' && (
                            <div className="row propertyBuyListingRow_1 propertyBuyListingExploreRow">
                                <div className='explorePropertyHed'>
                                    <h5>EXPLORE BUSINESSES (RECOMMENDED)</h5>
                                </div>
                                {buyListing.map((lists, index) => (
                                    <div className="col-lg-6" key={index}>
                                        {/* Wishlist Heart */}
                                        <div
                                            className="wishlist-heart"
                                            onClick={() => handleWishlistClick(index)}
                                        >
                                            {wishlist[index] ? (
                                                <FaHeart className="wishlist-icon" />
                                            ) : (
                                                <FaRegHeart className="wishlist-icon" />
                                            )}
                                        </div>
                                        <div className='propertyBuyListingBox'>
                                            <img className='img-fluid' src={lists.img} alt={lists.title} />
                                            <div className="listing-details">
                                                <div className="title-location">
                                                    <h5>{lists.title}</h5>
                                                    <span className="interested">
                                                        {lists.interested} Interested
                                                    </span>
                                                </div>
                                                <h6>Asking Price: {lists.price}</h6>
                                                <h6>Reported Sale (yearly): <span>{lists.price}</span></h6>
                                                <div className="location-call">
                                                    <h6><IoLocation /> {lists.city}</h6>
                                                    <button className="call-btn">
                                                        Call <FaPhoneAlt />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                            {activeTab === 'property' && (
                                <div className="row propertyBuyListingRow_1">
                                    <div className='explorePropertyHed'>
                                        <h5>EXPLORE PROPERTIES</h5>
                                    </div>
                                    {buyListingProperty.map((listsProperty, index) => (
                                        <div className="col-lg-6" key={index}>
                                            {/* Wishlist Heart */}
                                            <div
                                                className="wishlist-heart"
                                                onClick={() => handleWishlistClick(index)}
                                            >
                                                {wishlist[index] ? (
                                                    <FaHeart className="wishlist-icon" />
                                                ) : (
                                                    <FaRegHeart className="wishlist-icon" />
                                                )}
                                            </div>
                                            <div className='propertyBuyListingBox'>
                                                <img className='img-fluid' src={listsProperty.img} alt={listsProperty.title} />
                                                <div className="title-location">
                                                    <h5>{listsProperty.title}</h5>
                                                    <span className="interested">
                                                        {listsProperty.interested} Interested
                                                    </span>
                                                </div>
                                                <h6>Asking Price: {listsProperty.price}</h6>
                                                <h6>Reported Sale (yearly): <span>{listsProperty.price}</span></h6>
                                                {/* <h6><IoLocation /> {listsProperty.city}</h6> */}
                                                <div className="location-call">
                                                    <h6><IoLocation /> {listsProperty.city}</h6>
                                                    <button className="call-btn">
                                                        Call <FaPhoneAlt />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default PropertyBuyList;
