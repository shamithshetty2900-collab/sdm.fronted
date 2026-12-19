
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [product, setproduct] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSumbit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/ap/add", data)
            console.log(res)
            alert("data saved")
        } catch (error) {
            console.log(error)
            alert("data not saved")
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/ap/ret")
            setproduct(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const styles = {
        page: {
            minHeight: "100vh",
            background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
            padding: "40px 20px",
            fontFamily: "Arial, sans-serif",
        },
        container: {
            maxWidth: "1100px",
            margin: "auto",
        },
        heading: {
            textAlign: "center",
            color: "#1e293b",
            fontSize: "32px",
            marginBottom: "30px",
            fontWeight: "bold",
        },
        form: {
            maxWidth: "450px",
            margin: "0 auto 45px",
            padding: "30px",
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        },
        label: {
            display: "block",
            fontSize: "15px",
            fontWeight: "600",
            color: "#334155",
            marginBottom: "8px",
        },
        input: {
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
            boxSizing: "border-box",
            backgroundColor: "#f8fafc",
        },
        button: {
            width: "100%",
            padding: "13px",
            background: "linear-gradient(135deg, #2563eb, #4f46e5)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(37,99,235,0.25)",
        },
        sectionHeading: {
            textAlign: "center",
            color: "#1e293b",
            fontSize: "26px",
            marginBottom: "25px",
        },
        products: {
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
        }
    }

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                <h1 style={styles.heading}>🛍️ Product Management</h1>

                <div style={styles.form}>
                    <h2 style={{ textAlign: "center", color: "#334155", marginBottom: "25px" }}>
                        Add New Product
                    </h2>

                    <label style={styles.label}>Product Name</label>
                    <input
                        style={styles.input}
                        type="text"
                        placeholder="Enter product name"
                        name="pname"
                        onChange={handleChange}
                        value={data.pname}
                    />

                    <label style={styles.label}>Product Price (₹)</label>
                    <input
                        style={styles.input}
                        type="number"
                        placeholder="Enter product price"
                        name="pprice"
                        onChange={handleChange}
                        value={data.pprice}
                    />

                    <label style={styles.label}>Product Image URL</label>
                    <input
                        style={styles.input}
                        type="text"
                        placeholder="Enter image URL"
                        name="pimage"
                        onChange={handleChange}
                        value={data.pimage}
                    />

                    <button
                        style={styles.button}
                        onClick={handleSumbit}
                        onMouseOver={(e) => e.currentTarget.style.background = "#1d4ed8"}
                        onMouseOut={(e) => e.currentTarget.style.background = "linear-gradient(135deg, #2563eb, #4f46e5)"}
                    >
                        + Add Product
                    </button>
                </div>

                <h2 style={styles.sectionHeading}>Our Products</h2>

                <div style={styles.products}>
                    {product.map((prod, shami) => (
                        <Card
                            key={shami}
                            image={prod.pimage}
                            name={prod.pname}
                            price={prod.pprice}
                            pid={prod._id}
                        />
                    ))}
                </div>

            </div>
        </div>
    )
}
