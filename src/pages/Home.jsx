import { Link } from 'react-router-dom'
import { blogPosts } from '../data/blog'

const CANOPY_URL = "https://app.usecanopy.com/c/tomlinson-and-co"
const WUFOO_HASH = "m1oswkl10mo45k2"
const WUFOO_URL = `https://hoinsurance.wufoo.com/forms/${WUFOO_HASH}/`
const PHONE = "800-616-1418"

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context":"https://schema.org",
        "@type":"WebSite",
        "name":"Great Boat Insurance",
        "url":"https://greatboatinsurance.com",
        "description":"Florida boat and watercraft insurance. Get a free quote from Tomlinson & Co.",
        "telephone": PHONE
      })}} />

      {/* Nav */}
      <nav className="bg-[#0077b6] text-white py-4 px-6 flex items-center justify-between shadow-lg">
        <div className="text-xl font-extrabold tracking-wide">⚓ GreatBoatInsurance.com</div>
        <a href={`tel:${PHONE.replace(/-/g,'')}`} className="bg-white text-[#0077b6] font-bold py-2 px-5 rounded-lg text-sm hover:bg-blue-50 transition">
          📞 {PHONE}
        </a>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0077b6] to-[#023e8a] text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-5 leading-tight">
          Great Boat Insurance<br />
          <span className="text-[#90e0ef]">Florida's Best Watercraft Coverage</span>
        </h1>
        <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
          Protect your boat, your passengers, and your peace of mind. Get a free quote in minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={CANOPY_URL} target="_blank" rel="noopener noreferrer"
            className="bg-white text-[#0077b6] font-bold py-4 px-10 rounded-xl text-xl hover:bg-blue-50 transition shadow-lg">
            ⚡ Instant Quote →
          </a>
          <a href={WUFOO_URL} target="_blank" rel="noopener noreferrer"
            className="bg-[#90e0ef] text-[#0077b6] font-bold py-4 px-10 rounded-xl text-xl hover:bg-white transition shadow-lg">
            📋 Detailed Quote Form
          </a>
          <a href={`tel:${PHONE.replace(/-/g,'')}`}
            className="border-2 border-white text-white font-bold py-4 px-10 rounded-xl text-xl hover:bg-white hover:text-[#0077b6] transition">
            Call {PHONE}
          </a>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12 text-[#0077b6]">What We Cover</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "⚖️", title: "Boat Liability", desc: "Protection if you're responsible for injury or property damage on the water." },
              { icon: "🚢", title: "Hull Damage", desc: "Covers physical damage to your boat from accidents, storms, and more." },
              { icon: "🛡️", title: "Uninsured Boater", desc: "Coverage when you're hit by a boater without proper insurance." },
              { icon: "🔧", title: "Towing & Assistance", desc: "Emergency towing when your boat breaks down on the water." },
              { icon: "🎒", title: "Personal Effects", desc: "Protection for your fishing gear, electronics, and personal belongings." },
              { icon: "🌊", title: "Comprehensive", desc: "Covers theft, vandalism, and non-collision incidents to your vessel." },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-md border border-blue-100">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-[#0077b6]">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Tomlinson */}
      <section className="py-16 px-6 bg-[#0077b6] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-10">Why Tomlinson &amp; Co?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🏢", title: "Since 1966", desc: "Over 55 years protecting Florida boaters and their families." },
              { icon: "📋", title: "150+ Carriers", desc: "We shop the market so you get the best boat insurance rate." },
              { icon: "🗺️", title: "9 States", desc: "Licensed across Florida and 8 other states for all your needs." },
            ].map(item => (
              <div key={item.title} className="bg-white/10 rounded-xl p-6">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-blue-200 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a href={CANOPY_URL} target="_blank" rel="noopener noreferrer"
              className="bg-white text-[#0077b6] font-bold py-4 px-10 rounded-xl text-xl hover:bg-blue-50 transition shadow-lg inline-block">
              Start Your Free Quote →
            </a>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-10 text-[#0077b6]">Boat Insurance Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map(post => (
              <Link key={post.slug} to={`/blog/${post.slug}`}
                className="block border border-blue-100 rounded-xl p-5 hover:border-[#0077b6] hover:shadow-md transition">
                <h3 className="font-bold text-base mb-2 leading-snug text-gray-800">{post.title}</h3>
                <span className="text-[#0077b6] text-sm">Read more →</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/blog" className="text-[#0077b6] hover:text-[#023e8a] font-semibold transition">View All Articles →</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#023e8a] text-white py-8 px-6 text-center text-sm">
        <p className="mb-2">
          <a href="https://tomlinsonandco.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-200 mr-4">TomlinsonAndCo.com</a>
          <a href="https://hoinsurance.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-200">HOInsurance.com</a>
        </p>
        <p>© {new Date().getFullYear()} Tomlinson &amp; Co Insurance | {PHONE}</p>
        <p className="mt-1 text-xs text-blue-300">Florida Licensed Insurance Agency</p>
      </footer>
    </div>
  )
}
