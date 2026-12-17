"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartLine, Order, Product } from "@/types";

type ShopState = { cart: CartLine[]; wishlist: number[]; orders: Order[]; add: (p: Product, qty?: number) => void; remove: (id: number) => void; setQty: (id: number, qty: number) => void; toggleWish: (id: number) => void; clear: () => void; addOrder: (o: Order) => void };
export const useShop = create<ShopState>()(persist((set) => ({
  cart: [], wishlist: [], orders: [],
  add: (product, quantity = 1) => set(s => ({ cart: s.cart.some(x => x.product.id === product.id) ? s.cart.map(x => x.product.id === product.id ? { ...x, quantity: Math.min(x.quantity + quantity, product.quantity) } : x) : [...s.cart, { product, quantity }] })),
  remove: id => set(s => ({ cart: s.cart.filter(x => x.product.id !== id) })),
  setQty: (id, quantity) => set(s => ({ cart: s.cart.map(x => x.product.id === id ? { ...x, quantity: Math.max(1, quantity) } : x) })),
  toggleWish: id => set(s => ({ wishlist: s.wishlist.includes(id) ? s.wishlist.filter(x => x !== id) : [...s.wishlist, id] })),
  clear: () => set({ cart: [] }), addOrder: o => set(s => ({ orders: [...s.orders, o] }))
}), { name: "smooth-innovation-demo" }));
