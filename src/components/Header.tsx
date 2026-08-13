import React from 'react'

import { useSelector } from "react-redux";

const Header=()=>{

    const userName = useSelector((state) => state.user.name);
    return (
    <header>
      Welcome, {userName}
    </header>
  );
}

export default Header;