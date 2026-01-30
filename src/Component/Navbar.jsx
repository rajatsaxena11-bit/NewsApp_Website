import React, { Component } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default class Navbar extends Component {
  constructor() {
    super()
    this.state = {
      search: ""
    }
  }
  postSearch(e) {
    e.preventDefault()
    this.props.getSearch(this.state.search)
    // this.setState({search:""})
  }
  render() {
    return (
      <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/" onClick={()=>this.props.getSearch("")}>NewsApp</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-5">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="All" onClick={()=>this.props.getSearch("")}>All</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/Politics" onClick={()=>this.props.getSearch("")}>Politics</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/Crime" onClick={()=>this.props.getSearch("")}>Crime</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/Science" onClick={()=>this.props.getSearch("")}>Science</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/Technology" onClick={()=>this.props.getSearch("")}>Technology</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/Entertainment" onClick={()=>this.props.getSearch("")}>Entertainment</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/Sports" onClick={()=>this.props.getSearch("")}>Sports</Link>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Other
                  </a>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" to="/Cricket" onClick={()=>this.props.getSearch("")}>Cricket</Link></li>
                    <li><Link className="dropdown-item" to="/IPL" onClick={()=>this.props.getSearch("")}>IPL</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><Link className="dropdown-item" to="/Economics" onClick={()=>this.props.getSearch("")}>Economics</Link></li>
                    <li><Link className="dropdown-item" to="/International" onClick={()=>this.props.getSearch("")}>International</Link></li>
                    <li><Link className="dropdown-item" to="/India" onClick={()=>this.props.getSearch("")}>India</Link></li>
                    <li><Link className="dropdown-item" to="/Jokes" onClick={()=>this.props.getSearch("")}>Jokes</Link></li>
                  </ul>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Language
                  </a>
                  <ul className="dropdown-menu">
                    <li><button className="dropdown-item" onClick={() => this.props.getLanguage("hi")}>Hindi</button></li>
                    <li><button className="dropdown-item" onClick={() => this.props.getLanguage("en")}>English</button></li>
                  </ul>
                </li>
              </ul>
              <form className="d-flex" role="search" onSubmit={(e) => this.postSearch(e)}>
                <input className="form-control me-2" type="search" name='search' onChange={(e) => this.setState({ search: e.target.value })} placeholder="Search" aria-label="Search" />
                <button className="btn btn-outline-success" type="submit">Search</button>
              </form>
            </div>
          </div>
        </nav>
      </>
    )
  }
}
