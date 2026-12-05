import "./Home.css";
import HomeSections from "../../components/home/HomeSections";
import NavBar from "../../components/common/NavBar";
import ProductCard from "../../components/products/ProductCard";
import notebookImage from "../../assets/HP_NBK-15 4.png";

function Home() {
  return (
    <div className="home">
      <NavBar />

      <div className="home-container">
        {/**<ProductCard
          producto={{
            marca: "HP",
            nombre:
              'Notebook HP 15-fd2350la Intel Core Ultra 5 8 GB RAM 512 GB SSD, 15.6" FHD',
            precio: 459990,
            imagen: notebookImage,
          }}
        /> */}
        <HomeSections />
      </div>
    </div>
  );
}
export default Home;
