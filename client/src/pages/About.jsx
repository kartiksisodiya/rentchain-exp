import React from "react";
import {
  ShieldCheck,
  Building2,
  Wallet,
  FileCheck2,
  Sparkles,
  Globe2,
  ArrowRight,
} from "lucide-react";

export default function About() {

  const features = [
    {
      icon: <Building2 className="w-8 h-8 text-red-500" />,
      title: "Property Discovery",
      desc: "Browse verified rental properties with rich details, images, and modern search experience.",
    },

    {
      icon: <FileCheck2 className="w-8 h-8 text-red-500" />,
      title: "Smart Contracts",
      desc: "Blockchain-powered lease agreements with secure digital signatures and transparency.",
    },

    {
      icon: <Wallet className="w-8 h-8 text-red-500" />,
      title: "Secure Payments",
      desc: "Hybrid Web2 + Web3 payment system with Razorpay and MetaMask escrow support.",
    },

    {
      icon: <ShieldCheck className="w-8 h-8 text-red-500" />,
      title: "Tamper-Proof Security",
      desc: "Every agreement and transaction is protected through immutable blockchain records.",
    },
  ];

  const roadmap = [
    {
      phase: "Phase 1",
      title: "Property Listings",
      desc: "Modern rental listing platform with search and booking system.",
    },

    {
      phase: "Phase 2",
      title: "Blockchain Agreements",
      desc: "Smart contract lease agreements with decentralized verification.",
    },

    {
      phase: "Phase 3",
      title: "Escrow Payments",
      desc: "On-chain security deposit locking and automated refunds.",
    },

    {
      phase: "Phase 4",
      title: "AI Tenant Screening",
      desc: "Smart recommendations and automated trust verification.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-red-900 text-white">

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">

          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-red-400" />
                <span className="text-sm">
                  Blockchain Powered Rental Ecosystem
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                Smart Renting
                <span className="block text-red-500">
                  Reinvented
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-2xl">
                BlockBricks transforms the rental experience with blockchain-backed
                smart contracts, decentralized escrow payments, and secure
                digital agreements — creating trust between tenants and landlords.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <div className="bg-white/10 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-sm">
                  🔐 Smart Contracts
                </div>

                <div className="bg-white/10 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-sm">
                  💳 Hybrid Payments
                </div>

                <div className="bg-white/10 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-sm">
                  🌐 Web3 Escrow
                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className="hidden md:flex justify-center">

              <div className="relative">

                <img
                  src="/sample/about-hero.jpg"
                  alt="BlockBricks"
                  className="rounded-3xl shadow-2xl border border-white/10 w-full max-w-lg object-cover"
                />

                <div className="absolute -bottom-6 -left-6 bg-red-500 text-white px-6 py-4 rounded-2xl shadow-xl">
                  Trusted Digital Rental Platform
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* WHO WE ARE */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              BlockBricks is a next-generation decentralized rental platform
              designed for modern tenants and landlords who want transparency,
              security, and simplicity in every rental interaction.
            </p>

            <p className="text-gray-600 leading-relaxed text-lg">
              By combining blockchain technology with modern property management,
              BlockBricks eliminates trust issues, paperwork, and payment disputes
              through immutable smart contracts and secure escrow systems.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-xl border p-10">

            <div className="flex items-center gap-3 mb-6">
              <Globe2 className="w-10 h-10 text-red-500" />
              <h3 className="text-2xl font-bold">
                Why BlockBricks?
              </h3>
            </div>

            <div className="space-y-5">

              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Blockchain-backed rental agreements
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Tamper-proof transaction records
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Smart escrow-based security deposits
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                <p className="text-gray-600">
                  Secure digital signatures using MetaMask
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold text-gray-900">
              Core Features
            </h2>

            <p className="text-gray-500 mt-4 text-lg">
              Built for the future of secure digital renting
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {features.map((feature, idx) => (

              <div
                key={idx}
                className="bg-gray-50 border rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >

                <div className="mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-gray-900">
            How BlockBricks Works
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            A seamless decentralized rental journey
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-white rounded-3xl shadow-lg p-8 border relative">

            <div className="absolute -top-5 left-8 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
              1
            </div>

            <h3 className="text-2xl font-bold mt-6 mb-4">
              Discover Properties
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Browse modern rental listings, explore amenities, compare pricing,
              and find your perfect property.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 border relative">

            <div className="absolute -top-5 left-8 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
              2
            </div>

            <h3 className="text-2xl font-bold mt-6 mb-4">
              Smart Agreements
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Blockchain-secured lease agreements are generated automatically
              and digitally signed by both parties.
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 border relative">

            <div className="absolute -top-5 left-8 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
              3
            </div>

            <h3 className="text-2xl font-bold mt-6 mb-4">
              Secure Payments
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Use Razorpay or blockchain escrow to securely pay deposits and
              rent with complete transparency.
            </p>

          </div>

        </div>

      </section>

      {/* ROADMAP */}
      <section className="bg-black text-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold">
              Product Roadmap
            </h2>

            <p className="text-gray-400 mt-4 text-lg">
              Building the future of decentralized rentals
            </p>

          </div>

          <div className="grid md:grid-cols-4 gap-8">

            {roadmap.map((item, idx) => (

              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:bg-white/10 transition"
              >

                <div className="text-red-500 font-semibold mb-3">
                  {item.phase}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* TEAM */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-gray-900">
            Project Owners
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            The minds behind BlockBricks
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">

          {/* KARTIK */}
          <div className="bg-white rounded-3xl shadow-2xl border overflow-hidden group hover:-translate-y-2 transition-all duration-300">

            <div className="h-40 bg-gradient-to-r from-red-500 to-red-700"></div>

            <div className="p-8 text-center -mt-16">

              <img
                src="/sample/user1.jpg"
                alt="Kartik Sisodiya"
                className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-xl object-cover"
              />

              <h3 className="text-2xl font-bold mt-5">
                Kartik Sisodiya
              </h3>

              <p className="text-red-500 font-medium mt-1">
                Founder & Full Stack Developer
              </p>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Focused on building secure blockchain-powered rental systems,
                smart contracts, and scalable full-stack architecture.
              </p>

            </div>

          </div>

          {/* KARTIKEY */}
          <div className="bg-white rounded-3xl shadow-2xl border overflow-hidden group hover:-translate-y-2 transition-all duration-300">

            <div className="h-40 bg-gradient-to-r from-black to-gray-800"></div>

            <div className="p-8 text-center -mt-16">

              <img
                src="/sample/user2.jpg"
                alt="Kartikey Gupta"
                className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-xl object-cover"
              />

              <h3 className="text-2xl font-bold mt-5">
                Kartikey Gupta
              </h3>

              <p className="text-red-500 font-medium mt-1">
                Co-Founder & Blockchain Architect
              </p>

              <p className="text-gray-600 mt-4 leading-relaxed">
                Specializing in decentralized systems, escrow smart contracts,
                blockchain integrations, and Web3 infrastructure.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER CTA */}
      <section className="pb-24 px-6">

        <div className="max-w-5xl mx-auto bg-gradient-to-r from-red-500 to-red-700 rounded-[2rem] p-12 text-white text-center shadow-2xl">

          <h2 className="text-4xl font-bold">
            Ready to Experience the Future of Renting?
          </h2>

          <p className="mt-4 text-lg text-red-100">
            Secure rentals. Blockchain agreements. Transparent payments.
          </p>

          <button className="mt-8 bg-white text-red-600 px-8 py-4 rounded-2xl font-semibold inline-flex items-center gap-2 hover:scale-105 transition">
            Explore Properties
            <ArrowRight className="w-5 h-5" />
          </button>

        </div>

      </section>

    </div>
  );
}

