import { provideRouter } from '@angular/router';
import { fireEvent, render, screen } from '@testing-library/angular';
import { CvComponent } from './cv.component';
import { cvProfile } from '../../data/cv.data';

async function renderCv() {
  return render(CvComponent, { providers: [provideRouter([])] });
}

describe('CvComponent', () => {
  it('renders candidate identity and LinkedIn link', async () => {
    await renderCv();
    expect(screen.getByText(cvProfile.name)).toBeInTheDocument();
    expect(screen.getByText(cvProfile.title)).toBeInTheDocument();

    const linkedinLinks = screen.getAllByRole('link', { name: /linkedin/i });
    expect(linkedinLinks.length).toBeGreaterThan(0);
    linkedinLinks.forEach(link => {
      expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/yukopangestu/');
    });
  });

  it('renders all experience entries', async () => {
    await renderCv();
    for (const exp of cvProfile.experiences) {
      expect(screen.getAllByText(exp.role).length).toBeGreaterThan(0);
    }
  });

  it('groups consecutive Paper.id roles into a single section', async () => {
    await renderCv();
    expect(screen.getAllByText('Paper.id')).toHaveLength(1);
    expect(screen.getByText('Sep 2019 – Oct 2025')).toBeInTheDocument();
    expect(screen.getByText('3 roles')).toBeInTheDocument();
  });

  it('renders all technical skill categories', async () => {
    await renderCv();
    for (const group of cvProfile.skills) {
      expect(screen.getByText(group.category)).toBeInTheDocument();
    }
  });

  it('triggers window.print when print / save pdf is clicked', async () => {
    const printSpy = jest.spyOn(window, 'print').mockImplementation(() => {});
    await renderCv();

    fireEvent.click(screen.getByRole('button', { name: /print \/ save pdf/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    printSpy.mockRestore();
  });

  it('copies the shareable CV URL to clipboard when copy cv link is clicked', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    await renderCv();
    fireEvent.click(screen.getByRole('button', { name: /copy cv link/i }));

    expect(writeText).toHaveBeenCalledWith(cvProfile.shareUrl);
    expect(await screen.findByText(/link copied/i)).toBeInTheDocument();
  });
});
