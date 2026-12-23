import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router'

export default function Product() {
    const { id } = useParams();
    const [product, setProduct] = useState();
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        axios.get(`https://adi-teacher-api.onrender.com/products/${id}`, { signal: controller.signal })
            .then(({ data }) => setProduct(data))
            .catch((err) => {
                if (err.name !== 'AbortError') setError(err.message);
            });

        return () => controller.abort();
    }, [id]);

    // if (error) {
    //     return <p>error {error.message}</p>
    // }

    return (
        <div dir='rtl'>
            <title>{product?.title}</title>
            <h1>Product {id}</h1>
            <p>{product?.title}</p>
            <p>{product?.description}</p>
            <img src={product?.image} alt="" />
            {/* <pre>{JSON.stringify(product)}</pre> */}
        </div>
    )
}
