import { Link } from "react-router-dom";
import "./index.css";

const Header = () => {
  return (
    <nav className="nav-header">
      {/*
        .header-inner replaces the old .blog-container class.
        Reason: .blog-container was also used in BlogItemDetails/index.css
        with completely different styles (narrow column, light bg).
        That caused the header to inherit those styles and shrink.
        Renaming here fixes the conflict.
      */}
      <div className="header-inner">
        <h1 className="blog-title">Dev Blog</h1>
        <ul className="nav-menu">
          <Link className="nav-link" to="/">
            <li>Home</li>
          </Link>
          <Link className="nav-link" to="/about">
            <li>About</li>
          </Link>
          <Link className="nav-link" to="/contact">
            <li>Contact</li>
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Header;