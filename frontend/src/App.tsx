import Layout from "./layout/Layout";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <Layout>
      <Hero />
      <Features />
      <Contact />
    </Layout>
  );
}
