import OrderForm from "../components/OrderForm";

export default function Booking() {
  return (
    <div className="container mx-auto px-6 py-8">
      <h2 className="text-2xl font-bold mb-4">Order Car</h2>
      <div className="max-w-lg bg-white p-6 rounded-2xl shadow">
        <OrderForm car={{ model: "Selected Car" }} onComplete={() => alert("Order placed")} />
      </div>
    </div>
  );
}
