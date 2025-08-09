import React from 'react';
import "./FeaturedProperties.scss";
import PropertyCard from './PropertyCard';

const properties = [
    {
        id: 1,
        images: [
            require("../../assets/featured-properties/house-01/front-01.png"),
            require("../../assets/featured-properties/house-01/front-02.png"),
            require("../../assets/featured-properties/house-01/front-03.png"),
            require("../../assets/featured-properties/house-01/front-door-01.png"),
            require("../../assets/featured-properties/house-01/front-door-02.png"),
        ],
        address: '22-46 31st Street, Queens, NY, 11105',
        beds: 3,
        baths: 1.5,
        area: 500,
        rent: 20,
        sale: 1000,
    }
];

const FeaturedProperties = () => {
    return (
        <section className="featured-properties">
            <h2>Featured Properties</h2>
            <p>Discover amazing homes available for rent, sale, or rent-to-buy</p>
            <div className="featured-properties-grid">
                {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedProperties;