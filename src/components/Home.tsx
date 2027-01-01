import { Link } from "react-router-dom";
import { HOOK_EXAMPLES } from "./hookCatalog";

const Home = () => (
  <article className="lesson home-page">
    <p className="eyebrow">Interactive learning guide</p>
    <h1>React Hooks, by example</h1>
    <p className="lesson__summary">
      Explore practical, runnable examples for React 19 hooks. Choose a hook from
      the menu to see when to use it and try it in the page.
    </p>
    <section className="home-callout">
      <div>
        <p className="eyebrow">Start with the basics</p>
        <h2>{HOOK_EXAMPLES.length} interactive lessons</h2>
        <p>Each lesson has its own route, so you can bookmark and share it.</p>
      </div>
      <Link className="button" to={`/hooks/${HOOK_EXAMPLES[0].id}`}>
        Explore the hooks
      </Link>
    </section>
    <h2 className="home-section-title">Popular starting points</h2>
    <div className="home-card-grid">
      {HOOK_EXAMPLES.filter((hook) =>
        ["use-state", "use-effect", "use-context", "use-reducer"].includes(hook.id),
      ).map((hook) => (
        <Link className="home-hook-card" to={`/hooks/${hook.id}`} key={hook.id}>
          <strong>{hook.name}</strong>
          <span>{hook.description}</span>
          <span className="home-hook-card__arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  </article>
);

export default Home;