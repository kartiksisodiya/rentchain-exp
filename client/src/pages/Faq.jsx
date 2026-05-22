import React, { useState } from "react";

import {
  ChevronDown,
  ShieldCheck,
  Wallet,
  FileCheck2,
  Building2,
  Sparkles,
} from "lucide-react";

export default function Faq() {

  const [open, setOpen] =
    useState(null);

  const faqs = [
    {
      category: "General",

      icon: (
        <Sparkles className="w-6 h-6 text-red-500" />
      ),

      items: [
        {
          q: "What is RentChain?",

          a: "RentChain is a blockchain-powered rental platform that simplifies property renting using smart contracts, digital agreements, secure payments, and decentralized escrow systems.",
        },

        {
          q: "Do I need blockchain knowledge to use RentChain?",

          a: "No. RentChain is designed for everyone. Blockchain technology works behind the scenes while you enjoy a modern and simple rental experience.",
        },
      ],
    },

    {
      category:
        "Smart Contracts & Agreements",

      icon: (
        <FileCheck2 className="w-6 h-6 text-red-500" />
      ),

      items: [
        {
          q: "How do smart contracts work?",

          a: "Once a landlord and tenant agree, RentChain generates a blockchain-secured lease agreement that is digitally signed and permanently stored.",
        },

        {
          q: "Can agreements be changed later?",

          a: "No. Smart contracts are immutable after signing. Any modifications require a completely new agreement signed by both parties.",
        },

        {
          q: "Are digital agreements legally valid?",

          a: "Yes. Digital signatures are legally recognized, and blockchain timestamps add tamper-proof verification for additional trust and transparency.",
        },
      ],
    },

    {
      category: "Payments",

      icon: (
        <Wallet className="w-6 h-6 text-red-500" />
      ),

      items: [
        {
          q: "How are payments handled?",

          a: "RentChain supports both Razorpay payments and MetaMask blockchain escrow payments for deposits and rent transfers.",
        },

        {
          q: "Are payments secure?",

          a: "Absolutely. Razorpay provides PCI DSS Level 1 security while blockchain escrow ensures transparent and tamper-proof transactions.",
        },

        {
          q: "Do I receive payment receipts?",

          a: "Yes. Every payment generates digital receipts and blockchain transaction records visible inside your dashboard.",
        },
      ],
    },

    {
      category: "Tenants",

      icon: (
        <Building2 className="w-6 h-6 text-red-500" />
      ),

      items: [
        {
          q: "How do I book a property?",

          a: "Simply browse properties, select your preferred rental duration, and pay securely using Razorpay or blockchain escrow.",
        },

        {
          q: "Can I track my agreements and payments?",

          a: "Yes. Your dashboard provides access to active leases, payment history, smart contract status, and receipts.",
        },
      ],
    },

    {
      category: "Landlords",

      icon: (
        <ShieldCheck className="w-6 h-6 text-red-500" />
      ),

      items: [
        {
          q: "How do I list properties?",

          a: "Go to the landlord dashboard, upload property details and images, and publish instantly to the RentChain marketplace.",
        },

        {
          q: "Can I manage tenant requests?",

          a: "Yes. The landlord dashboard includes request management, booking approvals, lease signing, and escrow tracking.",
        },

        {
          q: "How do escrow refunds work?",

          a: "Security deposits can be securely locked in blockchain escrow and automatically released based on lease conditions and damage reports.",
        },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-red-900 text-white py-24 px-6">

        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2 rounded-full mb-6 backdrop-blur-sm">

            <Sparkles className="w-4 h-4 text-red-400" />

            <span className="text-sm">
              Frequently Asked Questions
            </span>

          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">

            Everything About
            <span className="block text-red-500">
              RentChain
            </span>

          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">

            Learn how RentChain uses blockchain technology, smart contracts,
            secure payments, and decentralized escrow systems to modernize
            property rentals.

          </p>

        </div>

      </section>

      {/* FAQ CONTENT */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="space-y-12">

          {faqs.map((cat, idx) => (

            <div
              key={idx}
              className="bg-white rounded-[2rem] shadow-xl border overflow-hidden"
            >

              {/* CATEGORY HEADER */}
              <div className="flex items-center gap-4 px-8 py-6 border-b bg-gray-50">

                <div className="bg-red-100 p-3 rounded-2xl">
                  {cat.icon}
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  {cat.category}
                </h2>

              </div>

              {/* FAQ ITEMS */}
              <div className="divide-y">

                {cat.items.map(
                  (faq, index) => {

                    const key =
                      `${idx}-${index}`;

                    const isOpen =
                      open === key;

                    return (

                      <div
                        key={key}
                        className="transition-all duration-300"
                      >

                        {/* QUESTION */}
                        <button
                          onClick={() =>
                            setOpen(
                              isOpen
                                ? null
                                : key
                            )
                          }
                          className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-gray-50 transition"
                        >

                          <h3 className="text-lg md:text-xl font-semibold text-gray-800 pr-6">
                            {faq.q}
                          </h3>

                          <div
                            className={`transition-transform duration-300 ${
                              isOpen
                                ? "rotate-180"
                                : ""
                            }`}
                          >

                            <ChevronDown className="w-6 h-6 text-red-500" />

                          </div>

                        </button>

                        {/* ANSWER */}
                        <div
                          className={`overflow-hidden transition-all duration-300 ${
                            isOpen
                              ? "max-h-96 opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                        >

                          <div className="px-8 pb-6">

                            <div className="bg-gray-50 border rounded-2xl p-6">

                              <p className="text-gray-600 leading-relaxed text-lg">
                                {faq.a}
                              </p>

                            </div>

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="pb-24 px-6">

        <div className="max-w-5xl mx-auto bg-gradient-to-r from-red-500 to-red-700 rounded-[2rem] p-12 text-white text-center shadow-2xl">

          <h2 className="text-4xl font-bold">
            Still Have Questions?
          </h2>

          <p className="mt-4 text-lg text-red-100">
            Our platform is designed to make renting secure, transparent,
            and effortless for everyone.
          </p>

          <button className="mt-8 bg-white text-red-600 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
            Contact Support
          </button>

        </div>

      </section>

    </div>
  );
}