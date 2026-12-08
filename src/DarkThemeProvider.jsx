import {useSelector} from 'react-redux';
import {ThemeProvider} from 'styled-components';
export default function DarkThemeProvider({children}) {
 const darkTheme=useSelector(state=>state.darkTheme);
 return <ThemeProvider theme={{theme:darkTheme?'dark':'light'}}>{children}</ThemeProvider>;
}
