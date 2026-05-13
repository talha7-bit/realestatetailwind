
import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Cart: React.FC = () => {
  return (
    <>
      <Header />

      {/* CART OVERVIEW */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h1>🛒 Shopping Cart</h1>

          <p>
            Review all selected products before checkout. Manage product
            quantities, monitor pricing, check discounts, and proceed
            securely to payment from one organized shopping cart system.
          </p>
        </div>
      </section>

      {/* CART ITEMS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">📦 Cart Item 01</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Product:</strong> Gaming Laptop</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Category:</strong> Electronics</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Quantity:</strong> 1</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Price:</strong> $1200</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Status:</strong> Available</p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Remove Item</button>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">📦 Cart Item 02</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Product:</strong> Wireless Headphones</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Category:</strong> Accessories</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Quantity:</strong> 2</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Price:</strong> $180</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Status:</strong> In Stock</p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Remove Item</button>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">📦 Cart Item 03</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Product:</strong> Smart Watch</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Category:</strong> Wearables</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Quantity:</strong> 1</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Price:</strong> $250</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Status:</strong> Ready For Delivery</p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Remove Item</button>
        </div>

      </section>

      {/* CART SUMMARY */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">💰 Cart Summary</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">Total Products : 4</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Subtotal : $1630</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Discount : $80</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Delivery Charges : $20</p>

          <h1>Total : $1570</h1>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Proceed To Checkout</button>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">🎁 Available Offers</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Free delivery on orders above $1000</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ 10% discount on electronic accessories</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Cashback available on online payment</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Premium members receive bonus rewards</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Seasonal sale discounts applied automatically</p>
        </div>

      </section>

      {/* DELIVERY DETAILS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">🚚 Delivery Information</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Name:</strong> Talha Shabbir</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>City:</strong> Gujrat</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Delivery Type:</strong> Express Shipping</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Estimated Delivery:</strong> 2 - 3 Business Days</p>
          <p className="text-zinc-600 mb-3 leading-relaxed"><strong>Tracking:</strong> Available After Checkout</p>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">💳 Payment Methods</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Credit / Debit Card</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Bank Transfer</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Cash On Delivery</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Mobile Wallet Payment</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">✔ Secure Online Payment Gateway</p>
        </div>

      </section>

      {/* SAVED ITEMS */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">⭐ Saved For Later</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">Bluetooth Speaker — $90</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Gaming Mouse — $45</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Mechanical Keyboard — $110</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">USB-C Hub — $60</p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Move All To Cart</button>
        </div>

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">📊 Shopping Statistics</h2>

          <p className="text-zinc-600 mb-3 leading-relaxed">Total Cart Value : $1570</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Total Saved Items : 4</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Most Expensive Item : Gaming Laptop</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Discount Percentage : 10%</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Estimated Reward Points : 320</p>
        </div>

      </section>

      {/* CUSTOMER SUPPORT */}
      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">

        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">📞 Customer Support</h2>

          <p>
            Need help with your order, delivery, or payment?
            Contact our support team for assistance regarding
            cart management and checkout issues.
          </p>

          <p className="text-zinc-600 mb-3 leading-relaxed">Email : support@inventoryshop.com</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Phone : +92 300 1234567</p>
          <p className="text-zinc-600 mb-3 leading-relaxed">Support Availability : 24/7</p>

          <button className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Contact Support</button>
        </div>

      </section>

      <Footer />
    </>
  );
};

export default Cart;