import React from "react";
const HeaderApp=()=>{
return(
<>
<header>
<nav className="navbar">
<h2 className="logo">
DRIJ<span>.</span>
</h2>
<ul className="nav-links">
<li>
<a href="#home">Home</a>
</li>
<li>
<a href="#about">About</a>
</li>
<li>
<a href="#skills">Skills</a>
</li>
<li>
<a href="#projects">Projects</a>
</li>
<li>
<a href="#contact">Contact</a>
</li>
<li>
<a href="#account">Account</a>
</li>
</ul>
<a href="#contact" className="nav-btn">
Hire Me
</a>
</nav>
</header>

</>
)
}
export default HeaderApp