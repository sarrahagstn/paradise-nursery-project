import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css'; // Opsional jika ingin styling tambahan

function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    
    // Menghitung total item untuk ikon keranjang
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    const plantsArray = [
        {
            category: "Air Purifying",
            plants: [
                { name: "Snake Plant", image: "https://pixabay.com", cost: "$15" },
                { name: "Spider Plant", image: "https://pixabay.com", cost: "$12" },
                { name: "Peace Lily", image: "https://pixabay.com", cost: "$18" },
                { name: "Aloe Vera", image: "https://pixabay.com", cost: "$10" },
                { name: "Boston Fern", image: "https://pixabay.com", cost: "$20" },
                { name: "Rubber Plant", image: "https://pixabay.com", cost: "$25" }
            ]
        },
        {
            category: "Aromatic",
            plants: [
                { name: "Lavender", image: "https://unsplash.com", cost: "$15" },
                { name: "Rosemary", image: "https://unsplash.com", cost: "$12" },
                { name: "Mint", image: "https://unsplash.com", cost: "$10" },
                { name: "Jasmine", image: "https://unsplash.com", cost: "$18" },
                { name: "Lemon Balm", image: "https://unsplash.com", cost: "$14" },
                { name: "Thyme", image: "https://unsplash.com", cost: "$12" }
            ]
        },
        {
            category: "Easy Care",
            plants: [
                { name: "Pothos", image: "https://unsplash.com", cost: "$14" },
                { name: "ZZ Plant", image: "https://unsplash.com", cost: "$22" },
                { name: "Jade Plant", image: "https://unsplash.com", cost: "$16" },
                { name: "Cast Iron Plant", image: "https://unsplash.com", cost: "$28" },
                { name: "Succulent Mix", image: "https://unsplash.com", cost: "$10" },
                { name: "Bamboo Palm", image: "https://unsplash.com", cost: "$30" }
            ]
        }
    ];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    const isPlantInCart = (plantName) => {
        return cartItems.some(item => item.name === plantName);
    };

    return (
        <div>
            <nav className="navbar">
                <a href="/">Home</a>
                <a href="#">Plants</a>
                <div className="cart-icon">
                    🛒 <span>{totalItems}</span>
                </div>
            </nav>

            <div className="product-grid">
                {plantsArray.map((categoryObj, idx) => (
                    <div key={idx}>
                        <h2 className="category-title">{categoryObj.category}</h2>
                        <div className="plant-list">
                            {categoryObj.plants.map((plant, i) => (
                                <div className="plant-card" key={i}>
                                    <img src={plant.image} alt={plant.name} />
                                    <h3>{plant.name}</h3>
                                    <p>{plant.cost}</p>
                                    <button 
                                        disabled={isPlantInCart(plant.name)}
                                        onClick={() => handleAddToCart(plant)}
                                    >
                                        {isPlantInCart(plant.name) ? "Added" : "Add to Cart"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
