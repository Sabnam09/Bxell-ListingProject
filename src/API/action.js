/* eslint-disable no-unused-vars */
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from '../axios'
import Swal from "sweetalert2";
import { toast } from "react-toastify";

export const propertyForm = async (formData) => {
    try {
        const response = await axios.post("/add-business-sale", formData, {
            headers: {
                "Content-Type": "application/json", // Ensures you're sending JSON data
            }
        });
        if (response.status !== 200) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        console.log('Data:', response.data);
        return response.data;
    } catch (error) {
        console.error("Error occurred:", error);
    }
};



