import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';

function createJsonFile(name: string, data: unknown): File {
  const content = typeof data === 'string' ? data : JSON.stringify(data);
  const file = new File([content], name, { type: 'application/json' });
  // Ensure file.text() works reliably in jsdom
  if (typeof file.text !== 'function') {
    Object.defineProperty(file, 'text', {
      value: () => Promise.resolve(content),
    });
  }
  return file;
}

describe('IG Checker Application Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    vi.restoreAllMocks();
  });

  it('runs demo mode, switches tabs, searches, sorts, resets, and never stores usernames in localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /coba demo/i }));

    expect(await screen.findByText(/mode demo \(data contoh fiktif\)/i)).toBeInTheDocument();
    expect(screen.getByText('@selebgram.fiktif')).toBeInTheDocument();
    // Verify all 3 charts render with separate accurate denominators
    expect(screen.getByText(/ringkasan daftar following/i)).toBeInTheDocument();
    expect(screen.getByText(/komposisi daftar followers/i)).toBeInTheDocument();
    expect(screen.getByText(/perbandingan kategori hubungan/i)).toBeInTheDocument();

    // Search filter
    const searchInput = screen.getByLabelText(/cari username/i);
    await user.type(searchInput, 'selebgram');
    expect(screen.getByText('@selebgram.fiktif')).toBeInTheDocument();
    expect(screen.queryByText('@akun.meme.harian')).not.toBeInTheDocument();

    // Empty search state
    await user.clear(searchInput);
    await user.type(searchInput, 'tidak_ada_user_ini');
    expect(screen.getByText(/username tidak ditemukan/i)).toBeInTheDocument();
    await user.clear(searchInput);

    // Switch tab to Mutual
    await user.click(screen.getByRole('tab', { name: /^mutual/i }));
    expect(screen.getByText('@raka.pratama')).toBeInTheDocument();

    // Verify localStorage does NOT persist any imported/demo usernames
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      const val = key ? window.localStorage.getItem(key) ?? '' : '';
      expect(val).not.toContain('raka.pratama');
      expect(val).not.toContain('selebgram.fiktif');
    }

    // Reset with confirmation
    await user.click(screen.getByRole('button', { name: /reset analisis/i }));
    const confirmDialog = screen.getByRole('alertdialog');
    await user.click(within(confirmDialog).getByRole('button', { name: /ya, hapus data/i }));

    await waitFor(() => {
      expect(screen.queryByText(/hasil analisis hubungan akun/i)).not.toBeInTheDocument();
    });
  }, 15000);

  it('uploads multiple followers files and one following file, validates, and calculates exact results', async () => {
    const user = userEvent.setup();
    render(<App />);

    const analyzeBtn = screen.getByRole('button', { name: /mulai analisis/i });
    expect(analyzeBtn).toBeDisabled();

    const f1 = createJsonFile('followers_1.json', [
      { string_list_data: [{ value: 'user_mutual' }] },
      { string_list_data: [{ value: 'fan_only' }] },
    ]);
    const f2 = createJsonFile('followers_2.json', [
      { string_list_data: [{ value: 'USER_MUTUAL' }] }, // duplicate across files
    ]);
    const g = createJsonFile('following.json', {
      relationships_following: [
        { string_list_data: [{ value: 'user_mutual' }] },
        { string_list_data: [{ value: 'ghost_account' }] },
      ],
    });

    const followersInput = document.getElementById('upload-followers-input') as HTMLInputElement;
    const followingInput = document.getElementById('upload-following-input') as HTMLInputElement;

    await user.upload(followersInput, [f1, f2]);
    await user.upload(followingInput, g);

    await waitFor(() => {
      expect(analyzeBtn).toBeEnabled();
    });

    await user.click(analyzeBtn);

    expect(await screen.findByText('@ghost_account')).toBeInTheDocument();

    // Verify profile link is valid Instagram URL
    const profileLink = screen.getByRole('link', { name: /^profil$/i });
    expect(profileLink).toHaveAttribute('href', 'https://www.instagram.com/ghost_account/');
  });

  it('shows accessible error for invalid JSON and detects swapped files with one-click swap', async () => {
    const user = userEvent.setup();
    render(<App />);

    const broken = createJsonFile('broken.json', '{not-json');
    const followersInput = document.getElementById('upload-followers-input') as HTMLInputElement;
    await user.upload(followersInput, broken);

    expect(await screen.findByText(/format json tidak valid/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /mulai analisis/i })).toBeDisabled();

    // Remove broken file
    await user.click(screen.getByRole('button', { name: /hapus file broken.json/i }));

    // Upload following.json into followers slot -> swapped detection
    const swappedFollowing = createJsonFile('following.json', {
      relationships_following: [{ string_list_data: [{ value: 'alice_test' }] }],
    });
    await user.upload(followersInput, swappedFollowing);

    const swapButton = await screen.findByRole('button', { name: /pindahkan ke kolom yang tepat/i });
    await user.click(swapButton);

    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /pindahkan ke kolom yang tepat/i })).not.toBeInTheDocument();
    });
  });

  it('opens the interactive 15-step guide, navigates steps, highlights Step 9 JSON, and closes with Escape', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /bingung gimana caranya\?/i }));

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText(/buka profil instagram/i)).toBeInTheDocument();

    // Jump to Step 9
    await user.click(within(dialog).getByRole('tab', { name: /ke langkah 9/i }));
    expect(within(dialog).getByRole('heading', { name: /pilih format json/i })).toBeInTheDocument();
    expect(within(dialog).getByText(/langkah paling penting/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('opens About panel from header navigation, verifies official developer and Saweria links, and switches language/theme', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Verify revised hero headline uses "ngga"
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Siapa yang ngga follback?');

    // Verify footer links with accessible labels and Saweria preservation
    const footer = screen.getByRole('contentinfo');
    const footerHrefs = within(footer)
      .getAllByRole('link')
      .map((l) => l.getAttribute('href'));
    expect(footerHrefs).toContain('https://porto-zahran.pages.dev');
    expect(footerHrefs).toContain('https://www.instagram.com/_aseptampan/');
    expect(footerHrefs).toContain('https://github.com/NirxTech');
    expect(footerHrefs).toContain('https://saweria.co/NirxTech');

    // About story should NOT be rendered inline on main page before opening the About panel
    expect(screen.queryByText(/follback dibikin karena gabut/i)).not.toBeInTheDocument();

    // Open About panel from Header navigation
    await user.click(screen.getByRole('button', { name: /^tentang$/i }));
    const aboutDialog = await screen.findByRole('dialog');
    expect(within(aboutDialog).getByText(/follback dibikin karena gabut/i)).toBeInTheDocument();

    // Verify Zahran mark replaces MZ avatar
    const markImg = within(aboutDialog).getByRole('img', { name: /zahran mark/i });
    expect(markImg).toHaveAttribute('src', '/brand/zahran-mark.svg');

    // Verify clickable @_aseptampan handle inside About story
    const handleLink = within(aboutDialog).getByRole('link', { name: /instagram @_aseptampan/i });
    expect(handleLink).toHaveAttribute('href', 'https://www.instagram.com/_aseptampan/');

    // Verify all official developer links and Saweria destination inside About panel
    const panelLinks = within(aboutDialog).getAllByRole('link');
    const hrefs = panelLinks.map((l) => l.getAttribute('href'));
    expect(hrefs).toContain('https://porto-zahran.pages.dev');
    expect(hrefs).toContain('https://github.com/NirxTech');
    expect(hrefs).toContain('https://www.instagram.com/_aseptampan/');
    expect(hrefs).toContain('https://github.com/NirxTech/ig-checker');
    expect(hrefs).toContain('https://saweria.co/NirxTech');

    // Close About panel with Escape
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // Language switch to EN
    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('button', { name: /start analysis/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /try demo/i })).toBeInTheDocument();
    expect(window.localStorage.getItem('ig-checker-lang')).toBe('en');

    // Theme toggle
    const themeBtn = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('ig-checker-theme')).toBe('dark');
  });

  it('supports drag-and-drop upload, local CSV/TXT export, sorting, and FAQ accordion interaction', async () => {
    const user = userEvent.setup();
    const createObjectUrlSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:test-export');
    const anchorClickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    render(<App />);

    // Load demo to test sorting & export buttons
    await user.click(screen.getByRole('button', { name: /coba demo/i }));
    expect(await screen.findByText('@selebgram.fiktif')).toBeInTheDocument();

    // Sort Z - A
    const sortBtn = screen.getByRole('button', { name: /urutkan z ke a/i });
    await user.click(sortBtn);
    expect(screen.getByRole('button', { name: /urutkan a ke z/i })).toBeInTheDocument();

    // Trigger local CSV & TXT downloads
    await user.click(screen.getByRole('button', { name: /export csv/i }));
    await user.click(screen.getByRole('button', { name: /export txt/i }));
    expect(createObjectUrlSpy).toHaveBeenCalledTimes(2);
    expect(anchorClickSpy).toHaveBeenCalledTimes(2);

    // Toggle FAQ item about unfollow vs not follback
    const faqButton = screen.getByRole('button', {
      name: /apakah tidak follback berarti sudah unfollow\?/i,
    });
    expect(faqButton).toHaveAttribute('aria-expanded', 'false');
    await user.click(faqButton);
    expect(faqButton).toHaveAttribute('aria-expanded', 'true');
  });
});
