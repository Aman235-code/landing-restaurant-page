import React from 'react';
import './MenuPreview.css';
import pizzaImg from '../assets/img/artisan_pizza.png';
import saladImg from '../assets/img/fresh_salad.png';
import burgerImg from '../assets/img/gourmet_burger.png';

const MenuPreview = () => {
    const menuItems = [
        {
            id: 1,
            name: 'Artisan Pizza',
            description: 'Wood-fired crust topped with fresh basil, mozzarella, and san marzano tomatoes.',
            price: '$18',
            image: pizzaImg
        },
        {
            id: 2,
            name: 'Fresh Garden Salad',
            description: 'Organic greens, cherry tomatoes, cucumber, and house vinaigrette.',
            price: '$14',
            image: saladImg
        },
        {
            id: 3,
            name: 'Gourmet Burger',
            description: 'Wagyu beef patty, aged cheddar, caramelized onions, and brioche bun.',
            price: '$22',
            image: burgerImg
        }
    ];

    return (
        <section className="menu-preview" id="menu">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Our Favorites</h2>
                    <p className="section-subtitle">A curated selection of our most loved dishes.</p>
                </div>

                <div className="menu-grid">
                    {menuItems.map((item) => (
                        <div className="menu-card" key={item.id}>
                            <div className="menu-image-container">
                                <img src={item.image} alt={item.name} className="menu-image" />
                            </div>
                            <div className="menu-info">
                                <h3 className="menu-name">{item.name}</h3>
                                <p className="menu-description">{item.description}</p>
                                <span className="menu-price">{item.price}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="menu-footer">
                    <a href="#" className="btn btn-primary">View Full Menu</a>
                </div>
            </div>
        </section>
    );
};

export default MenuPreview;
