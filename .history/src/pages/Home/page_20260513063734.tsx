import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Home = () => {
  const showMessage = () => {
    alert("Feature coming soon!");
  };

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Find Your Dream Property Instantly</h2>

          <p>
            Browse thousands of verified listings including luxury villas,
            apartments, commercial spaces, and investment opportunities across
            Pakistan.
          </p>

          <input type="text" placeholder="Search properties (city, type, budget)" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />

          <button onClick={showMessage} className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Search</button>

          <br />
          <br />

          <button onClick={showMessage} className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Explore Listings</button>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">🏠 Houses</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Find beautiful family homes in prime locations.</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">🏢 Apartments</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Modern apartments with all facilities included.</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">🏬 Commercial</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Offices, shops, and business spaces for rent/sale.</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">🌿 Plots</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Invest in residential and commercial land.</p>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <img src="/images/home1.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Luxury Smart Villa</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">AI-enabled smart villa with modern design and security systems.</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Location:</b> Lahore DHA</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Price:</b> $450,000</p>
          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">View Details</button>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <img src="/images/home2.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Modern Family House</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Spacious house with garden, parking, and modern interior.</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Location:</b> Islamabad</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Price:</b> $180,000</p>
          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">View Details</button>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <img src="/images/p3.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Luxury Mansion</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">High-end mansion with pool, cinema, and luxury interiors.</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Location:</b> Karachi Clifton</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Price:</b> $1.2M</p>
          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">View Details</button>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">10,000+</h2>
          <p className="text-zinc-600 mb-3 leading-relaxed">Verified Properties</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">5,000+</h2>
          <p className="text-zinc-600 mb-3 leading-relaxed">Happy Clients</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">200+</h2>
          <p className="text-zinc-600 mb-3 leading-relaxed">Professional Agents</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">50+</h2>
          <p className="text-zinc-600 mb-3 leading-relaxed">Cities Covered</p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Why Choose Dream Homes?</h3>

          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Verified and secure property listings</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Easy buying & selling process</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Trusted real estate agents</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Transparent pricing system</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ 24/7 customer support</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Our Commitment</h3>
          <p>
            We aim to revolutionize real estate with a secure, transparent,
            and digital platform for buyers and sellers.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Buy Property</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Find your perfect home with verified listings.</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Sell Property</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">List your property and reach thousands of buyers.</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Rent Property</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Affordable rental options in top locations.</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Investment</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Get expert guidance for real estate investment.</p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">⭐ Client Feedback</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">"Found my apartment in just 3 days!"</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">- Ali Raza</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">⭐ Client Feedback</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">"Very professional and trusted platform."</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">- Sarah Khan</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">⭐ Client Feedback</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">"Best real estate platform in Pakistan."</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">- Ahmed Ali</p>
        </div>
      </section>

      {/* CTA */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Start Your Property Journey Today</h2>
          <p className="text-zinc-600 mb-3 leading-relaxed">Join thousands of users already using Dream Homes.</p>
          <button onClick={showMessage} className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Get Started</button>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Contact Us</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Email: info@dreamhomes.com</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Phone: +92 300 1234567</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Location: Lahore, Pakistan</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;