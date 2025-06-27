import {useEffect} from 'react'
import { Routes, Route, useLocation  } from 'react-router-dom';

import { Counter } from "./features/counter/Counter"
import { Quotes } from "./features/quotes/Quotes";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './assets/stylesheet/stylesheet.css';


import Navbar from "./features/posts/Navbar";
import Footer from './features/posts/Footer';
import Home from './Home';


import SinglePostPage from './features/posts/SinglePostPage';


export const App = () => (
  <div className="">
    <Navbar />
    <Routes>
      <Route path='/' Component={Home}></Route>
      <Route path='/posts/:postId' Component={SinglePostPage} />
    </Routes>
    <Footer />
  </div>
)


