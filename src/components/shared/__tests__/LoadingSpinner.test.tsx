import React from 'react';
import { render } from '@testing-library/react-native';

import { LoadingSpinner } from '../LoadingSpinner';

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

describe('LoadingSpinner', () => {
  it('renders correctly with default props', () => {
    const { getByTestId } = render(<LoadingSpinner />);
    // Since we don't have testIDs, we'll test the container
    expect(render(<LoadingSpinner />)).toBeTruthy();
  });

  it('renders with small size', () => {
    const { container } = render(<LoadingSpinner size="small" />);
    expect(container).toBeTruthy();
  });

  it('renders with medium size', () => {
    const { container } = render(<LoadingSpinner size="medium" />);
    expect(container).toBeTruthy();
  });

  it('renders with large size', () => {
    const { container } = render(<LoadingSpinner size="large" />);
    expect(container).toBeTruthy();
  });

  it('renders with custom color', () => {
    const { container } = render(<LoadingSpinner color="#ff0000" />);
    expect(container).toBeTruthy();
  });

  it('renders with custom className', () => {
    const { container } = render(<LoadingSpinner className="custom-class" />);
    expect(container).toBeTruthy();
  });

  it('matches snapshot', () => {
    const tree = render(<LoadingSpinner />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});