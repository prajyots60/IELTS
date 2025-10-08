import React, { useEffect, useState } from "react";


const menuLinks = [
{ label: "Programs", href: "#programs" },
{ label: "Why Us", href: "#features" },
{ label: "Testimonials", href: "#testimonials" },
{ label: "Contact", href: "#contact" },
];


const Navbar = () => {
const [isMenuOpen, setIsMenuOpen] = useState(false);


useEffect(() => {
function onKey(e: KeyboardEvent) {
if (e.key === "Escape") setIsMenuOpen(false);
}


if (isMenuOpen) document.body.style.overflow = "hidden";
else document.body.style.overflow = "";


window.addEventListener("keydown", onKey);
return () => {
window.removeEventListener("keydown", onKey);
document.body.style.overflow = "";
};
}, [isMenuOpen]);


return (
<header className="sticky top-0 z-50">
<nav className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl" aria-label="Main navigation">
<div className="container d-flex align-items-center justify-content-between gap-3 py-3">
<a href="#hero" className="d-flex align-items-center gap-3 text-decoration-none">
<div
className="d-flex align-items-center justify-content-center rounded-circle bg-gradient-to-br from-sky-500 to-emerald-400 text-slate-950 fw-bold"
style={{ width: 48, height: 48 }}
>
IM
</div>


<span className="fw-semibold fs-4 text-white">IELTS Mastery Institute</span>
</a>


<div className="d-none d-lg-flex align-items-center gap-4">
{menuLinks.map((link) => (
<a key={link.label} href={link.href} className="fw-medium text-white/70 hover:text-white">
{link.label}
</a>
))}
export default Navbar;