import React from 'react';
import logo from '../../assets/header-image.jpg';
import headerStyle from './Header.module.css';
import logoStyle from './Logo.module.css';

export default function Header() {
    return (
        <header id={headerStyle.header}>
            {/* Grid Item 1: Logo */}
            <img src={logo} alt="Thermostat logo" className={logoStyle.logo} />
            <button style={{ justifySelf: 'end' }}>Settings</button> 
        </header>
    );
}