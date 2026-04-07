import {
  faFacebook,
  faInstagram,
  faTiktok,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import FooterLink from "./links/FooterLink";

export default function Footer() {
  return (
    <footer>
      <section id="cta" className="flex flex-col items-center">
        <svg
          className="cta__svg"
          preserveAspectRatio="none"
          width="1440"
          height="86"
          viewBox="0 0 1440 86"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 85.662C240 29.1253 480 0.857 720 0.857C960 0.857 1200 29.1253 1440 85.662V0H0V85.662Z"></path>
        </svg>
        <div className="container">
          <div className="row cta__row">
            <p className="cta__widget">
              <span className="cta__widget__logo">HollywoodAI</span>
              Endless benefits, one subscription.
            </p>
            <h2 className="cta__title">Start your free trial.</h2>
            <p className="cta__para">
              Enjoy your favourite movies in minutes by letting AI do the work
              for you.
            </p>
            <button className="cta__button">
              <FooterLink />
              <Image
                src={"/assets/bolt.svg"}
                alt={""}
                width={100}
                height={100}
                className="cta__button__icon"
              />
            </button>
          </div>
        </div>
      </section>
      <section id="links">
        <div className="links__container">
          <Image
            src={"/assets/logo-light.png"}
            alt={""}
            width={100}
            height={100}
            className="links__logo"
          />
          <div className="links__list">
            <a className="links__link" href="#">
              <FontAwesomeIcon
                className="links__link__icon"
                icon={faInstagram}
              />
              <span className="links__link__text">Instagram</span>
            </a>
            <a className="links__link" href="#">
              <FontAwesomeIcon className="links__link__icon" icon={faTwitter} />
              <span className="links__link__text">Twitter</span>
            </a>
            <a className="links__link" href="#">
              <FontAwesomeIcon
                className=" links__link__icon"
                icon={faFacebook}
              />
              <span className="links__link__text">Facebook</span>
            </a>
            <a className="links__link" href="#">
              <FontAwesomeIcon className="links__link__icon" icon={faTiktok} />
              <span className="links__link__text">Tiktok</span>
            </a>
          </div>
        </div>
      </section>
      <section id="copyright">
        <div className="copyright__container">
          <form action="" className="copyright__form">
            <input
              type="text"
              className="copyright__form__input"
              placeholder="Enter your email"
            />
            <button type="button" className="copyright__form__button">
              Subscribe
            </button>
          </form>
          <span className="copyright__text">2024 Copyright © Hollywood AI</span>
        </div>
      </section>
    </footer>
  );
}
