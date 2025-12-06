/* eslint-disable no-unused-vars */
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Blog.css'; // Import a CSS file for custom styles

function Blog() {
    return (
        <>
            <section className='homeBlogSec'>
                <div className="container">
                    <div className="row">
                        <div className="col-12 homeBlogHed">
                            <h5>Latest Tips & Blog</h5>
                            <p>Discover & connect with top-rated local businesses</p>
                        </div>
                        <div className="col-lg-3 col-md-6 homeBlogBox">
                            <NavLink className="image-link">
                                <div className="image-container">
                                    <img
                                        src="https://ulisting.utouchdesign.com/ulisting_ltr/images/blog-compact-post-04.jpg"
                                        alt="Place"
                                        className="card-img-top"
                                    />
                                    <div className="overlay">
                                        <h6 className="overlay-text">The Most Popular New top Places Listing</h6>
                                        <div>                                        <button className="overlay-button">22 Jan 2022</button>
                                        </div>
                                        <p className='overlay-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, odio.</p>
                                    </div>
                                </div>
                            </NavLink>
                        </div>
                        <div className="col-lg-3 col-md-6 homeBlogBox">
                            <NavLink className="image-link">
                                <div className="image-container">
                                    <img
                                        src='https://ulisting.utouchdesign.com/ulisting_ltr/images/blog-compact-post-03.jpg'
                                        alt="Place"
                                        className="card-img-top"
                                    />
                                    <div className="overlay">
                                        <h6 className="overlay-text">The Most Popular New top Places Listing</h6>
                                        <div>                                        <button className="overlay-button">22 Jan 2022</button>
                                        </div>
                                        <p className='overlay-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, odio.</p>
                                    </div>
                                </div>
                            </NavLink>
                        </div>
                        <div className="col-lg-3 col-md-6 homeBlogBox">
                            <NavLink className="image-link">
                                <div className="image-container">
                                    <img
                                        src="https://ulisting.utouchdesign.com/ulisting_ltr/images/blog-compact-post-02.jpg"
                                        alt="Place"
                                        className="card-img-top"
                                    />
                                    <div className="overlay">
                                        <h6 className="overlay-text">The Most Popular New top Places Listing</h6>
                                        <div>                                        <button className="overlay-button">22 Jan 2022</button>
                                        </div>
                                        <p className='overlay-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, odio.</p>
                                    </div>
                                </div>
                            </NavLink>
                        </div>
                        <div className="col-lg-3 col-md-6 homeBlogBox">
                            <NavLink className="image-link">
                                <div className="image-container">
                                    <img
                                        src="https://ulisting.utouchdesign.com/ulisting_ltr/images/blog-compact-post-04.jpg"
                                        alt="Place"
                                        className="card-img-top"
                                    />
                                    <div className="overlay">
                                        <h6 className="overlay-text">The Most Popular New top Places Listing</h6>
                                        <div>                                        <button className="overlay-button">22 Jan 2022</button>
                                        </div>
                                        <p className='overlay-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, odio.</p>
                                    </div>
                                </div>
                            </NavLink>
                        </div>
                        {/* Repeat for other blog images if necessary */}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Blog;
