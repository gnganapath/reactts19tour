import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { HOOK_EXAMPLES } from "./hookCatalog";

const LeftSideMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const userName = useSelector((state: { user: { name: string } }) => state.user.name);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="hook-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "Close menu" : "Browse examples"}
      </button>
      {isOpen && (
        <button
          className="mobile-menu-backdrop"
          type="button"
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside
        className={`sidebar${isOpen ? " sidebar--open" : ""}`}
        id="hook-navigation"
        aria-label="Example navigation"
      >
        <div className="sidebar__intro">
          <p className="eyebrow">React 19 tour</p>
          <p className="sidebar__welcome">Welcome to React Lab, {userName}</p>
        </div>
        <nav className="sidebar__navigation">
          <p className="sidebar__section-title">Start here</p>
          <NavLink to="/" end onClick={() => setIsOpen(false)} className={({ isActive }) => `sidebar__link${isActive ? " is-active" : ""}`}>
            <strong>Overview</strong>
            <small>Tour introduction</small>
          </NavLink>

          <p className="sidebar__section-title">Hooks</p>
          {HOOK_EXAMPLES.map((hook) => (
            <NavLink
              key={hook.id}
              to={`/hooks/${hook.id}`}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `sidebar__link${isActive ? " is-active" : ""}`}
            >
              <strong>{hook.name}</strong>
              <small>{hook.description}</small>
            </NavLink>
          ))}

          <p className="sidebar__section-title">Other examples</p>
          <NavLink
            to="/profile"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => `sidebar__link${isActive ? " is-active" : ""}`}
          >
            <strong>Profile</strong>
            <small>Redux state example</small>
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => `sidebar__link${isActive ? " is-active" : ""}`}
          >
            <strong>Contact</strong>
            <small>Contact page example</small>
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default LeftSideMenu;
