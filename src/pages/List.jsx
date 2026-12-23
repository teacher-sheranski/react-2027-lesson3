import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router';

export default function List() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`https://adi-teacher-api.onrender.com/products`)
      .then(({ data }) => setProducts(data.products))
      .catch(err => alert(err.message));

    return () => {
      // TODO: cancel the effect
    }
  }, []);


  return (
    <ul>
      {products && products.map(p => <li key={p.id}>
        {/* to - מקבל מחרוזת */}
        <Link to={`${p.id}`}>{p.title} - {p.price}$</Link>
        </li>)}
    </ul>
  )
}
