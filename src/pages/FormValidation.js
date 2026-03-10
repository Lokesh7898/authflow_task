import React, { useState } from 'react';

function FormValidation() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: ""
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.mobile) {
            alert("All Fields Required");
            return;
        }
        setSubmittedData(formData);
    }

    const resetForm = () => {
        setFormData({ name: "", email: "", mobile: "" });
    }

    return (
        <div>
            <h3>Form Validation</h3>

            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" className="form-control mb-2" value={formData.name} onChange={handleChange} />
                <input type="email" name="email" placeholder="Email" className="form-control mb-2" value={formData.email} onChange={handleChange} />
                <input type="text" name="mobile" placeholder="Mobile" className="form-control mb-2" value={formData.mobile} onChange={handleChange} />

                <button className="btn btn-success me-2">Submit</button>
                <button className="btn btn-secondary" type="button" onClick={resetForm}>Reset</button>
            </form>

            {
                submittedData && (
                    <div className="mt-3">
                        <h5>Submitted Data</h5>
                        <p>Name: {submittedData.name}</p>
                        <p>Email: {submittedData.email}</p>
                        <p>Mobile: {submittedData.mobile}</p>
                    </div>
                )
            }
        </div>
    )
}

export default FormValidation;