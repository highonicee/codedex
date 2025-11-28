import { WelcomeToCodedex } from "@/components/WelcomeToCodedex";

/**
 * Main index page - renders the Codédex welcome hero
 * 
 * Integration notes:
 * - Pass onNavigate prop to handle routing in your app
 * - Set reduceMotion={true} for users who prefer reduced motion
 * - Set skipSplash={true} to go directly to ocean scene
 */
const Index = () => {
  const handleNavigation = (route: string) => {
    // TODO: Implement actual navigation using react-router or your preferred router
    console.log(`Navigating to: ${route}`);
    // Example with react-router: navigate(route);
  };

  return (
    <div className="w-full min-h-screen">
      <WelcomeToCodedex 
        onNavigate={handleNavigation}
        reduceMotion={false} // Set to true for accessibility
        skipSplash={false} // Set to true to skip splash screen
      />
    </div>
  );
};

export default Index;
