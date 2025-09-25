import {
  Banner,
  Categories,
  TrustedClients,
  WholesaleFavorites,
  WhyChooseUs,
} from "../features/home";
import { useTrustedUser } from "../features/home/hooks/useTrustedUser";
import HeaderLayout from "../components/layouts/HeaderLayout";

const Home = () => {
  const { isTrusted, loading: isTrustedLoading } = useTrustedUser();

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100">
        <Banner />
        <Categories />
        <WholesaleFavorites />
        <WhyChooseUs />
        {!isTrustedLoading && isTrusted && <TrustedClients />}
      </div>
    </HeaderLayout>
  );
};

export default Home;
