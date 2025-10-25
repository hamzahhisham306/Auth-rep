import { useSelector, useDispatch } from 'react-redux';
import { setTheme, toggleTheme } from '../lib/slices/themeSlice';

export const useTheme = () => {
    const dispatch = useDispatch();
    const { mode } = useSelector((state) => state.theme);

    const toggle = () => {
        dispatch(toggleTheme());
    }
    const changeTheme = (newTheme) => {
        dispatch(setTheme(newTheme));
    }
    return {
        theme: mode,
        isDark: mode === 'dark',
        isLight: mode === 'light',
        toggleTheme: toggle,
        setTheme: changeTheme,
    };
}