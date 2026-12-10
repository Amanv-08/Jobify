import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";


function Navbar() {

    const { user, loading, logout } = useContext(AuthContext);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (user) {
        console.log(user);
    }

    return (
        <nav>
            {
                user ? (
                    <div>
                        <p> Welcome, {user.name}</p >

                        <button onClick={logout}>
                            Logout
                        </button>
                    </div>
                ) : (
                    <div>
                        <Link to='/login'>Login</Link>
                        <Link to='/register'>Register</Link>
                    </div>
                )
            }
        </nav>

    );
};

export default Navbar;