 
import "./Navbar.css";

function Navbar() {
  return (
    <div className="hero">

      {/* Logo */}
      <div className="navbar">
        <div className="logo">
          <div className="logo-icon">T</div>

          <div className="logo-text">
            <span className="bold">Tcipher</span> Technologies
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="hero-content">

        <h1>Limelight Is On You.</h1>

        <h2>But Is Your LinkedIn Ready For It ?</h2>

        <p>
          We analyze, rebuild, and dominate your Linkedin presence so you
          become the authority in your niche.
        </p>

        <div className="buttons">

          <button className="btn-primary">
           <a href="link">  Analyze My Profile</a>
          </button>

          <button className="btn-secondary">
           <a href="link">  Book Private Consultation </a>
          </button>

        </div>

      </div>

    </div>
  );
}

export default Navbar;