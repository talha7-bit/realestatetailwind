import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <>
      <Header />

      {/* INTRO */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">We’re Here to Help You</h2>

          <p>
            Whether you are looking to buy, sell, rent, or invest in property,
            our expert team is ready to assist you. We provide 24/7 support to
            ensure smooth communication between buyers, sellers, and agents.
          </p>

          <p>
            Feel free to reach out through any of the contact methods below or
            fill out the inquiry form for a quick response.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Contact Information</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">📧 Email: info@dreamhomes.com</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">📞 Phone: +92 300 1234567</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">📞 WhatsApp: +92 300 1234567</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">📍 Office: DHA Phase 5, Lahore, Pakistan</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">🕒 Working Hours: Mon - Sat (9:00 AM - 6:00 PM)</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Customer Support</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">📧 support@dreamhomes.com</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">📞 +92 321 9876543</p>

          <p>
            Our support team helps with login issues, property listing problems,
            payment queries, and account management.
          </p>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />
            <br /><br />

            <input type="email" placeholder="Enter your email" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />
            <br /><br />

            <input type="text" placeholder="Enter your phone number" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />
            <br /><br />

            <input type="text" placeholder="Enter subject" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />
            <br /><br />

            <textarea rows={5} placeholder="Write your message here" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition min-h-[120px]"></textarea>
            <br /><br />

            <button type="submit" className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Send Message</button>
          </form>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Sales Department</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Helps you buy and sell properties quickly and safely.</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Email: sales@dreamhomes.com</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Rentals Department</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Find houses, apartments, and commercial properties for rent.</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Email: rentals@dreamhomes.com</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Investor Relations</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Guidance for real estate investment opportunities.</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Email: investors@dreamhomes.com</p>
        </div>
      </section>

      {/* OFFICE LOCATIONS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Main Office - Lahore</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">DHA Phase 5, Lahore, Pakistan</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Phone: +92 300 1234567</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Branch Office - Islamabad</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Blue Area, Islamabad</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Phone: +92 311 1122334</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Branch Office - Karachi</h3>
          <p className="text-zinc-600 mb-3 leading-relaxed">Clifton, Karachi</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Phone: +92 333 4455667</p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">Frequently Asked Questions</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Q: How do I list my property?</b></p>
          <p className="text-zinc-600 mb-3 leading-relaxed">A: Go to dashboard and click “Add Property”.</p>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Q: Is listing free?</b></p>
          <p className="text-zinc-600 mb-3 leading-relaxed">A: Basic listings are free, premium listings are paid.</p>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Q: How do I contact agents?</b></p>
          <p className="text-zinc-600 mb-3 leading-relaxed">A: Use the contact form or call our sales department.</p>

          <p className="text-zinc-600 mb-3 leading-relaxed"><b>Q: Is my data safe?</b></p>
          <p className="text-zinc-600 mb-3 leading-relaxed">A: Yes, we use secure authentication and encryption.</p>
        </div>
      </section>

      {/* SOCIAL LINKS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h3 className="text-xl font-bold text-zinc-900 mb-2">Follow Us</h3>

          <p className="text-zinc-600 mb-3 leading-relaxed">📘 Facebook: Dream Homes Pakistan</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">📸 Instagram: @dreamhomes</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">🐦 Twitter: @dreamhomespk</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">💼 LinkedIn: Dream Homes Official</p>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;