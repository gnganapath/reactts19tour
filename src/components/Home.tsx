import { Link } from "react-router-dom";
import { HOOK_EXAMPLES, HOOK_GROUPS } from "./hookCatalog";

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
    <h2 className="home-section-title">Hook examples</h2>
    <div className="hook-table-wrapper">
      <table className="hook-table">
        <caption className="hook-table__caption">
          React hooks, their introduction release, scenarios, and interactive examples
        </caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Hook</th>
            <th scope="col">Introduced</th>
            <th scope="col">Scenario</th>
            <th scope="col">Example</th>
          </tr>
        </thead>
        {HOOK_GROUPS.map((group) => (
          <tbody key={group}>
            <tr className="hook-table__group">
              <th colSpan={5} scope="rowgroup">{group} hooks</th>
            </tr>
            {HOOK_EXAMPLES.filter((hook) => hook.group === group).map((hook) => (
              <tr key={hook.id}>
                <td className="hook-table__number">
                  {HOOK_EXAMPLES.findIndex((item) => item.id === hook.id) + 1}
                </td>
                <th scope="row">{hook.name}</th>
                <td className="hook-table__introduced">{hook.introduced}</td>
                <td>{hook.description}</td>
                <td>
                  <Link className="hook-table__link" to={`/hooks/${hook.id}`}>
                    Open example <span aria-hidden="true">→</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  </article>
);

export default Home;