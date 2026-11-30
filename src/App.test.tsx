import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppContent } from './App';

vi.mock('@/services/landing-api', async () => ({
  ...(await vi.importActual<typeof import('@/services/landing-api')>('@/services/landing-api')),
  fetchLandingOverview: vi.fn().mockResolvedValue({
    settings: null,
    social: null,
    about: null,
    faqs: [],
    banners: [],
    team: [],
  }),
  fetchLegalContent: vi.fn().mockResolvedValue(null),
}));

describe('EduCenterLanding App', () => {
  it('renders hero, store CTA, language toggle, and Play Store legal links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppContent />
      </MemoryRouter>,
    );

    expect(screen.getByText('Google Play')).toBeTruthy();
    expect(screen.getByText('Dedicated Team & Instructors')).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /Privacy Policy/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /Account & Data Deletion/i }).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'Toggle language' }));
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
  });
});
