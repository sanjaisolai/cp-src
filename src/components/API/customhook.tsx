  
export function getCookieValue(name: string): string | null {
    return document.cookie
      .split("; ")
      .map(cookie => cookie.split("="))
      .find(([key]) => key.trim() === name)?.[1] ?? null;
    }
    
  
    