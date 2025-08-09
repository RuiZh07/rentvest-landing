import React, { useState } from 'react';
import "./PropertyCard.scss";

import bedIcon from '../../assets/icons/bed.svg';
import bathIcon from '../../assets/icons/bath.svg';
import houseIcon from '../../assets/icons/house.svg';
import heartIcon from '../../assets/icons/heart.svg';
import redHeartIcon from '../../assets/icons/red-heart.svg';
import leftArrowIcon from '../../assets/icons/arrow-left.svg';
import rightArrowIcon from '../../assets/icons/arrow-right.svg';

const PropertyCard = ({ property }) => {
    const { images, address, sale, rent, beds, baths, area } = property;
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [liked, setLiked] = useState(false);
    const [animateLike, setAnimateLike] = useState(false);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev -1 + images.length) % images.length);
    };

    const handleLikeClick = () => {
        setLiked(prev => !prev);
        setAnimateLike(true);
    };

    const handleAnimationEnd = () => {
        setAnimateLike(false);
    };

    return (
        <div 
            className="property-card"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className="property-card-image-wrapper">
                <div className="property-card-image-container" 
                    style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                >
                    {images.length > 0 && images.map((image, index) => (
                        <img 
                            key={index} 
                            src={image} 
                            alt={`Property ${index + 1}`} 
                        />
                    ))}
                </div>

                <button 
                    className={`property-card-like ${animateLike ? 'pop-animation' : ''}`}
                    onClick={handleLikeClick}
                    onAnimationEnd={handleAnimationEnd}
                >
                    <img src={liked ? redHeartIcon : heartIcon} alt="Like" />
                </button>
                
                {hovered && currentImageIndex > 0 && (
                    <button className="property-card-nav-left" onClick={prevImage}>
                        <img src={leftArrowIcon} alt="Previous" />
                    </button>
                )}

                {hovered && currentImageIndex < images.length - 1 && (
                    <button className="property-card-nav-right" onClick={nextImage}>
                        <img src={rightArrowIcon} alt="Next" />
                    </button>
                )}

                <div className="property-card-indicators">
                    {images.map((_, index) => (
                        <div 
                            key={index}
                            className={`indicator-dot ${index === currentImageIndex ? 'active' : ''}`}
                        ></div>
                    ))}
                </div>
            </div>

            <div className="property-card-details">
                <p className="property-card-address">{address}</p>
                <div className="property-card-features">
                    <span><img src={bedIcon} alt="bed" /> {beds}</span>
                    <span><img src={bathIcon} alt="bath" /> {baths}</span>
                    <span><img src={houseIcon} alt="house" /> {area} sqft</span>
                </div>
                
                <div className="property-card-prices">
                    {rent && ( 
                        <p className="rent">
                            $<span className="price">{rent}</span> Rent
                        </p>
                    )}
                    {rent && sale && (
                        <span className="dot">•</span>
                    )}
                    {sale && (
                        <p className="sale">
                            $<span className="price">{sale}</span> Sale
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;