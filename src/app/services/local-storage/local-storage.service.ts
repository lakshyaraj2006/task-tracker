import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private storage: Storage | null = null;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    if (isPlatformBrowser(platformId)) {
      this.storage = localStorage;
    }
  }

  set<T>(key: string, value: T): void {
    if (!this.storage) return;

    this.storage.setItem(key, JSON.stringify(value));
  }

  get<T>(key: string): T | null {
    if (!this.storage) return null;

    const item = this.storage.getItem(key);

    if (!item) return null;

    try {
      return JSON.parse(item) as T;
    } catch {
      return null;
    }
  }

  remove(key: string): void {
    this.storage?.removeItem(key);
  }

  clear(key: string): void {
    this.storage?.removeItem(key);
  }

  clearAll(): void {
    this.storage?.clear();
  }

  has(key: string): boolean {
    return this.storage?.getItem(key) !== null;
  }
}
