import { render, screen } from '@testing-library/react';
import fs from 'fs';

jest.mock('fs', () => ({
  __esModule: true,
  default: {
    readFileSync: jest.fn(),
  },
}));

jest.mock('path', () => ({
  join: jest.fn(() => '/mock/README.md'),
}));

import GuideView from './index';

describe('GuideView', () => {
  it('renders the README presentation heading and shared content', () => {
    (fs.readFileSync as jest.Mock).mockReturnValue('# Test assignment guide\n\nExample content');

    render(<GuideView />);

    expect(screen.getByText('Guide page')).toBeInTheDocument();
    expect(screen.getAllByText('Test assignment guide').length).toBeGreaterThan(0);
    expect(screen.getByText('README.md presentation')).toBeInTheDocument();
    expect(screen.getByText('Example content')).toBeInTheDocument();
  });
});
