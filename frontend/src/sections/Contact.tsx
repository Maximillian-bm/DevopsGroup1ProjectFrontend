export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-600 mb-6">Get in touch — we’d love to hear from you.</p>
      <a
        href="mailto:example@email.com"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        Send Email
      </a>
    </section>
  );
}
