import { useSyncExternalStore } from "react";

type Listener = () => void;

function createStore<T>(key: string, initial: T) {
  let listeners: Listener[] = [];

  function getSnapshot(): T {
    if (typeof window === "undefined") return initial;
    const raw = localStorage.getItem(key);
    if (!raw) return initial;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  }

  function getServerSnapshot(): T {
    return initial;
  }

  function subscribe(listener: Listener): () => void {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }

  function set(value: T) {
    localStorage.setItem(key, JSON.stringify(value));
    listeners.forEach((l) => l());
  }

  function useStore(): T {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  }

  return { useStore, getSnapshot, set };
}

export const expenseStore = createStore<
  import("./types").Expense[]
>("gft_expenses", []);

export const budgetStore = createStore<
  import("./types").Budget[]
>("gft_budgets", []);
