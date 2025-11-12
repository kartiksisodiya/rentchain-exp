// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom';

// import PropertyCard from '../components/PropertyCard'
// import SearchBar from '../components/SearchBar'
// import sampleData from "../data/sampleProperties";


// export default function Home(){
//   const [props, setProps] = useState([])
//   useEffect(()=> { setProps(sampleData) }, [])

//   const handleSearch = (q) => {
//     if(!q) return setProps(sampleData)
//     const lower = q.toLowerCase()
//     setProps(sampleData.filter(p => (p.title + ' ' + (p.address||p.location)).toLowerCase().includes(lower)))
//   }

//   return (
//     <div className="space-y-8">
//       {/* Hero area */}
//       <section className="section-card grid md:grid-cols-2 gap-8 items-center">
//         <div>
//           <h1 className="hero-title text-4xl md:text-5xl">The best place to find your dream house</h1>
//           <p className="text-gray-500 mt-3">Discover apartments, houses and other listings for rent and sale. Clean, rounded UI inspired by your screenshots.</p>

//           <div className="mt-6 max-w-xl">
//             <SearchBar onSearch={handleSearch} />
//           </div>
//         </div>

//         <div className="hidden md:flex justify-center">
//           <div className="device-frame w-full max-w-md">
//             {/* preview device card — put a collage/placeholder */}
//             <img src="/sample/hero-collage.jpg" alt="hero" className="rounded-lg object-cover w-full h-64" />
//           </div>
//         </div>
//       </section>

//       {/* Featured */}
//       <section>
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-2xl font-bold">Featured properties</h2>
//           <button className="text-sm text-gray-600">Browse all properties</button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {props.map(p => <PropertyCard key={p.id} p={p} />)}
//         </div>
//       </section>

//       {/* Single property preview and category preview sections */}
//       <section className="mt-8 grid md:grid-cols-2 gap-6">
//         <div className="preview-card">
//           <h3 className="text-xl font-bold mb-2">Single Property</h3>
//           <p className="text-gray-500">A clean single property layout with gallery and contact details.</p>
//         </div>
//         <div className="preview-card">
//           <h3 className="text-xl font-bold mb-2">Property Category</h3>
//           <p className="text-gray-500">Category listing pages with hero and filter controls.</p>
//         </div>
//       </section>

//       {/* Blog / Submit preview */}
//       <section className="mt-8">
//         <div className="preview-card">
//           <h3 className="text-xl font-bold mb-2">Submit Property</h3>
//           <p className="text-gray-500">Form page to post property for rent or sale.</p>
//         </div>
//       </section>

//       {/* FAQs preview */}
//       <section className="mt-8">
//         <div className="preview-card">
//           <h3 className="text-xl font-bold mb-2">FAQs</h3>
//           <p className="text-gray-500">Accordion style FAQ section with categories.</p>
//         </div>
//       </section>
//     </div>
//   )
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PropertyList from "../components/PropertyList";
import SearchBar from "../components/SearchBar";
import sampleProperties from "../data/sampleProperties";

export default function Home({ properties, setProperties }) {
  const [filteredProps, setFilteredProps] = useState(sampleProperties);
  const [openFAQ, setOpenFAQ] = useState(null);
  const navigate = useNavigate();

  // Merge backend/sample properties
  useEffect(() => {
    const merged = [
      ...sampleProperties,
      ...(properties || []).filter(
        (p) => !sampleProperties.some((sp) => sp._id === p._id || sp.id === p.id)
      ),
    ];
    setFilteredProps(merged);
  }, [properties]);

  // Search filter
  const handleSearch = (q) => {
    const merged = [
      ...sampleProperties,
      ...(properties || []).filter(
        (p) => !sampleProperties.some((sp) => sp._id === p._id || sp.id === p.id)
      ),
    ];

    if (!q) {
      setFilteredProps(merged);
      return;
    }

    const lower = q.toLowerCase();
    setFilteredProps(
      merged.filter(
        (p) =>
          (p.title + " " + (p.address || p.location))
            .toLowerCase()
            .includes(lower)
      )
    );
  };

  const faqs = [
    { question: "How to submit property?", answer: "Go to the Submit Property page." },
    { question: "How to browse categories?", answer: "Use the Property Category preview." },
    { question: "How to view a property?", answer: "Click on Single Property preview or featured properties." }
  ];

  return (
    <div className="space-y-8">
      {/* Hero area */}
      <section className="section-card grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="hero-title text-4xl md:text-5xl">The best place to find your dream house</h1>
          <p className="text-gray-500 mt-3">
            Discover apartments, houses and other listings for rent and sale.
          </p>
          <div className="mt-6 max-w-xl">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>

        <div className="hidden md:flex justify-center">
          <div className="device-frame w-full max-w-md">
            <img
              src="/sample/hero-collage.jpg"
              alt="hero"
              className="rounded-lg object-cover w-full h-64"
            />
          </div>
        </div>
      </section>

      {/* Featured properties */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Featured properties</h2>
          <button className="text-sm text-gray-600">Browse all properties</button>
        </div>
        <PropertyList properties={filteredProps} setProperties={setProperties} />
      </section>

      {/* Single property preview and category preview */}
      <section className="mt-8 grid md:grid-cols-2 gap-6">
        <div
          className="preview-card cursor-pointer hover:bg-gray-100 p-4 rounded shadow"
          onClick={() =>
            navigate(`/property/${filteredProps[0]?._id || filteredProps[0]?.id}`)
          }
        >
          <h3 className="text-xl font-bold mb-2">Single Property</h3>
          <p className="text-gray-500">A clean single property layout with gallery and contact details.</p>
        </div>
        <div
          className="preview-card cursor-pointer hover:bg-gray-100 p-4 rounded shadow"
          onClick={() => navigate("/category/newyork")}
        >
          <h3 className="text-xl font-bold mb-2">Property Category</h3>
          <p className="text-gray-500">Category listing pages with hero and filter controls.</p>
        </div>
      </section>

      {/* Submit Property */}
      <section className="mt-8">
        <div
          className="preview-card cursor-pointer hover:bg-gray-100 p-4 rounded shadow"
          onClick={() => navigate("/submit")}
        >
          <h3 className="text-xl font-bold mb-2">Submit Property</h3>
          <p className="text-gray-500">Form page to post property for rent or sale.</p>
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-8">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="preview-card p-4 mb-2 cursor-pointer"
            onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
          >
            <h3 className="text-lg font-bold">{faq.question}</h3>
            {openFAQ === index && <p className="text-gray-500 mt-2">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </div>
  );
}
