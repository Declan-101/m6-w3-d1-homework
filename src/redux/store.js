import {createStore} from 'redux';
import themeReducer from './reducers';
export const createThemeStore = () => createStore(themeReducer);
export default createThemeStore();
