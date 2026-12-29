import './Sidebar.css'
import Logo from '../assets/logo.png'
import { Link } from 'react-router';

export function Sidebar() {
    return (
        <div className="sidebar-container">
            <Link to={'/'}>
                <img className="logo" src={Logo} />
            </Link>
            <button className='sidebar-button'>Exploration</button>
            <button className='sidebar-button'>Collection</button>
        </div>
    );
}