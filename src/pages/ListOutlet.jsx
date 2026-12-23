import axios from 'axios'
import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router';

export default function ListOutlet() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`https://adi-teacher-api.onrender.com/products`)
      .then(({ data }) => setProducts(data.products))
      .catch(err => alert(err.message));

    return () => {
      // TODO: cancel the effect
    }
  }, []);


  return (<div>
    <ul style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {products && products.map(p => <li key={p.id} style={{ listStyleType: 'none', margin: 4 }}>
        {/* to - מקבל מחרוזת */}
        <NavLink to={`${p.id}`}>{p.id}</NavLink>
      </li>)}
    </ul>
    <Outlet />
  </div>)
}
