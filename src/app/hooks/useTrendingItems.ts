import { useState, useCallback, useEffect } from "react";
import db from "../data/data.json";
import { TrendingItem } from "../types/types";

export function useTrendingItems() {
  const [items, setItems] = useState<TrendingItem[]>([]);

  // Initialize on client only
  useEffect(() => {
    const storedRaw = sessionStorage.getItem("recentlyViewed");
    const stored: TrendingItem[] = storedRaw ? JSON.parse(storedRaw) : [];
    const viewedIds = new Set(stored.map(item => item.Id));
    const rest = db.TrendingNow.filter(item => !viewedIds.has(item.Id));

    setItems([...stored, ...rest]);
  }, []);

  const markAsViewed = useCallback((item: TrendingItem) => {
    setItems(prev => {
      const filtered = prev.filter(i => i.Id !== item.Id);
      const updated = [item, ...filtered];
      sessionStorage.setItem("recentlyViewed", JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { items, markAsViewed };
}
