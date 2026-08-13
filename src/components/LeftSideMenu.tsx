import React from 'react'

import { useSelector } from "react-redux";

const LeftSideMenu=()=>{

    const userName = useSelector((state) => state.user.name);
    return (
    <header>
     User : {userName}
    </header>
  );
}

export default LeftSideMenu;