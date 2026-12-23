import React, { useEffect } from 'react'
import { useNavigate } from 'react-router';

export default function Order() {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            // שרשור
            // navigate('login');

            // להתחיל ניתוב חדש
            navigate('/login');
        }
    }, []);

    return (
        <div>Order</div>
    )
}
