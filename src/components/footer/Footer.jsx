import React from 'react';
import './footer.css'

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer_container container">
            <h1 className="footer__title">Collins</h1>

            <ul className="footer__list">
                <li>
                    <a href="#about" className="footer__link">About</a>
                </li>
                <li>
                    <a href="#portfolio" className="footer__link">Projects</a>
                </li>
                <li>
                    <a href="#skills" className="footer__link">Skills</a>
                </li>
                <li>
                    <a href="#contact" className="footer__link">Contact</a>
                </li>
            </ul>

            <div className="footer__social">
            <a href="https://github.com/MokomCollinsAwah" className="footer__social-icon" target='_blank' rel='noreferrer'>
            <i className="uil uil-github"></i>
        </a>
        <a href="https://www.linkedin.com/in/mokomcollinsawah" className="footer__social-icon" target='_blank' rel='noreferrer'>
            <i className="uil uil-linkedin"></i>
        </a>
        <a href="https://www.instagram.com/mokomcollinsawah" className="footer__social-icon" target='_blank' rel='noreferrer'>
            <i className="uil uil-instagram"></i>
        </a>
        <a href="https://www.facebook.com/mokomcollinsawah" className="footer__social-icon" target='_blank' rel='noreferrer'>
            <i className="uil uil-facebook"></i>
        </a>
        <a href="https://twitter.com/mokomcollins" className="footer__social-icon" target='_blank' rel='noreferrer'>
            <i className="uil uil-twitter"></i>
        </a>
            </div>

        <span className="footer__copy">
            &#169; {new Date().getFullYear()} Mokom Collins Awah. All rights reserved.
        </span>
        <span className="footer__brand">
            Founder of <a href="https://academiease.com/" target="_blank" rel="noopener noreferrer">AcademiEase</a> (also known as Academic Ease)
        </span>
        </div>
    </footer>
  )
}

export default Footer