/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { Stepper, Step, StepLabel } from '@mui/material';
import './SellBusinessForm.css'; // Import the CSS file
import { useNavigate } from 'react-router-dom';
import { propertyForm } from '../../../API/action';

function SellBusinessForm() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState({});
    const steps = ['Business Info', 'Business Details'];
    const userId = localStorage.getItem('userLoginId')

    const [formData, setFormData] = useState({
        user_id: userId,
        business_type: '',
        title: '',
        description: '',
        product_service: '',
        country: '',
        state: '',
        city: '',
        no_of_employee: '',
        listed_by: '',
        location: '',
        year_of_establishment: '',
        ebitda_margin: '',
        reported_turnover_from: '',
        reported_turnover_to: '',
        you_are: '',
        business_link: '',
        asking_price: '',
        phone_number: '',
        current_status: '',
        file_name: '',
        profit_percentage: "40%",
    });
    console.log('formData',formData);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        
        if (type === 'file') {
            // Store the file name instead of the full file object
            const fileName = files[0]?.name; // Get just the file name
            
            console.log("Selected file name:", fileName);
    
            // Update formData with just the file name (string)
            setFormData((prev) => ({
                ...prev,
                [name]: fileName,  // Store just the file name as a string
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };
    
    


    const handleNext = () => {
        // Validate only step 0 fields when clicking "Next"
        const currentErrors = validateStep(0); // Validate step 0 fields only
        if (Object.keys(currentErrors).length === 0) {
            setStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
            setErrors({});
        } else {
            setErrors(currentErrors);
        }
    };

    const handleBack = () => setStep((prevStep) => Math.max(prevStep - 1, 0));
    // Validation logic for Step 0 (Business Info)
    const validateStep = (step) => {
        const newErrors = {};
        if (step === 0) {
            if (!formData.business_type) newErrors.business_type = "Business Type is required.";
            if (!formData.title) newErrors.title = "Title is required.";
        }
        return newErrors;
    };

    // Validation logic for Step 1 (Business Details)
    const validateOnSubmit = () => {
        console.log('validateOnSubmit123 called');
        const newErrors = {};
        if (!formData.description) newErrors.description = "Description is required.";
        // if (!formData.product_service) newErrors.product_service = "Product & Services are required.";
        if (!formData.country) newErrors.country = "Country is required.";
        if (!formData.state) newErrors.state = "State is required.";
        if (!formData.city) newErrors.city = "City is required.";
        if (!formData.listed_by) newErrors.listed_by = "Listed By is required.";
        if (!formData.asking_price) newErrors.asking_price = "Asking Price is required.";
        if (!formData.reported_turnover_from) newErrors.reported_turnover_from = "Turnover Min Value is required.";
        if (!formData.reported_turnover_to) newErrors.reported_turnover_to = "Turnover Max Value is required.";
        if (!formData.current_status) newErrors.current_status = "Current Status is required.";
        if (!formData.you_are) newErrors.you_are = "User Role is required.";
        if (!formData.phone_number) newErrors.phone_number = "Mobile Number is required.";
        return newErrors;
    };

    const handleFormSubmit = (e) => {
        console.log('handleFormSubmit123 called');
        e.preventDefault();
    };

    const submitt = () => {
        // Validate Step 1 fields when clicking "Submit"
        const submitErrors = validateOnSubmit();
        if (Object.keys(submitErrors).length === 0) {
            // No errors, submit the form data
            console.log("Form data submitted:", formData);
            // API callling business form
            propertyForm(formData)
            setErrors({});
            navigate('/');
        } else {
            // Show errors if there are any
            setErrors(submitErrors);
        }
    }

    return (
        <>
            <section className='businessListingFormMAinSec'>
                <div className="container">
                    <div className="row businessListingFormMAinRow">
                        <div className="col-10">
                            <div className='businessListingFormMainBox'>
                                <div className='businessListingFormHed'>
                                    <h4>SELLING BUSINESS FORM</h4>
                                </div>
                                <Stepper activeStep={step} className='businessformStepper'>
                                    {steps.map((label, index) => (
                                        <Step key={index}>
                                            <StepLabel>{label}</StepLabel>
                                        </Step>
                                    ))}
                                </Stepper>

                                <Form onSubmit={handleFormSubmit}>
                                    <div className="container profileForms">
                                        <div className="row">
                                            {step === 0 && (
                                                <>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="businessType">
                                                            <Form.Label>BUSINESS TYPE</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select
                                                                name="business_type"
                                                                value={formData.business_type}
                                                                onChange={handleChange}
                                                                isInvalid={!!errors.business_type}
                                                            >
                                                                <option value="">Select Business Type</option>
                                                                <option value="other">Other</option>
                                                                <option value="restaurant">Restaurant</option>
                                                                <option value="manufacturing">Manufacturing</option>
                                                                <option value="retail">Retail</option>
                                                                <option value="wholeseller">Wholeseller</option>
                                                                <option value="construction">Construction</option>
                                                                <option value="realstate">Real State</option>
                                                            </Form.Select>
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.business_type}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="title">
                                                            <Form.Label>TITLE</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Control
                                                                type="text"
                                                                name="title"
                                                                value={formData.title}
                                                                onChange={handleChange}
                                                                placeholder="Business Title (Eg: Best Resturant for sale)"
                                                                isInvalid={!!errors.title}
                                                            />
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.title}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                </>
                                            )}

                                            {step === 1 && (
                                                <>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="description">
                                                            <Form.Label>DESCRIPTION</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Control
                                                                type="text"
                                                                name="description"
                                                                value={formData.description}
                                                                onChange={handleChange}
                                                                placeholder="Tell us about your Business,Product or Services "
                                                                isInvalid={!!errors.description}
                                                            />
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.description}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="country">
                                                            <Form.Label>COUNTRY</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select
                                                                name="country"
                                                                value={formData.country}
                                                                onChange={handleChange}
                                                                isInvalid={!!errors.country}
                                                            >
                                                                <option value="">Select Country</option>
                                                                <option value="USA">USA</option>
                                                                <option value="Canada">Canada</option>
                                                                <option value="UK">UK</option>
                                                                <option value="Australia">Australia</option>
                                                            </Form.Select>
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.country}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="state">
                                                            <Form.Label>STATE</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select
                                                                name="state"
                                                                value={formData.state}
                                                                onChange={handleChange}
                                                                isInvalid={!!errors.state}
                                                            >
                                                                <option value="">Select State</option>
                                                                <option value="maharashtra">Maharashtra</option>
                                                                <option value="karnataka">Karnataka</option>
                                                                <option value="kerala">Kerala</option>
                                                                <option value="punjab">Punjab</option>
                                                            </Form.Select>
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.state}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="city">
                                                            <Form.Label>TOWn/CITY</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select
                                                                name="city"
                                                                value={formData.city}
                                                                onChange={handleChange}
                                                                isInvalid={!!errors.city}
                                                            >
                                                                <option value="">Select City</option>
                                                                <option value="mumbai">Mumbai</option>
                                                                <option value="bengaluru">Bengaluru</option>
                                                                <option value="delhi">Delhi</option>
                                                                <option value="hyderabad">Hyderabad</option>
                                                            </Form.Select>
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.city}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group controlId="location" className="businessListingFormsDiv">
                                                            <Form.Label>LOCATION</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Control
                                                                type="text"
                                                                name="location" // Ensure this matches the key in formData
                                                                value={formData.location}
                                                                onChange={handleChange}
                                                                placeholder="Location"
                                                            />
                                                            {errors.location && <small className="text-danger">{errors.location}</small>}
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="productServices">
                                                            <Form.Label>PRODUCT AND SERVICES</Form.Label>
                                                            <Form.Control
                                                                type="text"
                                                                name="product_service"
                                                                value={formData.product_service}
                                                                onChange={handleChange}
                                                                placeholder="Product & Services"
                                                            />
                                                        </Form.Group>
                                                    </div>



                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="yearEstablished">
                                                            <Form.Label>YEAR OF ESTABLISHMENT</Form.Label>
                                                            <Form.Select
                                                                name="year_of_establishment"
                                                                value={formData.year_of_establishment}
                                                                onChange={handleChange}
                                                            >
                                                                <option value="">Choose Year</option>
                                                                {[...Array(50)].map((_, i) => (
                                                                    <option key={i} value={2000 + i}>{2000 + i}</option>
                                                                ))}
                                                            </Form.Select>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="listedBy">
                                                            <Form.Label>LISTED BY</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select
                                                                name="listed_by"
                                                                value={formData.listed_by}
                                                                onChange={handleChange}
                                                                isInvalid={!!errors.listed_by}
                                                            >
                                                                <option value="">Choose Listed By</option>
                                                                <option value="businessowner">Business Owner</option>
                                                                <option value="businessbroker">Business Broker</option>
                                                                <option value="representative">Representative</option>
                                                                <option value="founder">Founder</option>
                                                            </Form.Select>
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.listed_by}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="noOfEmployees">
                                                            <Form.Label>NUMBER OF EMPLOYEES</Form.Label>
                                                            <Form.Select
                                                                name="no_of_employee"
                                                                value={formData.no_of_employee}
                                                                onChange={handleChange}
                                                            >
                                                                <option value="">Choose No. of Employees</option>
                                                                <option value="1">1</option>
                                                                <option value="2">2</option>
                                                                <option value="3">3</option>
                                                                <option value="4">4</option>
                                                                <option value="5">5</option>
                                                                <option value="6">6</option>
                                                                <option value="7">7</option>
                                                                <option value="8">8</option>
                                                                <option value="9">10</option>
                                                            </Form.Select>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="asking_price">
                                                            <Form.Label>ASKING PRICE</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Control
                                                                type="text"
                                                                name="asking_price"
                                                                value={formData.asking_price}
                                                                onChange={handleChange}
                                                                placeholder="Asking Price"
                                                                isInvalid={!!errors.asking_price}
                                                            />
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.asking_price}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="reportedTurnover">
                                                            <Form.Label>TURNOVER RANGE (Yearly)</Form.Label>
                                                            <span className="validateRequiredStar">*</span>
                                                            <div className="d-flex gap-3">
                                                                <Form.Control
                                                                    type="text"
                                                                    name="reported_turnover_from"
                                                                    value={formData.reported_turnover_from}
                                                                    onChange={handleChange}
                                                                    placeholder="Eg: 1,00,000 "
                                                                    isInvalid={!!errors.reported_turnover_from}
                                                                />
                                                                <span>TO</span>
                                                                <Form.Control
                                                                    type="text"
                                                                    name="reported_turnover_to"
                                                                    value={formData.reported_turnover_to}
                                                                    onChange={handleChange}
                                                                    placeholder="Eg: 1,50,000x"
                                                                    isInvalid={!!errors.reported_turnover_to}
                                                                />
                                                            </div>
                                                            <div>
                                                                {errors.reported_turnover_from && (
                                                                    <Form.Control.Feedback type="invalid">
                                                                        {errors.reported_turnover_from}
                                                                    </Form.Control.Feedback>
                                                                )}
                                                                {errors.reported_turnover_to && (
                                                                    <Form.Control.Feedback type="invalid">
                                                                        {errors.reported_turnover_to}
                                                                    </Form.Control.Feedback>
                                                                )}
                                                            </div>
                                                        </Form.Group>
                                                    </div>


                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="ebitdaMargin">
                                                            <Form.Label>EBITDA MARGIN (PROFIT PERCENTAGE)</Form.Label>
                                                            <Form.Select
                                                                name="ebitda_margin"
                                                                value={formData.ebitda_margin}
                                                                onChange={handleChange}
                                                                aria-label="Select EBITDA Margin"
                                                            >
                                                                <option value="">Select EBITDA Margin</option>
                                                                <option value="1-5">1% - 5%</option>
                                                                <option value="5-10">5% - 10%</option>
                                                                <option value="10-15">10% - 15%</option>
                                                                <option value="15-20">15% - 20%</option>
                                                                <option value="20-30">20% - 30%</option>
                                                                <option value="30-40">30% - 40%</option>
                                                                <option value="40-50">40% - 50%</option>
                                                                <option value="50-60">50% - 60%</option>
                                                                <option value="60-70">60% - 70%</option>
                                                                <option value="70-80">70% - 80%</option>
                                                                <option value="80-90">80% - 90%</option>
                                                                <option value="90-99">90% - 99%</option>
                                                            </Form.Select>
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7 additionalDetails">
                                                        <h6>ADDITIONAL DETAILS;</h6>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="you_are">
                                                            <Form.Label>YOU ARE?</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select
                                                                name="you_are"
                                                                value={formData.you_are}
                                                                onChange={handleChange}
                                                                aria-label="Select your role"
                                                                isInvalid={!!errors.you_are}

                                                            >
                                                                <option value="">Select Your Role</option>
                                                                <option value="business-owner">Business Owner</option>
                                                                <option value="representative">Representative</option>
                                                                <option value="business-broker">Business Broker</option>
                                                                <option value="founder">Founder</option>
                                                            </Form.Select>
                                                            {errors.you_are && (
                                                                <div className="invalid-feedback d-block">
                                                                    {errors.you_are}
                                                                </div>
                                                            )}
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="business_link">
                                                            <Form.Label>BUSINESS WEBSITE LINK : </Form.Label>
                                                            <Form.Control
                                                                type="text"
                                                                name="business_link"
                                                                value={formData.business_link}
                                                                onChange={handleChange}
                                                                placeholder="Paste your website link here"
                                                                isInvalid={!!errors.business_link}
                                                            />
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.business_link}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>


                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="file_name">
                                                            <Form.Label>CHOOSE IMAGE</Form.Label>
                                                            <Form.Control
                                                                type="file"
                                                                name="file_name"  // Corrected name attribute (without trailing space)
                                                                onChange={handleChange}
                                                                accept="image/*"  // Only allow image files
                                                            />
                                                        </Form.Group>
                                                    </div>

                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsRadioDiv">
                                                            <Form.Label>CURRENT STATUS</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <div className='businessListingFormsRadioDivMAIN'>
                                                                <Form.Check
                                                                    type="radio"
                                                                    label="Running"
                                                                    name="current_status"
                                                                    id="current_statusRunning"
                                                                    value="Running"
                                                                    onChange={handleChange}
                                                                // isInvalid={!!errors.current_status}
                                                                />
                                                                <Form.Check
                                                                    type="radio"
                                                                    label="Closed"
                                                                    name="current_status"
                                                                    id="current_statusClosed"
                                                                    value="closed"
                                                                    onChange={handleChange}
                                                                // isInvalid={!!errors.current_status}
                                                                />
                                                            </div>
                                                            {errors.current_status && (
                                                                <div className="invalid-feedback d-block">
                                                                    {errors.current_status}
                                                                </div>
                                                            )}
                                                        </Form.Group>
                                                    </div>
                                                    <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="phone_number">
                                                            <Form.Label>MOBILE NUMBER</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Control
                                                                type="text"
                                                                name="phone_number"
                                                                value={formData.phone_number}
                                                                onChange={handleChange}
                                                                placeholder="Mobile Number"
                                                                isInvalid={!!errors.phone_number}
                                                            />
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.phone_number}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div>
                                                </>
                                            )}

                                            <div className="col-12 businesListingSubmitButton">
                                                {step > 0 && (
                                                    <Button variant="secondary" onClick={handleBack} type="button">
                                                        Back
                                                    </Button>
                                                )}
                                                {step < steps.length - 1 ? (
                                                    <Button variant="primary" onClick={handleNext} type="button">
                                                        Next
                                                    </Button>
                                                ) : (
                                                    <Button variant="primary" type="submit" onClick={submitt}>
                                                        Submit
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </Form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default SellBusinessForm;
