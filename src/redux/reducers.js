import {TOGGLE_DARKTHEME} from './actions';
export const initialState = {darkTheme:false};
export default function themeReducer(state=initialState, action) {
  if(action.type===TOGGLE_DARKTHEME) return {...state,darkTheme:!state.darkTheme};
  return state;
}
