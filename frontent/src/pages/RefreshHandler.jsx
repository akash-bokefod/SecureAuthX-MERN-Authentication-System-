import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function RefreshHandler({ setIsLoggedIn }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      setIsLoggedIn(true);


      if (location.pathname !== '/home') {
        navigate('/home', { replace: true });
      }
    } else {
      setIsLoggedIn(false);
    }

  }, [location.pathname]); 

  return null;
}

export default RefreshHandler;
