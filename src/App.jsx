import { Component, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import Footer from './Component/Footer'


export default class App extends Component {
  constructor() {
    super()
    this.state = {
      language: "hi",
      search: ""
    }
  }
  getLanguage = (input) => {
    this.setState({ language: input });
  };
  getSearch = (input) => {
    this.setState({ search: input });
  };

  render() {
    return (
      <>
        <BrowserRouter>
          <Navbar getLanguage={this.getLanguage}  getSearch={this.getSearch} />
          <Routes>
            <Route exact path="/" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"All" }/>} />
            <Route exact path="/All" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"All" }/>} />
            <Route exact path="/Politics" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Politics" }/>} />
            <Route exact path="/Crime" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Crime" }/>} />
            <Route exact path="/Science" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Science" }/>} />
            <Route exact path="/Technology" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Technology" }/>} />
            <Route exact path="/Entertainment" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Entertainment" }/>} />
            <Route exact path="/Sports" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Sports" }/>} />
            <Route exact path="/Cricket" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Cricket"} />} />
            <Route exact path="/IPL" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"IPL" }/>} />
            <Route exact path="/Economics" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Economics" }/>} />
            <Route exact path="/International" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"International" }/>} />
            <Route exact path="/India" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"India" }/>} />
            <Route exact path="/Jokes" element={<Home language={this.state.language} q= {this.state.search?this.state.search:"Jokes" }/>} />
          </Routes>
          {/* <Footer/> */}
        </BrowserRouter>
      </>
    )
  }
}

