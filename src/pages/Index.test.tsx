
import { render, screen } from '@testing-library/react';
import Index from './Index';

describe('Index page', () => {
  it('renders all sections', () => {
    render(<Index />);
    
    // Check for Navigation component content
    expect(screen.getByText('Bella Bakes')).toBeInTheDocument();
    
    // Check for HeroSection component content
    expect(screen.getByText('Where Every Bite Tells a Sweet Story')).toBeInTheDocument();
    
    // Check for ProductGrid (assuming it's rendered within a section)
    // Note: This is a basic check. You might need to adjust the test based on ProductGrid's actual content.
    expect(screen.getByRole('grid')).toBeInTheDocument();
    
    // Check for AboutSection component content
    expect(screen.getByText('Handcrafted with Love, Baked with Passion')).toBeInTheDocument();
    
    // Check for Footer component content
    expect(screen.getByText(/© 2024 Bella Bakes. All rights reserved./i)).toBeInTheDocument();
  });
});
