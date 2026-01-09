import hpLaptop from "../assets/hp-laptop.jpg";
import dellLaptop from "../assets/dell-laptop.jpg";
import printer from "../assets/hp-printer.jpg";
import mouse from "../assets/mouse.jpg"
import keyboard from "../assets/keyboard.jpg";
import monitor from "../assets/monitor.jpg";





const products = [
  { id: 1, name: "HP Laptop", price: "₹45,000", img: hpLaptop },
  { id: 2, name: "Dell Laptop", price: "₹52,000", img: dellLaptop },
  { id: 3, name: "HP Printer", price: "₹12,000", img: printer },
  { id: 4, name: "Wireless Mouse", price: "₹800", img: mouse },
  { id: 5, name: "Keyboard", price: "₹1,200", img: keyboard },
  { id: 6, name: "Computer Monitor", price: "₹9,500", img: monitor }
];

export default function Products() {

  const buyOnWhatsApp = (product) => {
    const phone = "918796777518";
    const message = `Hello, I want to buy:%0AProduct: ${product.name}%0APrice: ${product.price}`;
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <div id="products" className="container py-5">
      <h2 className="text-center mb-4">Laptop & Computer Store</h2>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-6 col-sm-4 col-md-3" key={product.id}>
            <div className="card h-100 product-card text-center">
              
              <img
                src={product.img}
                className="card-img-top product-img"
                alt={product.name}
              />

              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="text-muted">{product.price}</p>

                <button
                  className="btn btn-success"
                  onClick={() => buyOnWhatsApp(product)}
                >
                  Buy on WhatsApp
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
