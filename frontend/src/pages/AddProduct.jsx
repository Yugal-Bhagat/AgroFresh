import React, { useState } from "react";
import "./AddProduct.css";

const AddProduct = () => {

    const [form, setForm] = useState({
        name: "",
        price: "",
        stock: "",
        quantityUnit: "",
        category: "",
        description: "",
        image: ""
    });

    const [errors, setErrors] = useState({});

    // ✅ VALIDATION FUNCTION
    const validateField = (name, value) => {
        let error = "";

        switch (name) {
            case "name":
                if (!value.trim()) error = "Product name is required";
                break;

            case "price":
                if (!value) error = "Price is required";
                else if (isNaN(value)) error = "Price must be a number";
                else if (Number(value) <= 0) error = "Price must be greater than 0";
                break;

            case "stock":
                if (!value) error = "Stock is required";
                else if (isNaN(value)) error = "Stock must be a number";
                else if (Number(value) < 0) error = "Stock cannot be negative";
                break;

            case "quantityUnit":
                if (!value.trim()) error = "Unit is required";
                break;

            case "category":
                if (!value.trim()) error = "Category is required";
                break;

            case "image":
                if (!value.trim()) error = "Image URL is required";
                break;

            case "description":
                if (!value.trim()) error = "Description is required";
                break;

            default:
                break;
        }

        return error;
    };

    // ✅ HANDLE CHANGE (REAL-TIME VALIDATION)
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({ ...form, [name]: value });

        const error = validateField(name, value);

        setErrors((prev) => ({
            ...prev,
            [name]: error
        }));
    };

    // ✅ HANDLE SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();

        // validate all fields before submit
        let newErrors = {};

        for (let key in form) {
            const error = validateField(key, form[key]);
            if (error) newErrors[key] = error;
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return; // stop submit
        }

        const token = localStorage.getItem("token");

        try {
            const res = await fetch("http://localhost:5000/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...form,
                    images: [form.image]
                })
            });

            const data = await res.json();

            if (res.ok) {
                alert("Product added successfully");

                // reset form
                setForm({
                    name: "",
                    price: "",
                    stock: "",
                    quantityUnit: "",
                    category: "",
                    description: "",
                    image: ""
                });

                setErrors({});
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="add-product-page">
            <div className="add-product-container">
                <h2 className="page-title">Add New Product</h2>

                <form className="add-product-form" onSubmit={handleSubmit} autoComplete="off">

                    {/* NAME */}
                    <div className="form-group">
                        <input
                            name="name"
                            id="product-name"
                            placeholder=" "
                            value={form.name}
                            onChange={handleChange}
                            className={errors.name ? "error-input" : ""}
                        />
                        <label htmlFor="product-name">Product Name</label>
                        {errors.name && <p className="error-text">{errors.name}</p>}
                    </div>

                    {/* PRICE + STOCK */}
                    <div className="form-row">
                        <div className="form-group">
                            <input
                                type="number"
                                name="price"
                                id="product-price"
                                placeholder=" "
                                value={form.price}
                                onChange={handleChange}
                                className={errors.price ? "error-input" : ""}
                            />
                            <label htmlFor="product-price">Price</label>
                            {errors.price && <p className="error-text">{errors.price}</p>}
                        </div>

                        <div className="form-group">
                            <input
                                type="number"
                                name="stock"
                                id="product-stock"
                                placeholder=" "
                                value={form.stock}
                                onChange={handleChange}
                                className={errors.stock ? "error-input" : ""}
                            />
                            <label htmlFor="product-stock">Stock</label>
                            {errors.stock && <p className="error-text">{errors.stock}</p>}
                        </div>
                    </div>

                    {/* UNIT + CATEGORY */}
                    <div className="form-row">
                        <div className="form-group">
                            <input
                                name="quantityUnit"
                                id="product-unit"
                                placeholder=" "
                                value={form.quantityUnit}
                                onChange={handleChange}
                                className={errors.quantityUnit ? "error-input" : ""}
                            />
                            <label htmlFor="product-unit">Unit (kg, litre)</label>
                            {errors.quantityUnit && <p className="error-text">{errors.quantityUnit}</p>}
                        </div>

                        <div className="form-group">
                            <input
                                name="category"
                                id="product-category"
                                placeholder=" "
                                value={form.category}
                                onChange={handleChange}
                                className={errors.category ? "error-input" : ""}
                            />
                            <label htmlFor="product-category">Category</label>
                            {errors.category && <p className="error-text">{errors.category}</p>}
                        </div>
                    </div>

                    {/* IMAGE */}
                    <div className="form-group">
                        <input
                            name="image"
                            id="product-image"
                            placeholder=" "
                            value={form.image}
                            onChange={handleChange}
                            className={errors.image ? "error-input" : ""}
                        />
                        <label htmlFor="product-image">Image URL</label>
                        {errors.image && <p className="error-text">{errors.image}</p>}
                    </div>

                    {/* DESCRIPTION */}
                    <div className="form-group">
                        <textarea
                            name="description"
                            id="product-description"
                            placeholder=" "
                            value={form.description}
                            onChange={handleChange}
                            className={errors.description ? "error-input" : ""}
                        />
                        <label htmlFor="product-description">Description</label>
                        {errors.description && <p className="error-text">{errors.description}</p>}
                    </div>

                    <button className="submit-btn" type="submit">
                        ADD PRODUCT
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddProduct;