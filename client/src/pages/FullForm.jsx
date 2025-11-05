import React, { useState } from 'react'
import ProgressBar from '../components/commens/ProgressBar';
import FormPage1 from './FormPage1';
import FormPage2 from './FormPage2';
import FormPage3 from './FormPage3';
import '../App.css';
function FullForm() {
    const [currentPage, setCurrentPage] = useState(1);
    const [formData, setFormData] = useState({
        page1:{},
        page2:{},
        page3:{}
    });
    const handleNext = (data, pageNumber) => {
        setCurrentPage((prev) => Math.min(prev + 1, 3));
        setFormData((prev) => ({
            ...prev,
            [`page${pageNumber}`]: data
        }));
    };

    const handleBack = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    const handleSubmit = () => {
        const dataToSubmit = {
            ...formData.page1,
            ...formData.page2,
            ...formData.page3
        };
        
        console.log('Final Submitted Data:', dataToSubmit);
        alert('Form submitted! (Add your logic here)');
    };



    return (
        <div className="app">
      
            <div className="form-container">
                <ProgressBar currentStep={currentPage} totalSteps={3} />

                {currentPage === 1 && <FormPage1 onNext={handleNext} />}
                {currentPage === 2 && <FormPage2 onNext={handleNext} onBack={handleBack} />}
                {currentPage === 3 && <FormPage3 onSubmit={handleSubmit} onBack={handleBack} />}
            </div>
        </div>
    );
}






export default FullForm