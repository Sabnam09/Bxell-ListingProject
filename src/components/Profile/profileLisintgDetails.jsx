/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import "./ProfileListingDetails.css"
import BuyListsImg_1 from '../../assets/Images/printShop.jpg';
import BuyListsImg_2 from '../../assets/Images/stationaryStore.jpg';
import BuyListsImg_3 from '../../assets/Images/printShop.jpg';
import Restaurent_1 from '../../assets/Images/restaurant-939435_640.jpg';
import Restaurent_2 from '../../assets/Images/restaurant-with-green-leaf-ceiling_763111-305022.avif';
import { IoLocation } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';

function ProfileListingDetails() {
    const [soldStatus, setSoldStatus] = useState({
        0: false, // index 0 is unsold
        1: true,  // index 1 is sold
        2: true   // index 2 is sold
    });

    const buyListing = [
        {
            img: BuyListsImg_1,
            title: "Print shop",
            listScore: "62%",
            button: "On",
            sold: false,
        },
        {
            img: BuyListsImg_2,
            title: "Stationary Store",
            listScore: "100%",
            button: "Off",
            sold: true,
        },
        {
            img: BuyListsImg_3,
            title: "Print shop",
            listScore: "88%",
            button: "On",
            sold: true,
        },
    ];

    const toggleSoldStatus = (index) => {
        setSoldStatus(prevStatus => ({
            ...prevStatus,
            [index]: !prevStatus[index]
        }));
    };

    // Function to get the color class based on the score
    const getScoreColorClass = (score) => {
        const percentage = parseInt(score);  // Extract the integer value of score
        if (percentage <= 62) {
            return 'lowScore';  // Red for low score (<= 62%)
        }
        return 'highScore';  // Light green for scores above 62%
    };

    return (
        <>
            <section className='profileListingDetailsSEC'>
                <div className="container">
                    <div className="row">
                        <div className="row propertyBuyListingRow_1 propertyBuyListingExploreRow">
                            {buyListing.map((lists, index) => (
                                <div className="col-lg-4" key={index}>
                                    <div className='propertyBuyListingBox'>
                                        <img className='img-fluid' src={lists.img} alt={lists.title} />
                                        <h3>{lists.title}</h3>
                                        <p className={`listScore ${getScoreColorClass(lists.listScore)}`}>
                                            List Score: <span>{lists.listScore}</span>
                                        </p>

                                        {/* Tick/Untick based on the "On" or "Off" status */}
                                        <div className="onOffStatus">
                                            {lists.button === "On" ? (
                                                <span className="checked">&#10003; On</span>
                                            ) : (
                                                <span className="unchecked">&#10007; Off</span>
                                            )}
                                        </div>

                                        {/* Sold/Unsold Buttons */}
                                        <div className="soldStatus">
                                            {soldStatus[index] ? (
                                                <button className="soldButton" disabled>
                                                    Sold
                                                </button>
                                            ) : (
                                                <button
                                                    className="unsoldButton"
                                                >
                                                    Unsold
                                                </button>
                                                // <button
                                                //     className="unsoldButton"
                                                //     onClick={() => toggleSoldStatus(index)}
                                                // >
                                                //     Unsold
                                                // </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ProfileListingDetails;
