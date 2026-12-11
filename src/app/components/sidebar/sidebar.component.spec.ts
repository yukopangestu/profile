import { provideRouter } from '@angular/router';
import { fireEvent, render, screen } from '@testing-library/angular';
import { SidebarComponent } from './sidebar.component';

async function renderSidebar() {
  return render(SidebarComponent, { providers: [provideRouter([])] });
}

describe('SidebarComponent', () => {
  it('renders the logo', async () => {
    await renderSidebar();
    expect(screen.getAllByText('~/yuko-pangestu').length).toBeGreaterThan(0);
  });

  it('renders all nav links', async () => {
    await renderSidebar();
    expect(screen.getAllByText('./home').length).toBeGreaterThan(0);
    expect(screen.getAllByText('./portfolio').length).toBeGreaterThan(0);
    expect(screen.getAllByText('./cv').length).toBeGreaterThan(0);
    expect(screen.getAllByText('./blog').length).toBeGreaterThan(0);
    expect(screen.getAllByText('./contact').length).toBeGreaterThan(0);
  });

  it('renders the hire --me CTA', async () => {
    await renderSidebar();
    const hireMeLinks = screen.getAllByText('hire --me');
    expect(hireMeLinks.length).toBeGreaterThan(0);
  });

  it('hire --me links to the correct email', async () => {
    await renderSidebar();
    const hireMeLinks = screen.getAllByRole('link', { name: /hire --me/i });
    hireMeLinks.forEach(link => {
      expect(link).toHaveAttribute('href', 'mailto:yuko.pangestu@gmail.com');
    });
  });

  it('mobile menu is hidden by default', async () => {
    await renderSidebar();
    const menuButton = screen.getByLabelText('Toggle menu');
    expect(menuButton).toBeInTheDocument();
  });

  it('mobile menu toggles open on button click', async () => {
    await renderSidebar();
    const menuButton = screen.getByLabelText('Toggle menu');
    expect(screen.getByText('menu')).toBeInTheDocument();
    fireEvent.click(menuButton);
    expect(screen.getByText('close')).toBeInTheDocument();
  });

  it('mobile menu closes again on second click', async () => {
    await renderSidebar();
    const menuButton = screen.getByLabelText('Toggle menu');
    fireEvent.click(menuButton);
    fireEvent.click(menuButton);
    expect(screen.getByText('menu')).toBeInTheDocument();
  });

  it('marks ./home as the active nav item by default', async () => {
    await renderSidebar();
    const homeItems = screen.getAllByText('./home');
    const active = homeItems.find(el => el.closest('[aria-current]')?.getAttribute('aria-current') === 'true');
    expect(active).toBeTruthy();
  });

  it('opens the contact ID card popup when ./contact is clicked', async () => {
    await renderSidebar();
    expect(screen.queryByRole('dialog', { name: 'Contact card' })).not.toBeInTheDocument();

    const [desktopContact] = screen.getAllByText('./contact');
    fireEvent.click(desktopContact);

    expect(screen.getByRole('dialog', { name: 'Contact card' })).toBeInTheDocument();
    expect(screen.getByText('yuko.pangestu@gmail.com')).toBeInTheDocument();
  });

  it('closes the contact ID card popup on the close button', async () => {
    await renderSidebar();
    const [desktopContact] = screen.getAllByText('./contact');
    fireEvent.click(desktopContact);

    fireEvent.click(screen.getByLabelText('Close'));
    expect(screen.queryByRole('dialog', { name: 'Contact card' })).not.toBeInTheDocument();
  });

  it('switches between light and dark mode from the sidebar controls', async () => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    await renderSidebar();

    const lightButton = screen.getByRole('button', { name: /light/i, pressed: false });
    fireEvent.click(lightButton);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    const darkButton = screen.getByRole('button', { name: /dark/i, pressed: false });
    fireEvent.click(darkButton);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
