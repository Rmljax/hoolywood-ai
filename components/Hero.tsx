import Image from "next/image";
import HeaderLink from "./links/HeaderLink";

export default function Hero() {
  return (
    <header>
      <div className="row header__row">
        <div className="header__widget">
          <span className="header__widget__title">Meet HollywoodAI</span>
          <span className="header__widget__emoji"> ⏺ </span>
          <span className="header__widget__description">
            Unleash the Power of AI
          </span>
        </div>
        <h1 className="header__title">
          Ultimate AI <br />
          <span className="flex space-x-4">
            <span>Summariser</span>
            <Image
              src={"assets/bolt.svg"}
              alt={"Ultimate AI Summariser"}
              width={50}
              height={100}
              className="header__title__icon"
            />
          </span>
        </h1>
        <p className="header__paragraph">
          All-in-one platform to watch your favourite movies in minutes using
          AI.
        </p>
        <HeaderLink />
      </div>
      <svg
        className="header__svg"
        width="1440"
        height="105"
        viewBox="0 0 1440 105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path d="M0 0C240 68.7147 480 103.072 720 103.072C960 103.072 1200 68.7147 1440 0V104.113H0V0Z"></path>
      </svg>
    </header>
  );
}
