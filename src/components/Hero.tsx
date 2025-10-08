import React from "react";


const Hero = () => (
<section id="hero" className="py-20 lg:py-28 position-relative overflow-hidden">
<div className="container position-relative">
<div className="row align-items-center gy-5">
<div className="col-lg-6">
<span className="badge bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 fw-semibold mb-3 rounded-pill px-3 py-2">
Band 8+ Roadmap • Cohort starting Oct 15
</span>
<h1 className="display-4 fw-bold mb-4 text-white">
Master the IELTS with <span className="gradient-text">adaptive coaching</span> and AI insights.
</h1>
<p className="fs-5 text-white/70 mb-4">
Personalized study plans, live speaking studios, and data-backed feedback crafted by certified IELTS mentors. Built to help ambitious learners achieve band 7.5+ faster.
</p>


<div className="d-flex flex-column flex-sm-row gap-3">
<a href="#contact" className="btn btn-primary btn-lg rounded-pill px-4 fw-semibold shadow-lg">
Start Free Consultation
</a>
<a href="#features" className="btn btn-outline-light btn-lg rounded-pill px-4 fw-semibold">
Explore Programs
</a>
</div>


<div className="glass-card d-flex flex-wrap gap-4 align-items-center mt-5 p-4 text-white/80">
<div>
<p className="fs-2 fw-bold mb-0">12k+</p>
<span className="text-white/60">Students coached worldwide</span>
</div>
<div>
<p className="fs-2 fw-bold mb-0">94%</p>
<span className="text-white/60">Scored Band 7 or higher</span>
</div>
<div>
<p className="fs-2 fw-bold mb-0">5★</p>
<span className="text-white/60">Rated by alumni</span>
</div>
</div>
</div>


<div className="col-lg-6">
<div className="position-relative">
<div className="glass-card p-3 rounded-5">
<img
src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1400&auto=format&fit=crop"
alt="Students collaborating in IELTS coaching session"
className="img-fluid rounded-5 shadow-lg"
loading="lazy"
style={{ width: "100%", height: "auto" }}
/>
</div>


<div
className="glass-card position-absolute top-0 start-100 translate-middle-x p-4 d-none d-md-block"
style={{ maxWidth: 220 }}
aria-hidden="true"
>
<p className="fw-semibold mb-1 text-white">Friday Speaking Lab</p>
export default Hero;