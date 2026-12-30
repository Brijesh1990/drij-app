import React from "react";
import drij from './drij.jpg'
const BannerApp=()=>{
return(
<>
<>
{/* Hero Section */}
<section className="hero" id="home">
<div className="hero-content">
<p className="welcome">HELLO, I'M DRIJ 👋</p>
<h1>
Creative <span>Frontend</span>
<br />
Developer
</h1>
<p className="description">
I build beautiful, responsive and user-friendly websites using modern
frontend technologies. Turning creative ideas into digital experiences.
</p>
<div className="hero-buttons">
<a href="#projects" className="btn primary">
View Projects
</a>
<a href="#contact" className="btn secondary">
Contact Me
</a>
</div>
<div className="social">
<a href="https://github.com/">GitHub</a>
<a href="https://linkedin.com/">LinkedIn</a>
</div>
</div>
<div className="hero-image">
<div className="profile-card">
<div className="profile-icon">
<img src={drij}  />    
</div>
<h2>DRIJ</h2>
<p>Frontend Developer</p>
<span>Available for Work ●</span>
</div>
</div>
</section>
</>

</>
)
}
export default BannerApp