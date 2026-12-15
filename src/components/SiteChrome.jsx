import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Menu, Phone, Search, ShoppingBasket, X } from 'lucide-react';
import { company } from '../data/company.js';
import { useQuote } from '../context/QuoteContext.jsx';

const navItems = [['Home','/'],['Equipment','/equipment'],['Brands','/brands'],['Spare Parts','/spare-parts'],['Services','/services'],['About Us','/about'],['Contact','/contact']];
export function Header(){
  const [query,setQuery]=useState('');const [open,setOpen]=useState(false);const navigate=useNavigate();const {items}=useQuote();
  function submit(event){event.preventDefault();navigate(`/spare-parts?q=${encodeURIComponent(query.trim())}`);setOpen(false);}
  return <>
    <div className="topbar"><div className="container topbar-row"><span>Spare parts · Workshop services · Pipe work · Pokhara</span><div><a href={`tel:${company.phoneLink}`}>{company.phone}</a><i/> <a href={`mailto:${company.email}`}>{company.email}</a></div></div></div>
    <header className="site-header"><div className="container nav-row">
      <Link to="/" className="wordmark" aria-label={`${company.name} home`}><span className="logo-badge">S</span><span><b>{company.shortName}</b><small>AUTO PARTS PVT. LTD.</small></span></Link>
      <nav className="desktop-nav">{navItems.map(([label,path])=><NavLink key={label} to={path} end={path==='/'}>{label}</NavLink>)}</nav>
      <div className="nav-tools"><form className="nav-search" onSubmit={submit}><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Part, brand or reference" aria-label="Search spare parts"/><button aria-label="Submit search"><ArrowRight size={15}/></button></form><Link className="cart-button" to="/request-quote" aria-label={`${items.length} items in quote list`}><ShoppingBasket size={20}/><span>{items.length}</span></Link><button className="mobile-menu-button" onClick={()=>setOpen(x=>!x)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
    </div>{open&&<div className="mobile-menu"><div className="container mobile-menu-inner">{navItems.map(([label,path])=><Link key={label} to={path} onClick={()=>setOpen(false)}>{label}</Link>)}<Link to="/fast-moving-parts" onClick={()=>setOpen(false)}>Fast-moving parts</Link><form className="mobile-search" onSubmit={submit}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the catalogue"/><button aria-label="Search"><Search size={17}/></button></form></div></div>}</header>
  </>;
}
export function Footer(){return <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Link to="/" className="wordmark"><span className="logo-badge">S</span><span><b>{company.shortName}</b><small>AUTO PARTS PVT. LTD.</small></span></Link><p>Spare parts, workshop servicing and pipe services for Nepal’s working fleets.</p><Link to="/about" className="footer-more">Learn about us <ArrowRight size={15}/></Link></div><div><h3>Explore</h3><Link to="/equipment">Equipment</Link><Link to="/brands">Brand directory</Link><Link to="/spare-parts">Spare parts catalogue</Link><Link to="/fast-moving-parts">Fast-moving parts</Link></div><div><h3>Get support</h3><Link to="/services">Workshop &amp; pipe services</Link><Link to="/request-quote">Request a quote</Link><Link to="/contact">Contact</Link><Link to="/about">About {company.shortName}</Link></div><div className="footer-contact"><h3>Talk to our team</h3><span><MapPin size={16}/>{company.address}</span><a href={`tel:${company.phoneLink}`}><Phone size={16}/>{company.phone}</a><a href={`mailto:${company.email}`}><Mail size={16}/>{company.email}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span><span>Brand names are used as equipment references. Availability and fitment require confirmation.</span></div></footer>;}
