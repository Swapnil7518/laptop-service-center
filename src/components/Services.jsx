export default function Services() {
  return (
    <div id="services" className="container py-5">
      <h2 className="text-center mb-4">Our Services</h2>

      <div className="row g-4">
        <div className="col-md-3">
          <div className="card text-center p-3">
            💻 <h5>Laptop Repair</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center p-3">
            🖥 <h5>Screen Replacement</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center p-3">
            🔋 <h5>Battery Replacement</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center p-3">
            💾 <h5>Software Installation</h5>
          </div>
        </div>
      </div>
    </div>
  );
}
