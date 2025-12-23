import React from 'react'
import PropTypes from 'prop-types'

export default function Navbar(props) {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
  <div className="container-fluid justify-content-center">
    <a className="navbar-brand mx-auto fs-3 fw-semibold" href="/">
      {props.Title}
    </a>
    {/* <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">
            {props.Hometext}
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">
            {props.Abouttext}
          </a>
        </li>
      </ul>

      <form className="d-flex" role="search">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <button className="btn btn-outline-primary mx-2" type="submit">
          Search
        </button>
      </form>
    </div> */}
  </div>
</nav>
</>
  )
}

Navbar.propTypes = {Title:PropTypes.string.isRequired,
                    Hometext:PropTypes.string.isRequired,
                    Abouttext:PropTypes.string.isRequired,
}
