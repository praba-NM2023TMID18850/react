import  mojito from "../assets/mojito.jpeg"
function Blog() {

    return (
        <div className=" mb-3 text-align=center"> <div className="col-md-6"> <div className="row g-0 border rounded overflow-hidden flex-md-row mb-4 shadow-sm h-md-250 position-relative"><h3 className="mb-0">OUR DRINKS</h3>  <div className="col p-4 d-flex flex-column position-static"> <strong className="d-inline-block mb-2 text-primary-emphasis"> Blue Lagoon Mojito</strong> <div className="mb-1 text-body-secondary">Nov 12</div> <p className="card-text mb-auto">A vibrant and refreshing blend of blue curacao syrup, fresh mint leaves, lemon juice, and chilled soda. Served over crushed ice for that perfect summer chill. Sweet, tangy, and minty – every sip feels like a beach vacation!.</p> <a href="#" className="icon-link gap-1 icon-link-hover stretched-link">
            Continue reading
            <svg className="bi" aria-hidden="true"></svg> </a> </div> <div className="col-auto d-none d-lg-block"><img src={mojito} width="100%" height="100%"></img> </div> </div> </div></div>
    )
}
export default Blog