import React, { useState, useEffect } from 'react';
import './LandingIntro.scss';

import landingFamily from '../../assets/landing-family.png'
import locationIcon from '../../assets/icons/location.svg';
import cancelIcon from '../../assets/icons/cancel.svg';

const LandingIntro = () => {
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [isFocused, setIsFocused] = useState(false);

    const filters = ["All", "Rent", "Buy", "Rent to Buy"];
    const cities = ["Austin", "Atlanta", "New Haven", "New York", "Pittsburgh", "San Francisco"];

    useEffect(() => {
        if (isFocused) {
            if (!query.trim()) {
                setSuggestions(cities);
            } else {
                const filtered = cities.filter(city => 
                    city.toLowerCase().includes(query.toLowerCase())
                );
                setSuggestions(filtered);
            }
        }
    }, [query, isFocused]);

    const handleCityClick = (city) => {
        alert(`Click on city: ${city}. Redirecting`);
        setIsFocused(false);
    };

    const clearQuery = () => {
        setQuery('');
        setSuggestions(cities);
        setIsFocused(true);
    }

    return (
        <section className="landing-intro">
            <div className="landing-intro-image">
                <img src={landingFamily} alt="Landing home image" />
            </div>

            <div className="landing-intro-content">
                <h2>
                    Find your <span className="highlight">dream home</span>
                </h2>
                <p>
                    Rent, buy, or rent-to-buy a home, <strong>without agent</strong>. 
                    We connect people, automates contracts, and simplifies transactions in one place.
                </p>

                <div className="landing-intro-filters">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            className={`filter-button ${
                                selectedFilter === filter ? "active" : ""
                            }`}
                            onClick={() => setSelectedFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="landing-intro-search">
                    <div className="input-wrapper">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Enter address, city, or zipcode"
                            autoComplete="off"
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => {
                                setTimeout(() => setIsFocused(false), 10);
                            }}
                        />

                        {query && (
                            <span 
                                className="clear-icon"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={clearQuery}
                            >
                                <img src={cancelIcon} alt="Cancel" width={16}/>
                            </span>
                        )}

                        {isFocused && suggestions.length > 0 && (
                            <ul className="suggestion-list">
                                {suggestions.map((city) => (
                                    <li 
                                        key={city}
                                        onMouseDown={(e) => {
                                            e.preventDefault()
                                            handleCityClick(city)
                                        }}
                                    >
                                        <span className="location-icon">
                                            <img src={locationIcon} alt="Location" />
                                        </span> {city}
                                    </li>
                                ))} 
                            </ul> 
                        )}

                        {isFocused && suggestions.length === 0 && (
                            <ul className="suggestion-list">
                                <li className="no-result">No results found</li>
                            </ul>
                        )}      
                    </div>

                    <button type="button">Search</button>
                </div>
            </div>
        </section>
    ); 
};

export default LandingIntro;