import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Value } from '@eclosangeles/content-schema';
import { ValuesBlock } from './ValuesBlock';

const VALUES: ReadonlyArray<Value> = [
  { order: 1, name: 'Inclusiveness', description: 'Everyone belongs.' },
  { order: 2, name: 'Diversity', description: 'Many voices.' },
];

describe('ValuesBlock', () => {
  it('renders each value name and description (always visible, not hover-gated)', () => {
    render(<ValuesBlock values={VALUES} />);
    expect(screen.getByText('Inclusiveness')).toBeInTheDocument();
    expect(screen.getByText('Everyone belongs.')).toBeInTheDocument();
    expect(screen.getByText('Diversity')).toBeInTheDocument();
    expect(screen.getByText('Many voices.')).toBeInTheDocument();
  });

  it('renders no image for a value without an icon', () => {
    const { container } = render(<ValuesBlock values={VALUES} />);
    expect(container.querySelector('img')).toBeNull();
  });

  it('shows a value icon as decoration, leaving the name to carry the meaning', () => {
    const { container } = render(
      <ValuesBlock values={[{ ...VALUES[0]!, iconSrc: '/brand/values-icons/01.svg' }]} />,
    );
    const icon = container.querySelector('img');
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute('alt', '');
    expect(screen.getByRole('heading', { name: 'Inclusiveness', level: 3 })).toBeInTheDocument();
  });

  it('shows no eyebrow unless one is given', () => {
    render(<ValuesBlock values={VALUES} title="Eight values" />);
    expect(screen.queryByText('What we stand for')).toBeNull();
  });

  it('honors custom eyebrow and title', () => {
    render(<ValuesBlock values={VALUES} eyebrow="Our values" title="Eight values" />);
    expect(screen.getByText('Our values')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Eight values', level: 2 })).toBeInTheDocument();
  });
});
