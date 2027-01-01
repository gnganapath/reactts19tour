import { useSelector } from "react-redux";

const Header = () => {
  const userName = useSelector((state: { user: { name: string } }) => state.user.name);
  return (
    <header className="site-header">
      <span className="site-header__brand">React<span>Lab</span></span>
      <span className="site-header__tagline">A hands-on React hooks tour</span>
      <span className="site-header__user">Welcome, {userName}</span>
    </header>
  );
};

export default Header;