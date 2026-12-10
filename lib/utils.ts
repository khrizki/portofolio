// Utility functions

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function smoothScrollTo(elementId: string, offset = 70): void {
  const element = document.getElementById(elementId);
  if (element) {
    const top = element.offsetTop - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\+62)\s?(\d{3})\s?(\d{4})\s?(\d{4})/, '$1 $2 $3 $4');
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Initialize AOS (client-only)
export async function initAOS(): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    const AOS = (await import('aos')).default;
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
      delay: 0,
      startEvent: 'DOMContentLoaded',
    });
  } catch (error) {
    console.warn('Failed to initialize AOS:', error);
  }
}
