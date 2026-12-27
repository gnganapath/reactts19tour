import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const LeftSideMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const userName = useSelector(
    (state: { user: { name: string } }) => state.user.name,
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className={`left-menu${isOpen ? " left-menu--open" : ""}`}>
      <button
        type="button"
        className="left-menu__toggle"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="left-menu-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="left-menu__hamburger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      {isOpen && (
        <button
          type="button"
          className="left-menu__backdrop"
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        id="left-menu-panel"
        className={`left-menu__panel${isOpen ? " left-menu__panel--open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="left-menu__heading">
          <div>
            <p className="left-menu__eyebrow">Welcome back</p>
            <h2 className="left-menu__title">{userName}</h2>
          </div>
          <button
            type="button"
            className="left-menu__close"
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
          >
            x
          </button>
        </div>

        <nav className="left-menu__navigation" aria-label="Main menu">
          <p className="left-menu__section-title">Explore</p>
          <Link
            className="left-menu__item"
            to="/"
            onClick={() => setIsOpen(false)}
          >
            <span>
              <strong>Home</strong>
              <small>Back to the start</small>
            </span>
            <span className="left-menu__arrow" aria-hidden="true">
              &gt;
            </span>
          </Link>
          <Link
            className="left-menu__item"
            to="/Profile"
            onClick={() => setIsOpen(false)}
          >
            <span>
              <strong>Profile</strong>
              <small>Your account and details</small>
            </span>
            <span className="left-menu__arrow" aria-hidden="true">
              &gt;
            </span>
          </Link>
          <Link
            className="left-menu__item"
            to="/contact"
            onClick={() => setIsOpen(false)}
          >
            <span>
              <strong>Contact</strong>
              <small>Get in touch</small>
            </span>
            <span className="left-menu__arrow" aria-hidden="true">
              &gt;
            </span>
          </Link>
        </nav>
      </aside>
    </div>
  );
};

export default LeftSideMenu;
