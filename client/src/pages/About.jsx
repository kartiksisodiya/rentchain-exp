import React from "react";

export default function About() {
  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="section-card grid md:grid-cols-2 gap-8 items-center px-4 py-12 max-w-6xl mx-auto">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About RentChain
          </h1>
          <p className="text-gray-500 mt-3 text-lg leading-relaxed">
            Discover how <span className="font-semibold text-indigo-600">RentChain</span> revolutionizes renting by connecting tenants and landlords with transparency, security, and ease using cutting-edge blockchain technology.
          </p>
        </div>

        <div className="hidden md:flex justify-center">
          <img
            src="/images/about-hero.jpg" // place an illustrative image in public/images
            alt="About RentChain"
            className="rounded-lg object-cover w-full h-64"
          />
        </div>
      </section>

      {/* About Content */}
      <div className="max-w-6xl mx-auto px-4 space-y-8 text-gray-500 text-lg leading-relaxed">

        {/* Blockchain Transparency */}
        <div className="preview-card p-6 rounded shadow hover:bg-gray-100">
          <h2 className="text-2xl font-bold mb-3">🔗 Blockchain-Powered Transparency</h2>
          <p>
            Every transaction and agreement on RentChain is stored on a secure blockchain ledger. This ensures that rental contracts, payment histories, and property details remain <strong>tamper-proof</strong>, <strong>verifiable</strong>, and <strong>trustworthy</strong>. Both landlords and tenants access the same records without intermediaries.
          </p>
        </div>

        {/* Benefits */}
        <div className="preview-card p-6 rounded shadow hover:bg-gray-100">
          <h2 className="text-2xl font-bold mb-3">⚡ Why Choose RentChain?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Transparency:</strong> Smart contracts prevent hidden clauses or disputes.</li>
            <li><strong>Security:</strong> Sensitive data is encrypted and safely stored.</li>
            <li><strong>Trust:</strong> Verified landlord and tenant profiles enhance reliability.</li>
            <li><strong>Efficiency:</strong> Streamlined property search, booking, and payment.</li>
            <li><strong>Flexibility:</strong> Wide range of rental types – apartments, villas, PGs, and more.</li>
          </ul>
        </div>

        {/* How it Works */}
        <div className="preview-card p-6 rounded shadow hover:bg-gray-100">
          <h2 className="text-2xl font-bold mb-3">⚙️ How It Works</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Landlords list properties with complete details and images.</li>
            <li>Tenants explore, filter, and choose based on preferences.</li>
            <li>Both parties sign a <strong>digital blockchain contract</strong> for security.</li>
            <li>Payments are recorded on-chain, ensuring <strong>no fraud</strong> or hidden charges.</li>
            <li>Review and feedback system promotes fairness and accountability.</li>
          </ol>
        </div>

        {/* Closing */}
        <p className="text-center font-medium mt-6">
          At <span className="text-indigo-600 font-bold">RentChain</span>, we empower landlords and tenants with technology that builds <strong>trust, fairness, and convenience</strong>.
        </p>

      </div>
    </div>
  );
}
