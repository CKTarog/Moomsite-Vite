// import { useEffect, useState, createContext, useRef} from 'react'
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import './App.css'
// import {Header, Navbar, ScrollSpy, Info, CardCarousel, LikesDislikes, Hobbies, Drawings, SingKaraoke, Songs, Footer, NavMain} from './Components'
// import KaraokePage from './Pages/KaraokePage.jsx';
// import MembersPage from './Pages/MembersPage.jsx';

// // function Clock() {
// //   const [time, setTime] = useState(new Date().toLocaleTimeString());

// //   useEffect(() => {
// //     const timerID = setInterval(() => {
// //       setTime(new Date().toLocaleTimeString());
// //     }, 1000);//in miliseconds

// //     return () => clearInterval(timerID);
// //   }, []);

// //   return <h2>Current Time: {time}</h2>
// // }
// // const ThemeContext = createContext('light');
// // export default function App() {
// //   const [theme , setTheme] = useState('light');

// //   return (
// //     <ThemeContext.Provider value={theme}>
// //       <div className="app-container">
// //         <label>
// //           <input type='checkbox' checked={theme ==='dark'} onChange={(e) => {
// //             setTheme(e.target.checked ? 'dark' : 'light');
// //           }} />
// //         </label>

// //         <div>
// //           <p>Layout container</p>
// //           <ThemeButton/>
// //         </div>
// //       </div>
// //     </ThemeContext.Provider>
// //   );
// // }

// // function ThemeButton() {
// //   const theme = useState(ThemeContext);
// //   const styles = {
// //     backgroundColor: theme === 'dark' ? '#333' : '#FFF',
// //     color: theme === 'dark' ? '#FFF' : '#333',
// //   };
// //   return <button style={styles}> {theme} Button</button>;
// // }

// // function App() {
// //   const [page, setPage] = useState('main');

// //   let content;
// //   if (page === 'Home') {
// //     content = <App />;
// //   } else if (page === 'karaoke') {
// //     content = <KaraokePage />;
// //   } else if (page === 'members') {
// //     content = <MembersPage />;
// //   }

// //   return (
// //     <>
// //       <div className="App">
// //         <Header />
// //         <Navbar>
// //           <button onClick={() => setPage('Home')}>Home</button>
// //           <button onClick={() => setPage('karaoke')}>Karaoke</button>
// //           <button onClick={() => setPage('members')}>Members</button>
// //         </Navbar>
// //          {content}
// //       </div>
// //     </>
// //   )
// // }

// function App() {
//   // const inputRef = useRef(null)

//   // const handleClick = () => {
//   //   inputRef.current.focus();
//   // }
//   // // return (
//   //   <>
//   //     <input ref={inputRef} type="text"/>
//   //     <button onClick={handleClick}>Focus</button>
//   //   </>
//   // )

//   const [count, setCount] = useState(0);
//   const timerIdRef = useRef(null);

//   const startHandler = () => {
//     if (timerIdRef.current) return;
    
//     timerIdRef.current = setInterval(() => {
//       setCount((prevCount) => prevCount + 1);
//     }, 1000);
//   }
//   const stopHandler = () => {
//     clearInterval(timerIdRef.current);
//     timerIdRef.current = null;
//   }

//   useEffect(() => {
//     return () => clearInterval(timerIdRef.current);
//   }, []);
//   return (
//     <div>
//       <h2>Count: {count}</h2>
//       <button onClick={startHandler}>Start</button>
//       <button onClick={stopHandler}>Stop</button>
//     </div>
//   )
// }

// export default App
