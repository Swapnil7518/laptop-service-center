export default function BookService() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const issue = e.target.issue.value;

    const message = `New Service Request%0AName: ${name}%0AIssue: ${issue}`;
    const phone = "918796777518";

    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  return (
    <div id="book" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">Book a Service</h2>

        <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
          <input className="form-control mb-3" name="name" placeholder="Your Name" required />
          <input className="form-control mb-3" name="issue" placeholder="Laptop Issue" required />

          <button className="btn btn-success w-100">
            Send on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
