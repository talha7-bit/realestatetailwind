import Header from "../../components/Header/page";
import Footer from "../../components/Footer/page";

const Login = () => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Login submitted!");
  };

  return (
    <>
      <Header />

      <section className="w-[90%] mx-auto my-12 flex flex-wrap gap-8 justify-center">
        <div className="bg-white p-6 w-[320px] rounded-2xl shadow-xl border border-zinc-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
          <h2 className="text-2xl font-bold text-zinc-900 mb-3">User Login</h2>

          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Enter Email" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />
            <br /><br />

            <input type="password" placeholder="Enter Password" className="w-full p-3 my-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition" />
            <br /><br />

            <button type="submit" className="w-full mt-auto bg-zinc-950 text-yellow-500 font-bold tracking-wide uppercase text-sm py-3 px-5 rounded-lg cursor-pointer transition-all duration-300 hover:bg-yellow-500 hover:text-zinc-950 shadow-md hover:shadow-lg border-none">Login</button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Login;