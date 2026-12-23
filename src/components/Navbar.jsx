import { NavLink } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className='Navbar'>
      <ul>
        {/* a - תגית שתמיד מרעננת את הדף */}
        {/* <li><a href="#">Home</a></li>
            <li><a href="about">About</a></li>
            <li><a href="products">Products</a></li>
            <li><a href="other">other</a></li> */}

        {/* Link/NavLink - קומפוננטה של קישור ללא רענון */}
        {/* NavLink - מוסיף קלאס אקטיב על הקישור שלחצו עליו */}
        {/* end ברירת מחדל הקלאס מופיע כשהניתוב מתחיל ב ואם רוצים התאמה מלאה מוסיפים */}
        <li><NavLink to="" end>Home</NavLink></li>
        <li><NavLink to="about">About</NavLink></li>
        <li><NavLink to="products">Products</NavLink></li>
        <li><NavLink to="special-products">Special Products</NavLink></li>
        <li><NavLink to="order">Orders</NavLink></li>
        <li><NavLink to="login">Login</NavLink></li>
        <li><NavLink to="other">other</NavLink></li>
      </ul>
    </nav>
  )
}
