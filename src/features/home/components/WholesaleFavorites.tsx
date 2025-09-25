import { useNavigate } from "react-router-dom";

const products = [
  {
    name: "Formal",
    image:
      "https://images.pexels.com/photos/24375099/pexels-photo-24375099.jpeg?auto=compress&w=400",
    link: "/products?category=formal",
  },
  {
    name: "Party wear",
    image:
      "https://images.pexels.com/photos/3419687/pexels-photo-3419687.jpeg?auto=compress&w=400",
    link: "/products?category=Partywear",
  },
  {
    name: "Casual fit ",
    image:
      "https://images.pexels.com/photos/1959036/pexels-photo-1959036.jpeg?auto=compress&w=400",
    link: "/products?category=casual",
  },
  {
    name: "Golden Set Saree",
    image:
      "https://images.pexels.com/photos/17040875/pexels-photo-17040875.jpeg?auto=compress&w=400",
    link: "/products?category=Setsarees",
  },
  {
    name: "Kerala Kasavu",
    image:
      "https://images.pexels.com/photos/27155552/pexels-photo-27155552.jpeg?auto=compress&w=400",
    link: "/products?category=kasav",
  },
  {
    name: "Dress code",
    image:
      "https://images.pexels.com/photos/7568787/pexels-photo-7568787.jpeg?auto=compress&w=400",
    link: "/products?category=dresscode",
  },
];

const WholesaleFavorites = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#06194A] text-white py-10 md:py-14 px-2 md:px-4 flex flex-col items-center min-h-screen">
      <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3 text-center">
        Fast-Moving Wholesale Favorites
      </h2>
      <p className="mb-6 md:mb-10 text-center text-base md:text-xl font-normal">
        Discover top-selling styles your customers are asking for!
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 mb-8 md:mb-12">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-2xl cursor-pointer w-48 h-48 md:w-64 md:h-64 mx-auto transform hover:scale-105 transition-all duration-500 shadow-lg"
            onClick={() => navigate(product.link)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === "Enter") navigate(product.link);
            }}
          >
            {/* Gradient overlay and image */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
            <img
              src={product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            {/* Top shimmer overlay / black fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

            {/* Product Name */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white bg-opacity-80 text-gray-900 text-center px-2 py-2 text-xs md:text-base font-semibold w-11/12 rounded">
                {product.name}
              </div>
            </div>

            {/* Floating shapes just for aesthetic */}
            <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div
              className="absolute bottom-4 left-4 w-4 h-4 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 animate-bounce"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>
        ))}
      </div>
      <button
        className="border-2 border-white text-white px-8 md:px-12 py-2 md:py-3 rounded text-base md:text-xl hover:bg-white hover:text-[#06194A] transition font-semibold mt-2 md:mt-4 w-fit"
        onClick={() => navigate("/bestsale")}
      >
        View Our Best Sales
      </button>
    </div>
  );
};

export default WholesaleFavorites;
