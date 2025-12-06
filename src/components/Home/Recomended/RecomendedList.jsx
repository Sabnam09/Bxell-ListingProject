/* eslint-disable no-unused-vars */
import React from 'react'
import "./RecomendedList.css"
import BuyListsImg_1 from '../../../assets/Images/buy-1.jpg';
import BuyListsImg_2 from '../../../assets/Images/buy-4.jpg';
import BuyListsImg_3 from '../../../assets/Images/buy-2.jpg';
import Restaurent_1 from '../../../assets/Images/restaurant-939435_640.jpg';
import Restaurent_2 from '../../../assets/Images/restaurant-with-green-leaf-ceiling_763111-305022.avif';
import { IoLocation } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';

function RecomendedList() {

    const buyListing = [
        {
            title: "1200SQ OFFICE SPACE for RENT",
            img: BuyListsImg_1,
            price: " 2,00,000",
            city: "Bengaluru",
            sale: "N/A",
        },
        {
            img: BuyListsImg_2,
            title: "1200SQ OFFICE SPACE for RENT",
            price: "1,17,00,000 ",
            city: "Mumbai",
            sale: "N/A",
        },
        {
            img: BuyListsImg_3,
            title: "4BHK HOUSE for sale",
            price: "12,42,00,000",
            city: "Hyderabad",
            sale: "N/A",
        },
        {
            to: "/beautiful-beach",
            img: Restaurent_1,
            title: "Running restaurant for sale",
            price: " 82,00,000",
            city: "Bengaluru",
        },
        {
            img: BuyListsImg_2,
            title: "1200SQ OFFICE SPACE for RENT",
            price: "1,17,00,000 ",
            city: "Mumbai",
            sale: "N/A",
        },
        {
            to: "/beautiful-beach",
            img: Restaurent_2,
            title: "Running restaurant for sale",
            price: "2,81,00,000",
            city: "Mumbai",
        },
        {
            to: "/beautiful-beach",
            img: Restaurent_1,
            title: "Running restaurant for sale",
            price: " 82,00,000",
            city: "Bengaluru",
        },
        {
            img: BuyListsImg_2,
            title: "1200SQ OFFICE SPACE for RENT",
            price: "1,17,00,000 ",
            city: "Mumbai",
            sale: "N/A",
        },
    ]

    return (
        <>
            <section className='homeRecomendedListSEC'>
                <div className="container">
                    <div className='explorePropertyHed homeRecomendedList'>
                        <h6>RECOMMENDED LISTINGS FOR YOU</h6>
                    </div>
                    <div className="row recommendationsClsNameRow_1 recommendationsClsNameExploreRow">
                        {buyListing.map((lists, index) => (
                            <div className="col-lg-3 recommendationsClsNameCOL" key={index}>
                                <div className='recommendationsClsNameBox'>
                                    <img className='img-fluid' src={lists.img} alt={lists.title} />
                                    <h5>{lists.title}</h5>
                                    <h6>Asking Price: <span>{lists.price}</span></h6>
                                    <h6>Reported Sale (yearly): {lists.sale}</h6>
                                    <h6><IoLocation /> {lists.city}</h6>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='exploreMoreListingBtnDiv'>
                        <NavLink to='buy' className='exploreMoreListingBtn'>Explore More Listing</NavLink>
                    </div>
                </div>
            </section>
        </>
    )
}

export default RecomendedList
