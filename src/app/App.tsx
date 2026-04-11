import { TidyworksNav } from './components/TidyworksNav';
import { TidyworksHero } from './components/TidyworksHero';
import { TidyworksServices } from './components/TidyworksServices';
import { TidyworksPricing } from './components/TidyworksPricing';
import { TidyworksWhyChooseUs } from './components/TidyworksWhyChooseUs';
import { TidyworksContact } from './components/TidyworksContact';
import { TidyworksFooter } from './components/TidyworksFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <TidyworksNav />
      <TidyworksHero />
      <TidyworksServices />
      <TidyworksPricing />
      <TidyworksWhyChooseUs />
      <TidyworksContact />
      <TidyworksFooter />
    </div>
  );
}
