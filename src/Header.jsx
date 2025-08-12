import React from 'react'

function Header(props) {
  return (
    <>
        <div>
            <h1>Welcome to header component. | {props.email} | {props.phone}</h1>
        </div>
    </>
  )
}


export default Header;
