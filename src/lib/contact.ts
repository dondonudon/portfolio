import { profile } from '../data/profile';
import { copyText } from './clipboard';
import { showToast } from './toast';

/**
 * Copies the address and gives both the rail button and the command palette
 * the same feedback, including the transient "Copied!" label.
 */
export async function copyEmailAddress(): Promise<void> {
  const copied = await copyText(profile.email);
  showToast(copied ? `Copied: ${profile.email}` : `Copy failed — ${profile.email}`);

  if (!copied) return;

  const labels = document.querySelectorAll<HTMLElement>('[data-email-label]');
  for (const label of labels) label.textContent = 'Copied!';

  window.setTimeout(() => {
    for (const label of labels) label.textContent = 'Copy Email';
  }, 2000);
}
