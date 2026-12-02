import { render, screen } from '@testing-library/react';
import Home from '../pages/index';

// The page test does not exercise the WebGL renderer or remote map APIs.
jest.mock('../components/IconWithConnectionMap', () => function MapPlaceholder() {
  return <div data-testid="map" />;
});

describe('Index page', () => {
  it('should render', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
  });
});
