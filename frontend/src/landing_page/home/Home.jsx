import Awards from "./Award";
import Education from "./Education";
import Hero from "./Hero";
import Pricing from "./Pricing";
import Stats from "./Stats";
import OpenAccount from "../OpenAccount";
const Home = () => (
  <div className="landing-shell">
    <Hero />
    <Stats />
    <Awards />
    <Pricing />
    <Education />
    <OpenAccount />
  </div>
);
export default Home;
