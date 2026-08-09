import SoftwareHero from '../../components/software/SoftwareHero';
import SoftwareServices from '../../components/software/SoftwareServices';
import SoftwarePortfolio from '../../components/software/SoftwarePortfolio';
import SoftwareAbout from '../../components/software/SoftwareAbout';
import SoftwareTestimonials from '../../components/software/SoftwareTestimonials';
import SoftwareContact from '../../components/software/SoftwareContact';
import SoftwareCTA from '../../components/software/SoftwareCTA';

export default function SoftwarePage() {
  return (
    <>
      <SoftwareHero />
      <SoftwareServices />
      <SoftwarePortfolio />
      <SoftwareAbout />
      <SoftwareTestimonials />
      <SoftwareCTA />
      <SoftwareContact />
    </>
  );
}
