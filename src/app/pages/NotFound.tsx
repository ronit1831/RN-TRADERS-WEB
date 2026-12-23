import { Link } from "react-router";
import { Footer } from "../components/Footer";

export function NotFound() {
  return (
    <div className="bg-white">
      <section className="min-h-[70vh] flex items-center justify-center px-4 py-32 text-center">
        <div>
          <p className="text-sm tracking-[0.3em] text-amber-700 mb-4">404</p>
          <h1 className="text-5xl lg:text-6xl text-[#0f0f0f] mb-6">Page not found</h1>
          <p className="text-lg text-gray-600 mb-10">That page does not exist. Head back home or talk to us directly.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="px-8 py-4 bg-[#FFC107] text-[#0f0f0f]">Go to Homepage</Link>
            <Link to="/contact" className="px-8 py-4 border-2 border-[#0f0f0f] text-[#0f0f0f]">Contact RN Traders</Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
