import React from "react";

export default function About() {
  return (
    <div className="space-y-10">
      {/* HERO SECTION */}
      <section className="section-card grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="hero-title text-4xl md:text-5xl font-bold">
            About RentChain
          </h1>
          <p className="text-gray-500 mt-3 leading-relaxed">
            RentChain is a next-generation smart-contract–powered rental
            platform designed to streamline and secure every step of the
            property rental journey. From discovery to agreement signing to
            payments — everything is **digital, tamper-proof, and transparent**.
          </p>
        </div>

        <div className="hidden md:flex justify-center">
          <div className="device-frame w-full max-w-md">
            <img
              src="/sample/about-hero.jpg"
              alt="About RentChain"
              className="rounded-lg object-cover w-full h-64"
            />
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section-card space-y-4">
        <h2 className="text-2xl font-bold">Who We Are</h2>
        <p className="text-gray-600 leading-relaxed">
          RentChain is built for the modern renter and property owner.  
          Our platform eliminates outdated paperwork, brokerage dependency,
          and trust issues between tenants and landlords.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Using **blockchain-backed smart contracts**, RentChain ensures your
          rental agreements are digitally signed, permanently secured, and
          impossible to tamper with — giving you peace of mind.
        </p>
      </section>

      {/* OUR MISSION */}
      <section className="section-card space-y-4">
        <h2 className="text-2xl font-bold">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          To simplify renting through technology by creating a seamless,
          fast, and transparent digital rental ecosystem where landlords and
          tenants can interact with complete trust — without intermediaries,
          hidden charges, or disputes.
        </p>
      </section>

      {/* HOW RENTCHAIN WORKS */}
      <section className="section-card space-y-6">
        <h2 className="text-2xl font-bold">How RentChain Works</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg mb-2">1. Discover Properties</h3>
            <p className="text-gray-600">
              Browse curated listings, explore photos, and compare amenities.
            </p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg mb-2">2. Smart Contract Agreement</h3>
            <p className="text-gray-600">
              RentChain generates a blockchain-secured agreement for the
              landlord and tenant to sign digitally.
            </p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg mb-2">3. Digital Payments</h3>
            <p className="text-gray-600">
              Pay rent, deposit, and maintenance securely through Razorpay,
              recorded directly in your smart contract.
            </p>
          </div>
        </div>
      </section>

      {/* SMART CONTRACT FEATURES */}
      <section className="section-card space-y-6">
        <h2 className="text-2xl font-bold">Why Smart Contracts?</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Immutable Agreements</h3>
            <p className="text-gray-600">
              Once signed, the rental contract is locked on blockchain —
              absolutely impossible to modify or dispute.
            </p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Automatic Payment Tracking</h3>
            <p className="text-gray-600">
              Rent and deposit payments are automatically logged in the smart
              contract, ensuring complete transparency.
            </p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">No Middlemen</h3>
            <p className="text-gray-600">
              Blockchain removes the need for brokers or agents — saving time
              and money for both parties.
            </p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Instant Verification</h3>
            <p className="text-gray-600">
              Landlords can instantly verify tenant identity, agreement
              status, and payments through the smart ledger.
            </p>
          </div>
        </div>
      </section>

      {/* OUR VISION */}
      <section className="section-card space-y-4">
        <h2 className="text-2xl font-bold">Our Vision</h2>
        <p className="text-gray-600 leading-relaxed">
          RentChain aims to become the trusted layer of digital infrastructure
          for rental housing worldwide — combining blockchain security with
          modern user-friendly technology.
        </p>
      </section>

      {/* ROADMAP */}
      <section className="section-card space-y-6">
        <h2 className="text-2xl font-bold">Roadmap</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Phase 1</h3>
            <p className="text-gray-600">Property listings + Basic contracts</p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Phase 2</h3>
            <p className="text-gray-600">Blockchain-powered agreements</p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Phase 3</h3>
            <p className="text-gray-600">Secure payment automation</p>
          </div>

          <div className="preview-card p-4">
            <h3 className="font-semibold text-lg">Phase 4</h3>
            <p className="text-gray-600">AI-based tenant screening</p>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="section-card space-y-6">
        <h2 className="text-2xl font-bold">Our Team</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="preview-card p-4 text-center">
            <img
              src="/sample/user1.jpg"
              alt="Founder"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="font-semibold text-lg">Kartik Sisodiya</h3>
            <p className="text-gray-600 text-sm">Founder / Developer</p>
          </div>

          <div className="preview-card p-4 text-center">
            <img
              src="/sample/user2.jpg"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="font-semibold text-lg">Design Lead</h3>
            <p className="text-gray-600 text-sm">UI/UX & Branding</p>
          </div>

          <div className="preview-card p-4 text-center">
            <img
              src="/sample/user3.jpg"
              alt="Team Member"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="font-semibold text-lg">Smart Contract Lead</h3>
            <p className="text-gray-600 text-sm">Blockchain Engineer</p>
          </div>
        </div>
      </section>
    </div>
  );
}
