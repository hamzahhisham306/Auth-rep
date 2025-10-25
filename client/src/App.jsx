import { useEffect } from 'react';
import { useRoutes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import routes from './routes';
import { checkAuth } from './lib/slices/authSlice';
import { useSocketManager } from './hooks/useSocketManager';
import { setTheme } from './lib/slices/themeSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { isInitialized } = useSelector((state) => state.auth);
  const routing = useRoutes(routes);
  const { mode } = useSelector((state) => state.theme);
  useSocketManager();
  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);
  useEffect(() => { 
    const savedTheme = localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    dispatch(setTheme(savedTheme));
     document.documentElement.setAttribute('data-theme', savedTheme);
  },[dispatch]);

  if (!isInitialized) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <h2>Initializing...</h2>
      </div>
    );
  }

  return (
    <>
      {routing}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={mode === 'dark' ? 'dark' : 'light'}
      />
    </>
  );
}

export default App;