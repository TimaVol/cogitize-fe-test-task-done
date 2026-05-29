import { render, screen } from '@testing-library/react';

import DesignView from './index';

describe('DesignView', () => {
  it('renders the animated design showcase content', () => {
    render(<DesignView />);

    expect(screen.getByText('Animated design showcase')).toBeInTheDocument();
    expect(screen.getAllByText('Section 1').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Section 2').length).toBeGreaterThan(0);
  });
});
