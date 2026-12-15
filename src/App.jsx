import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header, Footer } from './components/SiteChrome.jsx';
import Home from './pages/Home.jsx';
import { EquipmentIndex } from './pages/Equipment.jsx';
import { EquipmentDetail, BrandDirectory, BrandPage, CategoryPage, ProductDetailsPage } from './pages/BrowsePages.jsx';
import { SparePartsPage, FastMovingPage } from './pages/Catalogue.jsx';
import { RequestQuotePage, ContactPage } from './pages/EnquiryPages.jsx';
import { AboutPage, NotFoundPage, ServicesPage } from './pages/CompanyPages.jsx';

function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0);},[pathname]);return null;}
export default function App(){return <><ScrollToTop/><Header/><main className="min-h-screen"><Routes><Route path="/" element={<Home/>}/><Route path="/equipment" element={<EquipmentIndex/>}/><Route path="/brands" element={<BrandDirectory/>}/><Route path="/equipment/:equipmentSlug" element={<EquipmentDetail/>}/><Route path="/equipment/:equipmentSlug/:brandSlug" element={<BrandPage/>}/><Route path="/equipment/:equipmentSlug/:brandSlug/:categorySlug" element={<CategoryPage/>}/><Route path="/equipment/:equipmentSlug/:brandSlug/:categorySlug/:productSlug" element={<ProductDetailsPage/>}/><Route path="/spare-parts" element={<SparePartsPage/>}/><Route path="/fast-moving-parts" element={<FastMovingPage/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/request-quote" element={<RequestQuotePage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="*" element={<NotFoundPage/>}/></Routes></main><Footer/></>;}
