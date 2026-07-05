import imgFacebook from '../../assets/img/icons/facebook 1.svg'
import imgInstagram from '../../assets/img/icons/instagram 1.svg'
import imgPinteres from '../../assets/img/icons/pinterest 1.svg'
import imgtwitter from '../../assets/img/icons/twitter 1.svg'
import logo from '../../assets/img/header/Logo.svg'

function Footer() {
    return (
<footer className="footer">
    <section className="footer__container">
        <article className="footer__box footer__box--gridLogo">
            <img className="footer__logo" src={logo} alt="Imagen de logo" />
        </article>
        
        <article className="footer__box">
            <p className="footer__title">Menu</p>
            <ul className="footer__list">
                <li className="footer__item">Home</li>
                <li className="footer__item">Explore</li>
                <li className="footer__item">Travel</li>
                <li className="footer__item">Blog</li>
                <li className="footer__item">Pricing</li>
            </ul>
        </article>
        
        <article className="footer__box">
            <p className="footer__title">Information</p>
            <ul className="footer__list">
                <li className="footer__item">Destinations</li>
                <li className="footer__item">Supports</li>
                <li className="footer__item">Terms & Conditions</li>
                <li className="footer__item">Privacy</li>
            </ul>
        </article>
        
        <article className="footer__box">
            <p className="footer__title">Contact Info</p>
            <ul className="footer__list">
                <li className="footer__item">+123 456 789</li>
                <li className="footer__item">info@travellian.com</li>
                <li className="footer__item">1245, New Yourk, USA</li>
            </ul>
        </article>
        
        <article className="footer__box">
            <p className="footer__title">Follow us on</p>
            {/* Todas las imágenes de abajo ahora cierran correctamente con /> */}
            <img className="footer__icons" src={imgFacebook} alt="logo facebook" />
            <img className="footer__icons" src={imgPinteres} alt="logo Pinteres" />
            <img className="footer__icons" src={imgInstagram} alt="logo Instagram" />
            <img className="footer__icons" src={imgtwitter} alt="logo twitter" />
        </article>
    </section>
</footer>
             );
}

export default Footer;