import {render,screen,fireEvent} from '@testing-library/react';
import {Provider} from 'react-redux';
import {createThemeStore} from './redux/store';
import App from './App';
import reducer from './redux/reducers';
import {toggleDarkTheme} from './redux/actions';
it('defaults to light and toggles the global theme both ways',()=>{
 const store=createThemeStore();render(<Provider store={store}><App/></Provider>);
 const input=screen.getByRole('checkbox',{name:'Dark theme'});
 expect(input).not.toBeChecked();expect(screen.getByText('Light theme active')).toBeVisible();
 fireEvent.click(input);expect(input).toBeChecked();expect(store.getState().darkTheme).toBe(true);
 expect(screen.getByText('Dark theme active')).toBeVisible();
 fireEvent.click(input);expect(screen.getByText('Light theme active')).toBeVisible();
});
it('does not mutate state and preserves it for unrelated actions',()=>{const state=Object.freeze({darkTheme:false});expect(reducer(state,toggleDarkTheme())).toEqual({darkTheme:true});expect(state.darkTheme).toBe(false);expect(reducer(state,{type:'OTHER'})).toBe(state);});
