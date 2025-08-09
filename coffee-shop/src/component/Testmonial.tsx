import creamybutter from "../assets/creamybutter.jpeg"
import filtercoffee from "../assets/filtercoffee.jpeg"
import chococoffee from "../assets/chococoffee.jpeg"
function Testmonial(){
    return(
<div className="row bg-myprimary h-100vh d-flex justify-content-center align-items-center text-white">
  <h1>  Our Coffee Shop Specials </h1>
      <div className="col-lg-4">
        {/* <svg className="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" focusable="false" role="img" aria-label="Placeholder: 140x140"><title>Placeholder</title><rect width="100%" height="100%" fill="#777"></rect><text x="50%" y="50%" fill="#777" dy=".3em">140x140</text></svg> */}
        <img src={creamybutter}  className="bd-placeholder-img rounded-circle"width="140" height="140"></img>
        <h2>Creamy Butterscotch Latte</h2>
        <p>A smooth and indulgent blend of freshly brewed espresso, velvety steamed milk, and luscious butterscotch syrup. Topped with a swirl of cream and a drizzle of caramel for that perfect finishing touch. Sweet, creamy, and full of warmth – every sip feels like a cozy hug.</p>
        <p><a className="btn btn-secondary" href="#" role="button">View details »</a></p>
      </div>
      <div className="col-lg-4">
        {/* <svg className="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" focusable="false" role="img" aria-label="Placeholder: 140x140"><title>Placeholder</title><rect width="100%" height="100%" fill="#777"></rect><text x="50%" y="50%" fill="#777" dy=".3em">140x140</text></svg> */}
        <img src={filtercoffee}  className="bd-placeholder-img rounded-circle"width="140" height="140"></img>
        <h2>Signature Filter Coffee</h2>
        <p>Our all-time classic! Made using freshly ground coffee beans, slow-brewed in a traditional South Indian filter. Served hot with thick boiled milk and just the right amount of sugar. Strong, aromatic, and nostalgic — a true South Indian delight in every sip.</p>
        <p><a className="btn btn-secondary" href="#" role="button">View details »</a></p>
      </div>
      <div className="col-lg-4">
        {/* <svg className="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" focusable="false" role="img" aria-label="Placeholder: 140x140"><title>Placeholder</title><rect width="100%" height="100%" fill="#777"></rect><text x="50%" y="50%" fill="#777" dy=".3em">140x140</text></svg> */}
        <img src={chococoffee}  className="bd-placeholder-img rounded-circle"width="140" height="140"></img>
        <h2>Chocolate Mocha Magic</h2>
        <p>Experience the perfect harmony of rich espresso and smooth chocolate, blended with steamed milk to create a mocha that’s pure magic. Finished with whipped cream and a sprinkle of cocoa – it’s a dream come true for every chocolate lover..</p>
        <p><a className="btn btn-secondary" href="#" role="button">View details »</a></p>
      </div>
    </div>
    );
}
export default Testmonial