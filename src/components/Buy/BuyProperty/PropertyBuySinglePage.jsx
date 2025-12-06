/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import React from 'react';
import { Button } from 'react-bootstrap';
import BuyListsImg_1 from '../../../assets/Images/buy-1.jpg';
import { IoLocation } from 'react-icons/io5';
import Header from '../../Header/Header';
import Footer from '../../Footer/Footer';
import ScrollToTop from '../../ScrollToTop/ScrollToTop';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'; // Import Google Maps components
import './PropertyBuySinglePage.css'; // Import the CSS file

function PropertyBuySinglePage() {
    const mapStyles = {
        height: "400px",
        width: "100%"
    };

    const defaultCenter = {
        lat: 12.9716, // Latitude for Bengaluru
        lng: 77.5946  // Longitude for Bengaluru
    };

    return (
        <>
            <Header />
            <section className='propertyBuyListingSec'>
                <div className="container">
                    <div className="row propertyBuyListingRow_1 propertySinglePage">
                        <div className="col-6">
                            <img className='' src={BuyListsImg_1} alt="Property" />
                        </div>
                        <div className="col-6">
                            <div className=''>
                                <h1>Running restaurant for sale</h1>
                                <div className='boldBorder'></div>
                                <h6>Asking Price: 82,00,000</h6>
                                <h6>Reported sale (yearly): 82,00,000</h6>
                                <h6><IoLocation />  Bengaluru</h6>
                                <h6>BUSINESS TYPE: Restaurant</h6>
                                <div className="col-4 aa">
                                    <h5>REPORTED TURNOVER (ANNUALLY):</h5>
                                    <p>1,20,00,000</p>
                                </div>
                                <div className="col-4 aa">
                                    <h5>EBITDA MARGIN (PROFITABILITY):</h5>
                                    <p>12%</p>
                                </div>
                                <div className="col-4 aa">
                                    <h5>BUSINESS STATUS: </h5>
                                    <p>ACTIVE</p>
                                </div>
                            </div>
                        </div>

                        <div className="row mt-5 ddd">
                            <h5>Description</h5>
                            <p>
                                Are you looking for a thriving, turn-key business in the heart of Bengaluru? Our restaurant is a well-established, profitable restaurant with a loyal customer base and a reputation for outstanding food and service. With a diverse menu that features fresh, locally sourced ingredients, and a welcoming atmosphere, this restaurant appeals to a wide range of diners—from casual lunch-goers to those celebrating special occasions.
                                Located in a prime, high-traffic area, the restaurant benefits from excellent visibility and steady footfall. It comes fully equipped with modern kitchen appliances, a stylish interior, and a skilled, experienced staff ready to stay on board. The business has proven profitability with strong year-over-year growth, and there’s ample opportunity to expand operations or introduce new services like catering or delivery.
                            </p>

                            <div className="col-4">
                                <h5>YEAR OF ESTABLISHMENT:</h5>
                                <p>2017</p>
                            </div>

                            <div className="col-4">
                                <h5>PRODUCT AND SERVICES</h5>
                                <p>INDIAN CUISINE, CHINESE CUISINE</p>
                            </div>

                            <div className="col-4">
                                <h5>NUMBER OF EMPLOYEES</h5>
                                <p>16</p>
                            </div>

                            <div className="col-6">
                                <h5>📁 2 DOCUMENTS VERIFIED ✔️</h5>
                            </div>
                            <div className="col-12 mt-4 callNowbutnn">
                                <Button type="">Call Now</Button>
                            </div>
                        </div>

                        <div className='mapLocationDiv'>
                        <iframe style={{width:'100%'}} src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d117751.84198819361!2d75.91362559999999!3d22.737715199999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1729612784784!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                            {/* <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
                                <GoogleMap
                                    mapContainerStyle={mapStyles}
                                    zoom={13}
                                    center={defaultCenter}
                                >
                                 
                                    <Marker position={defaultCenter} />
                                </GoogleMap>
                            </LoadScript> */}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <ScrollToTop />
        </>
    );
}

export default PropertyBuySinglePage;
