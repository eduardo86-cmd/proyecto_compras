import { Link } from "react-router-dom";

function Navbar(){
    return(
        <div>
            <nav>

                <Link to="/">Home</Link>
                <Link to="/products">productos</Link>
                <Link to="/cart">carrito</Link>
                <Link to="/login">login</Link>
                <Link to="/register">register</Link>
            </nav>

        </div>
    )
}
export default Navbar;