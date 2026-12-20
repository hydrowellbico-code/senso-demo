"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { getProduct, type Product } from "@/lib/catalog";

/** `price` is the unit price charged in the cart (the free tote costs $0 once the rest of the bag reaches $300). */
export type CartLine = { product: Product; size: string; preorder: boolean; quantity: number; price: number };

export const TOTE_SLUG = "senso-tote";
export const TOTE_THRESHOLD = 300;

type StoredLine = { slug: string; size: string; preorder: boolean; quantity: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  /** Product just added — drives the "successfully added to your cart" modal. */
  lastAdded: Product | null;
  dismissAdded: () => void;
  /** `open: false` skips the "added to cart" modal (the quick view only updates the header). */
  add: (product: Product, size: string, preorder?: boolean, quantity?: number, options?: { open?: boolean }) => void;
  setQuantity: (line: CartLine, quantity: number) => void;
  remove: (line: CartLine) => void;
  /** Puts a removed line back at its former position (the cart notice's "Undo?"). */
  restore: (line: CartLine, index: number) => void;
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
  /** False during SSR and the first client render, before localStorage has been read. */
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

const sameLine = (a: StoredLine, b: { slug: string; size: string; preorder: boolean }) =>
  a.slug === b.slug && a.size === b.size && a.preorder === b.preorder;

/** A localStorage-backed list, shared across tabs, read through useSyncExternalStore. */
function createStoredList<T>(key: string) {
  const empty: T[] = [];
  const listeners = new Set<() => void>();
  let cache: T[] | null = null;

  const read = (): T[] => {
    if (cache) return cache;
    try {
      const raw = window.localStorage.getItem(key);
      cache = raw ? (JSON.parse(raw) as T[]) : empty;
    } catch {
      cache = empty;
    }
    return cache;
  };

  return {
    getSnapshot: read,
    getServerSnapshot: () => empty,
    subscribe(listener: () => void) {
      const onStorage = (event: StorageEvent) => {
        if (event.key !== key) return;
        cache = null;
        listener();
      };
      listeners.add(listener);
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
    update(updater: (current: T[]) => T[]) {
      cache = updater(read());
      try {
        window.localStorage.setItem(key, JSON.stringify(cache));
      } catch {
        // Private mode or storage disabled: the list simply won't persist.
      }
      listeners.forEach((listener) => listener());
    },
  };
}

const cartStore = createStoredList<StoredLine>("senso-cart");
const wishlistStore = createStoredList<string>("senso-wishlist");
const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const wishlist = useSyncExternalStore(wishlistStore.subscribe, wishlistStore.getSnapshot, wishlistStore.getServerSnapshot);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [lastAdded, setLastAdded] = useState<Product | null>(null);

  const add = useCallback((product: Product, size: string, preorder = false, quantity = 1, options?: { open?: boolean }) => {
    const key = { slug: product.slug, size, preorder };
    cartStore.update((current) => {
      const existing = current.find((line) => sameLine(line, key));
      if (existing) {
        return current.map((line) => (line === existing ? { ...line, quantity: line.quantity + quantity } : line));
      }
      return [...current, { ...key, quantity }];
    });
    if (options?.open !== false) setLastAdded(product);
  }, []);

  const setQuantity = useCallback((target: CartLine, quantity: number) => {
    const key = { slug: target.product.slug, size: target.size, preorder: target.preorder };
    cartStore.update((current) =>
      quantity <= 0
        ? current.filter((line) => !sameLine(line, key))
        : current.map((line) => (sameLine(line, key) ? { ...line, quantity } : line)),
    );
  }, []);

  const restore = useCallback((line: CartLine, index: number) => {
    const stored = { slug: line.product.slug, size: line.size, preorder: line.preorder, quantity: line.quantity };
    cartStore.update((current) => {
      if (current.some((item) => sameLine(item, stored))) return current;
      const next = [...current];
      next.splice(Math.min(index, next.length), 0, stored);
      return next;
    });
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    wishlistStore.update((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const found = stored.flatMap((line) => {
      const product = getProduct(line.slug);
      return product ? [{ product, size: line.size, preorder: line.preorder, quantity: line.quantity }] : [];
    });
    // Live: the tote is charged $0 (cart table, header total) once the other items reach $300.
    const others = found.reduce((sum, line) => (line.product.slug === TOTE_SLUG ? sum : sum + line.quantity * line.product.price), 0);
    const lines: CartLine[] = found.map((line) => ({
      ...line,
      price: line.product.slug === TOTE_SLUG && others >= TOTE_THRESHOLD ? 0 : line.product.price,
    }));
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
      lastAdded,
      dismissAdded: () => setLastAdded(null),
      add,
      setQuantity,
      remove: (line) => setQuantity(line, 0),
      restore,
      wishlist,
      toggleWishlist,
      ready,
    };
  }, [stored, lastAdded, add, setQuantity, restore, wishlist, toggleWishlist, ready]);

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
