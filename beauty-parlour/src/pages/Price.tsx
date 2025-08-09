
import premiumImg from "../assets/spa.jpg";
import goldImg from "../assets/bride.jpg";
import silverImg from "../assets/nails.jpg";
import diamondImg from "../assets/hair.jpg";

type Package = {
  id: string;
  name: string;
  price: string;
  duration?: string;
  image: string;
  features?: string;
  badge?: string;
};

const packages: Package[] = [
  {
    id: "premium",
    name: "Premium",
    price: "₹2,499",
    duration: "2 hrs",
    image: premiumImg,
    features: "Complete bridal hair + makeup, hair treatment, nail art",
    badge: "Best Value",
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹1,499",
    duration: "1.5 hrs",
    image: goldImg,
    features: "Hair styling, makeup touchup, manicure",
  },
  {
    id: "silver",
    name: "Silver",
    price: "₹899",
    duration: "1 hr",
    image: silverImg,
    features: "Hair cut + basic styling, pedicure",
  },
  {
    id: "diamond",
    name: "Diamond",
    price: "₹3,499",
    duration: "3 hrs",
    image: diamondImg,
    features: "Luxury spa, advanced hair treatment, premium nails",
    badge: "Luxury",
  },
];

export default function PriceTable() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 card card-group  g-flex">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center card-title">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900" >Our Packages & Prices</h1>
          <p className="mt-2 text-gray-600">Choose a package that suits you — simple, clear pricing cards.</p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 flex">
          {packages.map((p) => (
            <article
              key={p.id}
              className="flex flex-col items-center text-center rounded-2xl bg-white p-6 shadow-md transition-transform hover:-translate-y-1"
            >
              {p.badge && (
                <div className="absolute bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium -mt-10">
                  {p.badge}
                </div>
              )}

              <img
                src={p.image}
                alt={`${p.name} package`}
                className="w-28 h-28 object-cover rounded-full border-4 border-gray-100 shadow-sm mb-4 card-img-top"
              />

              <h2 className="text-xl font-semibold text-gray-800">{p.name}</h2>
              <p className="mt-1 text-2xl font-bold text-gray-900">{p.price}</p>
              {p.duration && <p className="text-sm text-gray-500 mt-1">{p.duration}</p>}
              {p.features && (
                <p className="mt-3 text-gray-600 text-sm leading-snug">{p.features}</p>
              )}

              <button
                className="mt-6 px-6 py-2 pb-2 rounded-full bg-pink-600 text-black font-medium shadow-sm hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-colors-green"
                onClick={() => alert(`Selected ${p.name} - ${p.price}`)}
              >
                Buy Now
              </button>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}