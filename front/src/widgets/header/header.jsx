import { Link } from 'react-router'


function Header() {
    return (
        <header>
            <Link to={'/'}>Home</Link>
            <Link to={'/auth/login'}>Login</Link>
            <Link to={'/auth/register'}>Register</Link>
        </header>
    );
}

export default Header;