import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router'
import {
    Alert,
    Box,
    Card,
    CardContent,
    CardMedia,
    CircularProgress,
    Chip,
    Typography
} from '@mui/material';

export default function Product() {
    const { id } = useParams();
    const [product, setProduct] = useState();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);

        axios.get(`https://adi-teacher-api.onrender.com/products/${id}`, { signal: controller.signal })
            .then(({ data }) => setProduct(data))
            .catch((err) => {
                if (err.name !== 'AbortError') setError(err.message);
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [id]);

    return (
        <Box
            dir='rtl'
            sx={{
                minHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 2, sm: 4 }
            }}
        >
            <title>{product?.title}</title>

            {loading && <CircularProgress />}

            {!loading && error && (
                <Alert severity="error" sx={{ maxWidth: 560, width: '100%' }}>
                    לא הצלחנו לטעון את המוצר: {error}
                </Alert>
            )}

            {!loading && !error && product && (
                <Card
                    elevation={0}
                    sx={{
                        width: '100%',
                        maxWidth: 820,
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '42% 58%' },
                        borderRadius: 5,
                        overflow: 'hidden',
                        border: '1px solid',
                        borderColor: 'divider',
                        background: 'linear-gradient(145deg, #ffffff 0%, #f8f7ff 100%)',
                        boxShadow: '0 24px 60px rgba(99, 102, 241, 0.14)',
                        direction: 'rtl'
                    }}
                >
                    <Box
                        sx={{
                            minHeight: { xs: 280, md: 420 },
                            p: 4,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'linear-gradient(145deg, #f3efff 0%, #e9e7ff 100%)'
                        }}
                    >
                        <CardMedia
                            component="img"
                            image={product.image}
                            alt={product.title}
                            sx={{
                                width: '100%',
                                height: 300,
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 18px 18px rgba(67, 56, 202, 0.12))'
                            }}
                        />
                    </Box>

                    <CardContent
                        sx={{
                            p: { xs: 3, sm: 5 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}
                    >
                        <Chip
                            label={`מוצר ${id}`}
                            size="small"
                            sx={{
                                alignSelf: 'flex-start',
                                mb: 2,
                                fontWeight: 700,
                                color: '#4338ca',
                                backgroundColor: '#e0e7ff'
                            }}
                        />

                        <Typography
                            component="h1"
                            variant="h4"
                            sx={{ mb: 2, fontWeight: 800, color: '#1e1b4b' }}
                        >
                            {product.title}
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{ mb: 3, color: '#64748b', lineHeight: 1.8 }}
                        >
                            {product.description}
                        </Typography>

                        {product.price !== undefined && (
                            <Typography
                                variant="h5"
                                sx={{ fontWeight: 800, color: '#6366f1' }}
                            >
                                ₪{product.price}
                            </Typography>
                        )}
                    </CardContent>
                </Card>
            )}
        </Box>
    )
}
