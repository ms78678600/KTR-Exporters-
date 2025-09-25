import { useDispatch, useSelector } from "react-redux";
import { Input } from "../ui/input";
import { IoMdSearch } from "react-icons/io";
import type { RootState } from "../../store/type";
import { setSearch } from "../../slices/searchSlice";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const SearchBar = () => {
  const dispatch = useDispatch();
  const { search } = useSelector((state: RootState) => state.search);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pathname.startsWith("/products")) {
      const params = new URLSearchParams(searchParams);
      params.set("search", search);
      navigate(`${pathname}?${params.toString()}`);
    } else {
      navigate(`/products?search=${search}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative mx-auto w-full md:max-w-[500px] lg:max-w-[600px]"
    >
      <Input
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        className="!bg-white rounded-full text-black pl-[35px] h-[35px]"
        placeholder="Search wholesale products..."
      />
      <button
        type="submit"
        className="absolute -translate-y-1/2 translate-x-2 top-1/2"
      >
        <IoMdSearch size={25} className="text-gray-500" />
      </button>
    </form>
  );
};

export default SearchBar;
