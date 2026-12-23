import { Button, Snackbar } from '@mui/material';
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';

export default function Order() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            // שרשור
            // navigate('login');

            // להתחיל ניתוב חדש
            navigate('/login');
        }
    }, []);

    const handleClick = () => {
        setOpen(true);
    };

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };

    return (
        <div>
            <h1>Order</h1>
            <Button onClick={handleClick}>Add Order</Button>
            <Snackbar
                open={open}
                autoHideDuration={6000}
                onClose={handleClose}
                message="Note archived"
                // action={action}
            />
        </div>
    )
}
