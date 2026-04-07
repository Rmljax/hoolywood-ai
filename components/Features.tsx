import {
  faBarsStaggered,
  faHandsHoldingCircle,
  faMobileButton,
  faPen,
  faPlayCircle,
  faShield,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Features() {
  return (
    <section id="features" className="flex flex-col items-center">
      <div className="container">
        <div className="row features__row">
          <h1 className="features__title">The future of AI.</h1>
          <div className="features__para">
            HollywoodAI is designed to help you enjoy high-quality summaries
            instantly, without breaking a sweat.
          </div>
          <div className="features__list">
            <div className="feature">
              <div className="feature__iconWrapper">
                <FontAwesomeIcon className="feature__icon " icon={faPen} />
              </div>
              <div className="feature__text">
                <h4 className="feature__text__title">AI Generated Summaries</h4>
                <p className="feature__text__para">
                  Save time with summaries of the world's best movies.
                </p>
              </div>
            </div>
            <div className="feature">
              <div className="feature__iconWrapper">
                <FontAwesomeIcon
                  className="feature__icon"
                  icon={faPlayCircle}
                />
              </div>
              <div className="feature__text">
                <h4 className="feature__text__title">Read or Listen</h4>
                <p className="feature__text__para">
                  Switch between reading and listening modes seamlessly.
                </p>
              </div>
            </div>
            <div className="feature">
              <div className="feature__iconWrapper">
                <FontAwesomeIcon
                  className="feature__icon"
                  icon={faBarsStaggered}
                />
              </div>
              <div className="feature__text">
                <h4 className="feature__text__title">Find Your Next Flick</h4>
                <p className="feature__text__para">
                  Explore our movie lists and personalized recommendations.
                </p>
              </div>
            </div>
            <div className="feature">
              <div className="feature__iconWrapper">
                <FontAwesomeIcon
                  className="feature__icon"
                  icon={faMobileButton}
                />
              </div>
              <div className="feature__text">
                <h4 className="feature__text__title">Multi Platform Access</h4>
                <p className="feature__text__para">
                  Enjoy your favourite movies on any device.
                </p>
              </div>
            </div>
            <div className="feature">
              <div className="feature__iconWrapper">
                <FontAwesomeIcon className="feature__icon" icon={faShield} />
              </div>
              <div className="feature__text">
                <h4 className="feature__text__title">Payment Gateways</h4>
                <p className="feature__text__para">
                  We securely process all card payments.
                </p>
              </div>
            </div>
            <div className="feature">
              <div className="feature__iconWrapper">
                <FontAwesomeIcon
                  className="feature__icon"
                  icon={faHandsHoldingCircle}
                />
              </div>
              <div className="feature__text">
                <h4 className="feature__text__title">Eco-Friendly Option</h4>
                <p className="feature__text__para">
                  HollywoodAI donates 10% of profits to charities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
