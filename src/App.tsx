import Layout from './components/Layout';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProjects from './components/FeaturedProjects';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import './App.css';

function App() {
  return (
    <Layout>
      <Hero />
      <Categories />
      <FeaturedProjects />
      <Pricing />
      <Testimonials />
      <CallToAction />
    </Layout>
  );
}

export default App;
