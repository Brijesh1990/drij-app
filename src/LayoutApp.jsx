import React from "react";
import HeaderApp from "./HeaderApp";
import BannerApp from "./BannerApp";
import ContentApp from "./ContentApp";
import FooterApp from "./FooterApp";
const LayoutApp=()=>{
    return(
        <>
          <HeaderApp />
          <BannerApp />
          <ContentApp />
          <FooterApp />
        </>
    )
}
export default LayoutApp