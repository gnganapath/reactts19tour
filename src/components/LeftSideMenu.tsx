import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { HOOK_EXAMPLES, HOOK_GROUPS } from "./hookCatalog";

const LeftSideMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedView, setSelectedView] = useState<string>("All categories");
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

          <label className="sidebar__category-label" htmlFor="hook-category">
            Browse hooks by category
            <select
              className="sidebar__category-select"
              id="hook-category"
              value={selectedView}
              onChange={(event) => setSelectedView(event.target.value)}
            >
              <option>All categories</option>
              {HOOK_GROUPS.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
              <option value="legacy-order">Legacy hook order (oldest first)</option>
            </select>
          </label>

          {selectedView === "legacy-order" ? (
            <section aria-label="Hooks in legacy introduction order">
              <p className="sidebar__section-title">Legacy hook order</p>
              {[...HOOK_EXAMPLES]
                .sort((a, b) => {
                  const yearA = Number(a.introduced.match(/\d{4}/)?.[0] ?? 0);
                  const yearB = Number(b.introduced.match(/\d{4}/)?.[0] ?? 0);
                  return yearA - yearB;
                })
                .map((hook) => (
                  <NavLink
                    key={hook.id}
                    to={`/hooks/${hook.id}`}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) => `sidebar__link${isActive ? " is-active" : ""}`}
                  >
                    <strong>{hook.name}</strong>
                    <small>{hook.introduced}</small>
                  </NavLink>
                ))}
            </section>
          ) : HOOK_GROUPS.map((group) => (
            selectedView !== "All categories" && selectedView !== group ? null : (
              <section key={group} aria-label={`${group} hooks`}>
                <p className="sidebar__section-title">{group}</p>
                {HOOK_EXAMPLES.filter((hook) => hook.group === group).map((hook) => (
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
              </section>
            )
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
