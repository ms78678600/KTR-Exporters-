import CategoryCard from "./CategoryCard";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    title: "Formals",
    image:
      "https://images.pexels.com/photos/10620471/pexels-photo-10620471.jpeg?auto=compress&w=400",
    link: "/products?category=formals",
  },
  {
    title: "Casuals",
    image:
      "https://images.pexels.com/photos/33261748/pexels-photo-33261748.jpeg?auto=compress&w=400",
    link: "/products?category=casuals",
  },
  {
    title: "Funky",
    image:
      "https://images.pexels.com/photos/7147428/pexels-photo-7147428.jpeg?auto=compress&w=400",
    link: "/products?category=funky",
  },
];

const Categories = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      {/* Floating gradient circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-8 left-8 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-12 right-12 w-16 h-16 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-20 animate-float-delayed"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          <span className="text-gray-900">Select Your&nbsp;</span>
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Design
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-fit mx-auto">
          <div
            className="group  transition-all duration-500 transform hover:-translate-y-2"
            onClick={() => navigate("/products")}
          >
            <CategoryCard
              key="all-products"
              image="https://images.pexels.com/photos/9771802/pexels-photo-9771802.jpeg?auto=compress&w=400"
              title="All Products"
            />
          </div>

          {categories.map((cat, index) => (
            <div
              key={cat.title}
              className=" transform hover:-translate-y-2"
              onClick={() => navigate(cat.link)}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CategoryCard image={cat.image} title={cat.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Categories;
