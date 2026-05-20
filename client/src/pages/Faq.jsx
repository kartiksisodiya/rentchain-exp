import React, { useState } from "react";

export default function Faq() {
  const [open, setOpen] = useState(null);

  // FAQ LIST
  const faqs = [
    {
      category: "General",
      items: [
        {
          q: "What is RentChain?",
          a: "RentChain is a blockchain-powered rental platform that manages property listings, tenant requests, rent payments, and rental agreements using secure smart contracts. It ensures transparency, eliminates fraud, and makes renting seamless.",
        },
        {
          q: "Do I need to understand blockchain to use RentChain?",
          a: "No. All blockchain functions happen behind the scenes. You interact with RentChain just like a regular rental platform — clean UI, simple steps, and instant results.",
        },
      ],
    },

    {
      category: "Smart Contract & Agreements",
      items: [
        {
          q: "How does the digital rental agreement work?",
          a: "RentChain uses smart contracts stored on blockchain. When a landlord and tenant agree, the contract is signed digitally and stored immutably. No one can modify or delete it, protecting both parties.",
        },
        {
          q: "Is the digital agreement legally valid?",
          a: "Yes. Digital signatures are legally accepted under the IT Act in India. Additionally, blockchain timestamps add tamper-proof verification, strengthening the legality of the agreement.",
        },
        {
          q: "Can smart contracts be changed after signing?",
          a: "No. A smart contract is immutable. If changes are needed, a new agreement must be created and mutually signed.",
        },
      ],
    },

    {
      category: "Payments",
      items: [
        {
          q: "How do rent and deposit payments work?",
          a: "RentChain uses Razorpay for secure digital payments. Rent, deposits, and maintenance payments are handled through safe payment links and recorded directly inside your smart contract.",
        },
        {
          q: "Are my payments safe?",
          a: "Yes. Razorpay is PCI DSS Level 1 compliant, meaning it meets the highest global security standards. All transactions are encrypted and verified.",
        },
        {
          q: "Do I get payment receipts?",
          a: "Yes. After every transaction, you receive a digital receipt. Landlords can also track payments from their dashboard.",
        },
      ],
    },

    {
      category: "Tenants",
      items: [
        {
          q: "How can I book a property visit?",
          a: "Each property has a dedicated appointment section where you can pick a date and time. The landlord receives your request instantly and can accept or decline it from their dashboard.",
        },
        {
          q: "How do I track my rent payments?",
          a: "Your dashboard shows monthly rent history, upcoming due dates, and receipts — all linked with your smart contract.",
        },
      ],
    },

    {
      category: "Landlords",
      items: [
        {
          q: "How do I list my property?",
          a: "Simply go to the Submit Property page, upload images, fill in details, and publish. Your property appears instantly in the marketplace.",
        },
        {
          q: "Can I manage tenant requests?",
          a: "Yes. The landlord dashboard includes a complete tenant request section where you can accept or reject viewing requests and handle payments.",
        },
        {
          q: "How do I receive rent?",
          a: "When the tenant pays rent via Razorpay, you get the payment instantly in your linked account.",
        },
      ],
    },
  ];

  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="section-card text-center space-y-4">
        <h1 className="hero-title text-4xl md:text-5xl font-bold">FAQs</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Everything you need to know about RentChain — from smart contracts to payments to property listing.
        </p>
      </section>

      {/* FAQ CATEGORIES */}
      {faqs.map((cat, idx) => (
        <section key={idx} className="section-card space-y-6">
          <h2 className="text-2xl font-bold">{cat.category}</h2>

          {cat.items.map((faq, index) => {
            const key = `${idx}-${index}`;
            const isOpen = open === key;

            return (
              <div
                key={key}
                className="preview-card cursor-pointer p-4"
                onClick={() => setOpen(isOpen ? null : key)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{faq.q}</h3>
                  <span className="text-xl">{isOpen ? "−" : "+"}</span>
                </div>

                {isOpen && (
                  <p className="text-gray-600 mt-2 leading-relaxed">{faq.a}</p>
                )}
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
