import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const userName = useSelector((state: { user: { name: string } }) => state.user.name);
  return (
    <header className="site-header">
      <Link className="site-header__brand" to="/" aria-label="ReactLab home">
        React<span>Lab</span>
      </Link>
      <span className="site-header__tagline">A hands-on React hooks tour</span>
      <span className="site-header__user">Powered by  {userName}</span>
    </header>
  );
};
export default Header;