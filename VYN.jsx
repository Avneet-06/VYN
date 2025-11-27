import React from "react";

// Portfolio: Avneet Kaur Chadha
// Single-file React component (TailwindCSS + shadcn/ui style-ready)
// Default export a React component. Replace placeholders (links, images, case study content) with real assets.

export default function AvneetPortfolio() {
  return (
    <div className="min-h-screen bg-neutral-50 text-slate-900 antialiased">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-800 to-slate-600 flex items-center justify-center text-white font-semibold">AK</div>
          <div>
            <h1 className="text-lg font-semibold">Avneet Kaur Chadha</h1>
            <p className="text-sm text-slate-500">Digital Media Buyer • Performance Marketing Strategist</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#about" className="hover:underline">About</a>
          <a href="#work" className="hover:underline">Work</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#testimonials" className="hover:underline">Testimonials</a>
          <a href="#contact" className="px-3 py-2 rounded-md bg-slate-900 text-white text-sm">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">Performance Marketing • Analytics • GenAI</div>
            <h2 className="mt-6 text-3xl md:text-4xl font-bold leading-tight">Digital Media Buyer<span className="text-slate-500"> —</span> Driving measurable ROAS through analytics & GenAI</h2>
            <p className="mt-4 text-slate-600">I lead end-to-end campaign strategy, analytics, and marketing operations for enterprise and SMB clients. I blend rigorous experimentation with practical governance to deliver scalable growth across Google, Meta and CRM platforms.</p>

            <div className="mt-6 flex gap-3">
              <a href="/files/Avneet_Resume_Modern_Consulting.pdf" className="inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-md text-sm">Download Résumé</a>
              <a href="#contact" className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-md text-sm">Work with me</a>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-2 text-sm text-slate-600">
              <li><strong>Core:</strong> Campaign Design & Delivery</li>
              <li><strong>Platforms:</strong> Google · Local Ads · Facebook · LinkedIn · Instagram · GA4 · GTM · Salesforce</li>
              <li><strong>Ops:</strong> Workflow Governance · Vendor Management</li>
              <li><strong>Strategy:</strong> ROI Storytelling · KPI Frameworks</li>
            </ul>
          </div>

          <div className="order-first md:order-last flex items-center justify-center">
            <div className="w-full max-w-sm rounded-2xl shadow-lg p-6 bg-white">
              <img src="/files/vyn-logo.png" alt="VYN Logo" className="w-full h-48 object-contain rounded-lg" />
              <div className="mt-4 text-sm text-slate-600">Scaling brands through intelligent media buying, clean analytics, and creator-driven storytelling. Always a VYN-win!</div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-8">
          <h3 className="text-xl font-semibold">About</h3>
          <p className="mt-3 text-slate-600">I’m an analytics-first performance marketer with 6+ years building and scaling campaigns across search, display, video and social channels. I serve as the point of contact for Google operations at scale and drive improvements in measurement integrity, audience strategy and campaign governance. My approach combines technical rigor (GA4, GTM, CRM) with a consultative lens — building recommendations that are actionable, measurable and tied to business outcomes.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-medium">Selected impact</h4>
              <ul className="mt-3 text-slate-600 text-sm space-y-2">
                <li><strong>2× ROI in 60 days</strong> — redesigned bidding & audience strategy.</li>
                <li><strong>25%+ conversion lift</strong> — segmentation & predictive bidding.</li>
                <li><strong>50% faster deployments</strong> — account restructuring and process design.</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-medium">How I work</h4>
              <ol className="mt-3 text-slate-600 text-sm space-y-2 list-decimal list-inside">
                <li>Define KPI frameworks and guardrails</li>
                <li>Build clean tracking & measurement (GA4 / GTM / CRM)</li>
                <li>Design experiments and iterate on creative</li>
                <li>Translate results into ROI narratives for leadership</li>
              </ol>
            </div>
          </div>
        </section>

        {/* SERVICES / OFFERINGS */}
        <section id="services" className="py-8">
          <h3 className="text-xl font-semibold">Services</h3>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h5 className="font-medium">Campaign Design & Delivery</h5>
              <p className="mt-2 text-sm text-slate-600">End-to-end lifecycle marketing, targeting strategies, audience lists, UX-informed messaging and landing experience.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h5 className="font-medium">Integrated Campaign Management</h5>
              <p className="mt-2 text-sm text-slate-600">Creative production (video, OOH, print, social), CRM activation and automation-driven nurture flows.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h5 className="font-medium">Marketing Ops & Governance</h5>
              <p className="mt-2 text-sm text-slate-600">Vendor coordination, budget planning, KPI frameworks and workflow governance for repeatable delivery.</p>
            </div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section id="work" className="py-8">
          <h3 className="text-xl font-semibold">Selected Work</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <article className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold">Simplia — ROI Acceleration</h4>
              <p className="mt-2 text-sm text-slate-600">Objective: Improve ROAS for SaaS SMB portfolio. Approach: Rebuilt bidding logic, layered audiences, and implemented structured experimentation. Result: <strong>2× ROI in 60 days</strong> and improved signal fidelity in GA4.</p>
              <div className="mt-3 text-xs text-slate-500">Role: Lead strategist & POC for Google operations</div>
            </article>

            <article className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold">Global Enterprise — Efficiency & Scale</h4>
              <p className="mt-2 text-sm text-slate-600">Objective: Stabilize performance across high-volume accounts. Approach: Large-scale account restructures and analytics framework. Result: <strong>25%+ conversion lift</strong> and <strong>50% faster deployments</strong>.</p>
              <div className="mt-3 text-xs text-slate-500">Role: Operations lead & analytics SME</div>
            </article>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-8">
          <h3 className="text-xl font-semibold">Testimonials</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm text-sm text-slate-600">“Avneet transformed our campaign stack and helped us double ROI within weeks. A pragmatic and analytical partner.” — Client</div>
            <div className="bg-white p-4 rounded-lg shadow-sm text-sm text-slate-600">“Reliable POC for all Google operations; excellent cross-team coordination and clear insights.” — Stakeholder</div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-8">
          <h3 className="text-xl font-semibold">Contact</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-medium">Let’s work together</h4>
              <p className="mt-2 text-sm text-slate-600">I consult on performance marketing, analytics, and ops governance. Email me at <a href="mailto:avneetkaur06896@gmail.com" className="text-slate-900 underline">avneetkaur06896@gmail.com</a> or use the form.</p>

              <div className="mt-4 text-sm text-slate-600">
                <div><strong>Location:</strong> Mississauga, ON</div>
                <div><strong>Availability:</strong> Consulting & Contract roles</div>
              </div>
            </div>
            <div>
              <form className="bg-white p-4 rounded-lg shadow-sm">
                <label htmlFor="name" className="block text-sm text-slate-600">Name</label>
                <input type="text" id="name" className="mt-1 w-full border border-slate-200 rounded-md px-3 py-2 text-sm" placeholder="Your name" />
                <label htmlFor="email" className="block mt-3 text-sm text-slate-600">Email</label>
                <input type="email" id="email" className="mt-1 w-full border border-slate-200 rounded-md px-3 py-2 text-sm" placeholder="you@company.com" />
                <label htmlFor="message" className="block mt-3 text-sm text-slate-600">Message</label>
                <textarea id="message" className="mt-1 w-full border border-slate-200 rounded-md px-3 py-2 text-sm" rows={4} placeholder="Tell me about your project" />
                <button type="submit" className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-md">Send</button>
              </form>
            </div>
          </div>
        </section>

        <footer className="py-10 text-center text-xs text-slate-500">© {new Date().getFullYear()} Avneet K. Chadha — Digital Media & Performance Strategy</footer>
      </main>
    </div>
  );
}