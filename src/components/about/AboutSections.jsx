import React from "react";

export const StorySection = () => (
  <section className="py-24 bg-[#F5F2EA]" data-testid="about-story">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <div className="cw-overline">Our Story</div>
        <h2 className="font-serif text-6xl mt-2 text-[#1A3626] leading-none">From a roadside stall to a global cup.</h2>
        <p className="mt-6 text-[#57534E] leading-relaxed">Chai Wala began in 2018 as a tiny stall in Old Delhi, where founder Aarav Mehta brewed cutting chai for sleepy commuters. Today we ship hand-blended teas to thirty-two countries — but the recipe is unchanged: best leaves, real spices, no shortcuts.</p>
      </div>
      <div className="rounded-2xl overflow-hidden aspect-[4/3]">
        <img src="https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=1200&q=80" alt="story" className="w-full h-full object-cover"/>
      </div>
    </div>
  </section>
);

export const MissionSection = () => (
  <section className="py-24 bg-[#FCFAF5]" data-testid="about-mission">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="cw-overline">Our Mission</div>
      <h2 className="font-serif text-7xl mt-2 text-[#1A3626] leading-none">Brew. Belong. Be still.</h2>
      <p className="mt-6 text-[#57534E] max-w-2xl mx-auto">Tea is a moment of pause in a hurried world. We craft each blend so that a single cup invites you to slow down, breathe and belong.</p>
    </div>
  </section>
);

export const SourcingSection = () => (
  <section className="py-24 bg-[#8BA888]/15" data-testid="about-sourcing">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="rounded-2xl overflow-hidden aspect-[4/3] order-2 lg:order-1">
        <img src="https://images.unsplash.com/photo-1566109974939-9fa72c000c89?w=1200&q=80" alt="sourcing" className="w-full h-full object-cover"/>
      </div>
      <div className="order-1 lg:order-2">
        <div className="cw-overline">Sourcing</div>
        <h2 className="font-serif text-5xl mt-2 text-[#1A3626] leading-tight">Twelve estates. Two oceans. One promise.</h2>
        <ul className="mt-6 space-y-3 text-[#1C1917]">
          <li>· Direct partnerships with family-owned tea gardens</li>
          <li>· Fair-wage harvesting verified twice a year</li>
          <li>· Two-week farm-to-pouch freshness window</li>
          <li>· No artificial flavours, ever</li>
        </ul>
      </div>
    </div>
  </section>
);

export const TeamSection = () => (
  <section className="py-24 bg-[#F5F2EA]" data-testid="about-team">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="cw-overline">The Tea Council</div>
      <h2 className="font-serif text-6xl mt-2 text-[#1A3626]">Hands behind your cup.</h2>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { n: "Aarav Mehta", r: "Founder · Tea Master", img: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=600&q=80"},
          { n: "Priya Iyer", r: "Sourcing Lead", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80"},
          { n: "Rohan Kapoor", r: "Master Blender", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&q=80"},
          { n: "Meera Nair", r: "Head of Care", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80"},
        ].map((t, i) => (
          <div key={i}>
            <div className="aspect-square rounded-2xl overflow-hidden"><img src={t.img} className="w-full h-full object-cover" alt={t.n}/></div>
            <div className="mt-3 font-serif text-xl text-[#1A3626]">{t.n}</div>
            <div className="text-xs cw-overline">{t.r}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const SustainabilitySection = () => (
  <section className="py-24 bg-[#1A3626] text-white" data-testid="about-sustainability">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="cw-overline" style={{color:'#C25934'}}>Sustainability</div>
      <h2 className="font-serif text-7xl mt-2 leading-none">eco-respect, in every step.</h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { n: "100%", t: "Compostable pouches", d: "Plant-based laminate, not plastic." },
          { n: "0", t: "Carbon at delivery", d: "Offsets purchased on every order." },
          { n: "12", t: "Tree-plant per order", d: "Reforestation across Assam." },
        ].map((s, i) => (
          <div key={i} className="border-t border-white/15 pt-6">
            <div className="font-serif text-6xl">{s.n}</div>
            <div className="cw-overline mt-2">{s.t}</div>
            <p className="mt-3 text-white/70 text-sm">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
