import {useDispatch,useSelector} from 'react-redux';
import {toggleDarkTheme} from './redux/actions';
export default function DarkThemeToggle(){
 const darkTheme=useSelector(state=>state.darkTheme);
 const dispatch=useDispatch();
 return <label className='toggle'><input type='checkbox' checked={darkTheme} onChange={()=>dispatch(toggleDarkTheme())}/><span>Dark theme</span></label>;
}
