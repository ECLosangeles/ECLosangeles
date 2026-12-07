import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ValuesStrip } from './ValuesStrip';

describe('ValuesStrip', () => {
  it('lists each value once for assistive tech, despite the duplicated loop', () => {
    render(<ValuesStrip names={['Inclusiveness', 'Diversity']} />);
    const region = screen.getByRole('region', { name: 'Our values' });
    expect(within(region).getAllByRole('listitem')).toHaveLength(2);
  });

  it('renders nothing without names', () => {
    const { container } = render(<ValuesStrip names={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
