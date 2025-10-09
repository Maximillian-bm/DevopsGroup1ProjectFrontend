export default function Features() {
  const features = ["Fast", "Responsive", "Maintainable"];

  return (
    <section id="features" className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-10">Features</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((item) => (
          <div key={item} className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">{item}</h3>
            <p className="text-gray-600">Everything you need, nothing you don’t.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
