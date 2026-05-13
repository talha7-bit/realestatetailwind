import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Properties = () => {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Explore Premium Properties</h2>

          <p>
            Browse luxury homes, apartments,
            villas, commercial buildings,
            and investment opportunities
            across Pakistan.
          </p>

          <input type="text" placeholder="Search by city or property type" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Search Property</button>

        </div>

      </section>

      {/* PROPERTY LISTINGS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/p1.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Modern Apartment</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Location:</b> Islamabad</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Price:</b> $120,000</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Bedrooms:</b> 3</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Bathrooms:</b> 2</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Area:</b> 1800 sq ft</p>

          <p>
            Beautiful modern apartment with
            luxury interior design, balcony view,
            parking space, and security system.
          </p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">View Details</button>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/p2.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Luxury Family House</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Location:</b> Lahore DHA</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Price:</b> $250,000</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Bedrooms:</b> 5</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Bathrooms:</b> 4</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Garage:</b> 2 Cars</p>

          <p>
            Spacious luxury family house with
            modern architecture, private garden,
            smart security system, and imported
            kitchen design.
          </p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">View Details</button>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/p3.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Commercial Plaza</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Location:</b> Karachi</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Price:</b> $500,000</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Floors:</b> 5</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Parking:</b> Basement Parking</p>

          <p>
            Premium commercial building suitable
            for offices, shopping centers, and
            investment opportunities with high ROI.
          </p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">View Details</button>

        </div>

      </section>

      {/* PROPERTY DETAILS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/p4.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Luxury Smart Mansion</h2>

          <p>
            Premium smart mansion with modern
            architecture and advanced AI-powered
            home automation system.
          </p>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Bedrooms:</b> 6 Master Bedrooms</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Bathrooms:</b> 7 Luxury Bathrooms</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Swimming Pool:</b> Infinity Pool</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Parking:</b> 4 Car Garage</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Security:</b> Smart Surveillance</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Area:</b> 6000 sq ft</p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Book Visit</button>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Property Features</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Smart Home Automation</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Imported Interior Design</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Landscape Garden</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ High-Speed Internet</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ 24/7 Security System</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Luxury Furniture</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Solar Power Backup</p>

        </div>

      </section>

      {/* GALLERY */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/p6.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Luxury Living Room</h2>

          <p>
            Elegant living room with premium
            furniture and imported lighting.
          </p>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/home1.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Modern Kitchen</h2>

          <p>
            Fully equipped kitchen with smart
            appliances and imported cabinets.
          </p>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <img src="/images/home2.jfif" className="w-full h-[220px] object-cover rounded-xl mb-4" />

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Master Bedroom</h2>

          <p>
            Spacious master bedroom with
            balcony and luxury finishing.
          </p>

        </div>

      </section>

      {/* INVESTMENT */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Why Invest With Us?</h2>

          <p>
            Dream Homes provides trusted and
            verified property investment
            opportunities with complete
            legal documentation support.
          </p>

          <p>
            Our professional consultants help
            clients maximize investment returns
            and choose the best locations.
          </p>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Nearby Facilities</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Schools & Universities</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Hospitals</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Shopping Malls</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Fitness Clubs</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Public Transport</p>

        </div>

      </section>

      {/* CLIENT REVIEWS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Ahmed Raza</h2>

          <p>
            "Professional platform with amazing
            property options and excellent support."
          </p>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Sarah Khan</h2>

          <p>
            "Smooth buying process and
            trustworthy property listings."
          </p>

        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">

          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Ali Hassan</h2>

          <p>
            "Best real estate investment
            experience in Pakistan."
          </p>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Properties;