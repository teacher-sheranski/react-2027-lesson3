import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';

export default function Login() {
    const nav = useNavigate();

    const onSubmit = (ev) => {
        // לבטל אירוע ברירת מחדל של רענון הדף
        ev.preventDefault();
    };

    const actionSubmit = (data) => {
        // data - מילון שמכיל את כל הערכים בטופס לפי שמם
        // preventDefault אוטומטית מבצעת
        console.log(data.get('username'));

        if (data.get('username') === 'admin') {
            // לעמוד קודם
            nav(-1);
        }
    };

    return (
        <form action={actionSubmit}>
            <title>login page</title>
            <h1>Login</h1>
            <input type="text" name='username' />

            {/* אוטומטית מפעיל את האקשן/פונקציית סבמיט */}
            {/* <button>ok</button> */}
            <Button type='submit' variant="outlined">OK</Button>
        </form>
    )
}
