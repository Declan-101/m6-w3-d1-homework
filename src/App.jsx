import styled,{createGlobalStyle} from 'styled-components';
import theme from 'styled-theming';
import {useSelector} from 'react-redux';
import DarkThemeProvider from './DarkThemeProvider';
import DarkThemeToggle from './DarkThemeToggle';
import './App.css';
const background=theme('theme',{light:'#f3f5fa',dark:'#121724'});
const surface=theme('theme',{light:'#ffffff',dark:'#20283a'});
const text=theme('theme',{light:'#1f2940',dark:'#f1f4fc'});
const muted=theme('theme',{light:'#59657b',dark:'#b4bfd3'});
const border=theme('theme',{light:'#dce1ed',dark:'#3b465e'});
const GlobalStyle=createGlobalStyle`body {margin:0;background:${background};color:${text};font-family:system-ui,sans-serif;} *{box-sizing:border-box;} :focus-visible{outline:3px solid #849bff;outline-offset:4px;} body{transition:background .25s,color .25s;} @media(prefers-reduced-motion:reduce){*{transition:none!important;}}`;
const Page=styled.main`min-height:100vh;max-width:1100px;margin:auto;padding:48px 24px;`;
const Card=styled.section`background:${surface};border:1px solid ${border};border-radius:24px;padding:32px;box-shadow:0 12px 36px #0000000b;`;
const Subtext=styled.p`color:${muted};line-height:1.7;max-width:650px;`;
const Badge=styled.span`color:${text};background:${background};border:1px solid ${border};padding:8px 14px;border-radius:30px;font-size:14px;`;
function Content(){
 const dark=useSelector(s=>s.darkTheme);
 return <Page><header><div><p className="eyebrow">WEB403 / WEEK 7 / DAY 1</p><h1>Make yourself comfortable.</h1><Subtext>A small change in theme. The same familiar space.</Subtext></div><DarkThemeToggle/></header>
 <div className="grid"><Card><Badge>{dark?'Dark':'Light'} theme active</Badge><h2>Your workspace, your way.</h2><Subtext>This interface starts with a light theme. Tick the checkbox to switch every themed component to dark, then untick it to switch back.</Subtext><div className="swatches" aria-label="Theme colour palette"><span style={{background:dark?'#121724':'#f3f5fa'}}/><span style={{background:dark?'#20283a':'#fff'}}/><span style={{background:'#6279e8'}}/></div></Card>
 <Card><p className="eyebrow">ONE SHARED STATE</p><h2>Everything stays in sync.</h2><Subtext>Redux stores the selected theme. A provider reads that state, and styled components choose the matching colours.</Subtext><ol><li>Change the checkbox</li><li>Dispatch the toggle action</li><li>Redux updates the theme</li><li>The interface renders again</li></ol></Card></div><footer>Declan Wilde · React + Redux + styled-components</footer></Page>;
}
export default function App(){return <DarkThemeProvider><GlobalStyle/><Content/></DarkThemeProvider>;}
