import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onScrollToRecruit={() => console.log('Scroll to recruit')} 
    />
  );
}
