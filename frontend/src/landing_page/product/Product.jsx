import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";


let contain = [
  {
    imgUrl: "/media/kite.png",
    productName: "Kite",
    productDescription:
      "Our ultra-fast and intuitive trading platform lets you trade stocks, currencies, commodities, and more with powerful tools and a simple interface.",
    tryDemo: "#",
    learnMore: "#",
    googlePlay: "#",
    appleStore: "#",
  },

  {
    imgUrl: "/media/coin.png",
    productName: "Coin",
    productDescription:
      "Invest in direct mutual funds with zero commission and build your long-term portfolio with a simple and transparent investing platform.",
    tryDemo: "#",
    learnMore: "#",
    googlePlay: "#",
    appleStore: "#",
  },

  {
    imgUrl: "/media/varsity.png",
    productName: "Varsity",
    productDescription:
      "An extensive collection of easy-to-understand lessons covering trading, investing, markets, and personal finance.",
    tryDemo: "#",
    learnMore: "#",
    googlePlay: "#",
    appleStore: "#",
  },

  {
    imgUrl: "/media/console.png",
    productName: "Console",
    productDescription:
      "A powerful platform to track your investments, analyze your portfolio, and manage your trading and investment activities.",
    learnMore: "#",
  },

  {
    imgUrl: "/media/kiteconnect.png",
    productName: "Kite Connect API",
    productDescription:
      "Build powerful trading applications and integrations using APIs that provide access to market data and trading capabilities.",
    learnMore: "#",
  },
];

function Product() {
  return (
    <div>
      <Hero />

      {contain.map((product, index) =>
        index % 2 === 0 ? (
          <LeftSection
            key={index}
            imgUrl={product.imgUrl}
            productName={product.productName}
            productDescription={product.productDescription}
            tryDemo={product.tryDemo}
            learnMore={product.learnMore}
            googlePlay={product.googlePlay}
            appleStore={product.appleStore}
          />
        ) : (
          <RightSection
            key={index}
            imgUrl={product.imgUrl}
            productName={product.productName}
            productDescription={product.productDescription}
            learnMore={product.learnMore}
          />
        ),
      )}


    </div>
  );
}

export default Product;
