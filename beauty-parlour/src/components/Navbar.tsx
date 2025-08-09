

function Navbar(){
    return(
        <div>
          
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 text-uppercase w-full shadow-md w-100vw ">
  <a className="navbar-brand" href="#">ranjani saloon</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav ms-auto ">
      <li className="nav-item active">
        <a className="nav-link text-primary fs-5" href="Hero">Home</a>
      </li>
      <li className="nav-item">
        <a className="nav-link text-primary fs-5" href="About">About</a>
      </li>
      <li className="nav-item">
        <a className="nav-link text-primary fs-5" href="Service">Service</a>
      </li>
      <li className="nav-item">
        <a className="nav-link text-primary fs-5" href="Gallery">Gallery</a>
      </li>
      <li className="nav-item">
        <a className="nav-link text-primary fs-5" href="Price">price</a>
      </li>
      <li className="nav-item">
        <a className="nav-link text-primary fs-5" href="Contact">contact</a>
      </li>

    
    </ul>
  </div>
</nav>
</div>
    )
}
export default Navbar
