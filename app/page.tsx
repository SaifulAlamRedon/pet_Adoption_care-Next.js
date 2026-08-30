'use client';

import Link from "next/link";

import {

  Heart,

  Stethoscope,

  ShoppingBag,

  PawPrint,

  ShieldCheck,

  CalendarCheck,

  ArrowRight,

} from "lucide-react";
 
export default function HomePage() {

  const features = [

    {

      title: "Trusted Adoption",

      desc: "Safe and verified adoption process for pets and adopters.",

      icon: <ShieldCheck className="w-8 h-8 text-teal-500" />,

    },

    {

      title: "Vet Consultation",

      desc: "Book appointments and receive professional pet care support.",

      icon: <CalendarCheck className="w-8 h-8 text-indigo-500" />,

    },

    {

      title: "Pet Marketplace",

      desc: "Buy and sell pet products, food and accessories easily.",

      icon: <ShoppingBag className="w-8 h-8 text-amber-500" />,

    },

  ];
 
  const cards = [

    {

      title: "Pet Adopters",

      desc: "Find loving pets, apply for adoption and manage your journey.",

      icon: <Heart className="w-10 h-10 text-indigo-400" />,

      route: "/pets",

      btn: "Explore Pets",

      bg: "bg-white",

      border: "border border-gray-200",

    },

    {

      title: "Veterinarians",

      desc: "Manage consultations, appointments and patient care efficiently.",

      icon: <Stethoscope className="w-10 h-10 text-teal-500" />,

      route: "/vet-dashboard",

      btn: "Vet Dashboard",

      bg: "bg-gradient-to-br from-teal-50 to-teal-100/60",

      border: "border border-teal-200",

      highlight: true,

    },

    {

      title: "Pet Sellers",

      desc: "Sell food, accessories and pet essentials in one platform.",

      icon: <ShoppingBag className="w-10 h-10 text-amber-500" />,

      route: "/login",

      btn: "Seller Portal",

      bg: "bg-gradient-to-br from-amber-50 to-amber-100/60",

      border: "border border-amber-200",

    },

  ];
 
  return (
<div

      className="min-h-screen font-sans"

      style={{

        background: "linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)",

        fontFamily: "'Plus Jakarta Sans', 'Nunito', sans-serif",

      }}
>

      {/* NAV */}
<nav className="flex items-center justify-between px-10 py-4 bg-white/80 backdrop-blur border-b border-gray-100 sticky top-0 z-50">
<div className="flex items-center gap-2 text-indigo-700 font-bold text-xl">
<div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
<PawPrint className="w-5 h-5 text-white" />
</div>

          PetAdopt
</div>
 
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
<a href="/pets" className="hover:text-indigo-600 transition">Find Pets</a>
<a href="/vet-dashboard" className="hover:text-indigo-600 transition">Veterinarians</a>
<a href="#features" className="hover:text-indigo-600 transition">Care Resources</a>
</div>
 
        <div className="flex gap-3">
<a

            href="/login"

            className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-indigo-600 transition"
>

            Login
</a>
<a

            href="/register"

            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition shadow-sm"
>

            Register
</a>
</div>
</nav>
 
      {/* HERO */}
<section className="flex flex-col items-center text-center px-6 pt-20 pb-16">

        {/* Paw icon circle */}
<div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center mb-8 shadow-xl shadow-indigo-200">
<PawPrint className="w-10 h-10 text-white" />
</div>
 
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight max-w-3xl">

          Welcome to{" "}
<span className="text-indigo-700">PetAdopt</span>
</h1>
 
        <h2

          className="text-4xl md:text-5xl font-extrabold mt-2 max-w-3xl"

          style={{ color: "#e5448a" }}
>

          PetCare Ecosystem
</h2>
 
        <p className="mt-6 text-lg text-gray-500 max-w-xl leading-relaxed">

          One complete platform for pet adoption, veterinary consultation, and pet product management.
</p>
 
        <div className="flex gap-4 mt-8 flex-wrap justify-center">
<a

            href="/pets"

            className="px-7 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition shadow-md shadow-indigo-200"
>

            Browse Pets
</a>
<a

            href="/register"

            className="px-7 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 transition shadow-sm"
>

            Get Started
</a>
</div>
</section>
 
      {/* FEATURES ROW */}
<section id="features" className="px-6 pb-16">
<div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">

          {features.map((f, i) => (
<div

              key={i}

              className="bg-white/70 backdrop-blur rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col items-center text-center hover:shadow-md transition"
>
<div className="mb-3">{f.icon}</div>
<h3 className="font-bold text-gray-800 text-base">{f.title}</h3>
<p className="text-sm text-gray-500 mt-1">{f.desc}</p>
</div>

          ))}
</div>
</section>
 
      {/* CHOOSE YOUR PORTAL */}
<section className="px-6 pb-24">
<div className="max-w-5xl mx-auto">
<div className="text-center mb-10">
<h2 className="text-3xl font-extrabold text-gray-800">Choose Your Portal</h2>
<p className="text-gray-500 mt-2 text-sm">Access features tailored for your role.</p>
</div>
 
          <div className="grid md:grid-cols-3 gap-6">

            {cards.map((c, i) => (
<div

                key={i}

                className={`${c.bg} ${c.border} rounded-2xl p-7 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition hover:-translate-y-1 duration-200`}
>
<div className="mb-3">{c.icon}</div>
<h3 className="text-xl font-bold text-gray-800">{c.title}</h3>
<p className="text-sm text-gray-500 mt-2 mb-6">{c.desc}</p>
<a

                  href={c.route}

                  className="w-full py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition text-center block"
>

                  {c.btn}
</a>
</div>

            ))}
</div>
</div>
</section>
 
      {/* FOOTER */}
<footer className="border-t border-gray-100 bg-white/60 backdrop-blur px-10 py-8">
<div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
<div>
<div className="flex items-center gap-2 text-indigo-700 font-bold text-lg mb-1">
<PawPrint className="w-5 h-5" />

              PetAdopt
</div>
<p className="text-xs text-gray-400 max-w-xs">

              Connecting loving homes with pets in need. A university project for Advanced Web Technology.
</p>
</div>
<p className="text-xs text-gray-400 text-right">

            © 2026 Pet Adoption Care
<br />
<span className="text-gray-300">Group Project – Advanced Programming in Web Technology</span>
</p>
</div>
</footer>
</div>

  );

}
 
