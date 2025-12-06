// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { Stepper, Step, StepLabel } from '@mui/material';
import './SellPropertyForm.css';

function SellPropertyForm() {
    const [step, setStep] = useState(0);
    const [propertyType, setPropertyType] = useState('');
    const [listingType, setListingType] = useState('');
    const [sqft, setSqft] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [askingPrice, setAskingPrice] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const steps = ['Property Info', 'Property Details'];
    // Error states for validation
    const [errors, setErrors] = useState({
        propertyType: '',
        listingType: '',
        sqft: '',
        description: '',
        location: '',
        askingPrice: '',
        contactNumber: '',
    });

    const handlePropertyTypeChange = (type) => {
        setPropertyType(type);
    };

    const handleListingTypeChange = (event) => {
        setListingType(event.target.value);
    };

    const handleNext = () => {
        // Validate before going to next step
        const currentErrors = { ...errors };

        if (!listingType) currentErrors.listingType = 'Please select a listing type';
        else currentErrors.listingType = '';

        if (!propertyType) currentErrors.propertyType = 'Please select a property type';
        else currentErrors.propertyType = '';

        setErrors(currentErrors);

        // Proceed if no errors
        if (!currentErrors.propertyType && !currentErrors.listingType) {
            setStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
        }
    };

    const handleBack = () => setStep((prevStep) => Math.max(prevStep - 1, 0));

    const validateStep1 = () => {
        const currentErrors = { ...errors };

        if (!sqft) currentErrors.sqft = 'Square footage is required';
        if (!description) currentErrors.description = 'Description is required';
        if (!location) currentErrors.location = 'Location is required';
        if (!askingPrice) currentErrors.askingPrice = 'Asking price is required';
        if (!contactNumber) currentErrors.contactNumber = 'Contact number is required';

        setErrors(currentErrors);

        return !Object.values(currentErrors).some((error) => error);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Validate step 1 (Property details)
        if (step === 1 && !validateStep1()) {
            return; // If validation fails, do not submit
        }

        console.log('Form submitted');
    };

    return (
        <section className="businessListingFormMAinSec">
            <div className="container">
                <div className="row businessListingFormMAinRow">
                    <div className="col-10">
                        <div className="businessListingFormMainBox">
                            <div className="businessListingFormHed">
                                <h4>SELLING PROPERTY FORM</h4>
                            </div>

                            {/* Stepper */}
                            <Stepper activeStep={step} className="mb-3 propertyFormStepper">
                                {steps.map((label, index) => (
                                    <Step key={index}>
                                        <StepLabel>{label}</StepLabel>
                                    </Step>
                                ))}
                            </Stepper>

                            <Form onSubmit={handleSubmit}>
                                <div className="container profileForms">
                                    <div className="row">
                                        {step === 0 && (
                                            <>
                                                <div className="col-7">
                                                    <Form.Group controlId="listingType" className="businessListingFormsDiv">
                                                        <Form.Label>LISTING TYPE</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <Form.Select onChange={handleListingTypeChange}>
                                                            <option value="">Select Listing Type</option>
                                                            <option value="selling">Selling</option>
                                                            <option value="rental">Rental</option>
                                                            <option value="lease">Lease</option>
                                                        </Form.Select>
                                                        {errors.listingType && <small className="text-danger">{errors.listingType}</small>}
                                                    </Form.Group>
                                                </div>
                                                {/* <div className="col-7">
                                                        <Form.Group className="businessListingFormsDiv" controlId="title">
                                                            <Form.Label>TITLE</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Control
                                                                type="text"
                                                                name="title"
                                                                // value={formData.title}
                                                                // onChange={handleChange}
                                                                placeholder="Property Title (Eg: Best Resturant for sale)"
                                                                isInvalid={!!errors.title}
                                                            />
                                                            <Form.Control.Feedback type="invalid">
                                                                {errors.title}
                                                            </Form.Control.Feedback>
                                                        </Form.Group>
                                                    </div> */}
                                                <div className="col-7">
                                                    <Form.Group controlId="propertyType" className="businessListingFormsDiv propertyFormRadio">
                                                        <Form.Label>PROPERTY TYPE</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <div className="row">
                                                        <div className="mb-3 propertyTypeButtons col-3">
                                                            {["House", "Apartment", "Retail Space","Office Space", "Complex Entire Property", "Land"].map((type) => (
                                                                <Button
                                                                    key={type}
                                                                    type="button"
                                                                    className={`btn btn-outline-primary propertyTypeButton ${setPropertyType === type ? "active" : ""
                                                                        }`}
                                                                    onClick={() => handlePropertyTypeChange(type)}
                                                                >
                                                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                                                </Button>
                                                            ))}
                                                        </div>

                                                        </div>
                                                        {errors.propertyType && <small className="text-danger">{errors.propertyType}</small>}
                                                    </Form.Group>
                                                </div>

                                                <div className="col-7 propertyListingSubmitButton">
                                                    <Button variant="" onClick={handleNext} type="button">
                                                        Next
                                                    </Button>
                                                </div>
                                            </>
                                        )}

                                        {step === 1 && (
                                            <>
                                                {propertyType === 'residential' && (
                                                    <div className="col-7">
                                                        <Form.Group controlId="bedrooms" className="businessListingFormsDiv">
                                                            <Form.Label>BEDROOMS</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select>
                                                                <option value="">Choose Bedrooms</option>
                                                                <option value="1">1</option>
                                                                <option value="2">2</option>
                                                                <option value="3">3</option>
                                                                <option value="4+">4+</option>
                                                            </Form.Select>
                                                        </Form.Group>
                                                    </div>
                                                )}
                                                {propertyType === 'commercial' && (
                                                    <div className="col-7">
                                                        <Form.Group controlId="rooms" className="businessListingFormsDiv">
                                                            <Form.Label>NO. OF ROOMS</Form.Label>
                                                            <span className='vallidateRequiredStar'>*</span>
                                                            <Form.Select>
                                                                <option value="">Choose Number of Rooms</option>
                                                                <option value="1">1</option>
                                                                <option value="2">2</option>
                                                                <option value="3">3</option>
                                                                <option value="4+">4+</option>
                                                            </Form.Select>
                                                        </Form.Group>
                                                    </div>
                                                )}
                                                <div className="col-7">
                                                    <Form.Group controlId="sqft" className="businessListingFormsDiv">
                                                        <Form.Label>SQ.FT</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <Form.Control
                                                            type="text"
                                                            value={sqft}
                                                            onChange={(e) => setSqft(e.target.value)}
                                                            placeholder="SQ.FT"
                                                        />
                                                        {errors.sqft && <small className="text-danger">{errors.sqft}</small>}
                                                    </Form.Group>
                                                </div>
                                                <div className="col-7">
                                                    <Form.Group controlId="description" className="businessListingFormsDiv">
                                                        <Form.Label>DESCRIPTION</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <Form.Control
                                                            type="text"
                                                            value={description}
                                                            onChange={(e) => setDescription(e.target.value)}
                                                            placeholder="TELL US ABOUT YOUR BUSINESS, PRODUCT OR SERVICE "
                                                        />
                                                        {errors.description && <small className="text-danger">{errors.description}</small>}
                                                    </Form.Group>
                                                </div>
                                                <div className="col-7">
                                                    <Form.Group controlId="location" className="businessListingFormsDiv">
                                                        <Form.Label>LOCATION</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <Form.Control
                                                            type="text"
                                                            value={location}
                                                            onChange={(e) => setLocation(e.target.value)}
                                                            placeholder="Location"
                                                        />
                                                        {errors.location && <small className="text-danger">{errors.location}</small>}
                                                    </Form.Group>
                                                </div>
                                                <div className="col-7">
                                                    <Form.Group controlId="askingPrice" className="businessListingFormsDiv">
                                                        <Form.Label>ASKING PRICE</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <Form.Control
                                                            type="text"
                                                            value={askingPrice}
                                                            onChange={(e) => setAskingPrice(e.target.value)}
                                                            placeholder="Asking Price"
                                                        />
                                                        {errors.askingPrice && <small className="text-danger">{errors.askingPrice}</small>}
                                                    </Form.Group>
                                                </div>
                                                <div className="col-7">
                                                    <Form.Group controlId="contactNumber" className="businessListingFormsDiv">
                                                        <Form.Label>CONTACT NUMBER</Form.Label>
                                                        <span className='vallidateRequiredStar'>*</span>
                                                        <Form.Control
                                                            type="text"
                                                            value={contactNumber}
                                                            onChange={(e) => setContactNumber(e.target.value)}
                                                            placeholder="Contact Number"
                                                        />
                                                        {errors.contactNumber && <small className="text-danger">{errors.contactNumber}</small>}
                                                    </Form.Group>
                                                </div>
                                                <div className="col-12 propertyListingSubmitButton">
                                                    {step > 0 && (
                                                        <Button variant="secondary" onClick={handleBack} type="button" className="me-2">
                                                            Back
                                                        </Button>
                                                    )}
                                                    <Button variant="primary" type="submit">
                                                        Submit
                                                    </Button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SellPropertyForm;
