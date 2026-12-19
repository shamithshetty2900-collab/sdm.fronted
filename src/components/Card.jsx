
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

    const st1 = {
        backgroundColor: '#ffffff',
        color: '#1e293b',
        width: '250px',
        minHeight: '390px',
        border: 'none',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
        textAlign: 'center',
        paddingBottom: '15px',
        transition: '0.3s ease',
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(`http://localhost:5000/ap/delete/${idd}`)
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div
            style={st1}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.18)'
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.12)'
            }}
        >

            <img
                src={image}
                alt={name}
                style={{
                    height: '220px',
                    width: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    backgroundColor: '#f1f5f9',
                }}
            />

            <div style={{ padding: '12px 15px' }}>

                <h3 style={{
                    fontSize: '19px',
                    fontWeight: 'bold',
                    margin: '10px 0',
                    color: '#1e293b',
                    textTransform: 'capitalize',
                }}>
                    {name}
                </h3>

                <h4 style={{
                    fontSize: '20px',
                    color: '#16a34a',
                    margin: '12px 0 18px',
                    fontWeight: 'bold',
                }}>
                    ₹ {price}
                </h4>

                <button
                    onClick={() => handleDelete(pid)}
                    style={{
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        padding: '10px 25px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        width: '100%',
                        transition: '0.3s',
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#b91c1c'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ef4444'}
                >
                    🗑️ Delete Product
                </button>

            </div>
        </div>
    )
}
