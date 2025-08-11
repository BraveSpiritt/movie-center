"use client";
import { SideBar } from "./components/SideBar/SideBar";
import { TrendingNow } from "./components/TrendingNow/TrendingNow";
import { MainContent } from "./components/MainContent/MainContent";
import { TrendingItem } from "./types/types";
import { useState } from "react";
import { useTrendingItems } from "./hooks/useTrendingItems";
import styles from "./page.module.css";

export default function Home() {
  const { items: trendingItems, markAsViewed } = useTrendingItems();
  const [selectedItem, setSelectedItem] = useState<TrendingItem | null>(null);

  const handleSelect = (item: TrendingItem) => {
    markAsViewed(item);
    setSelectedItem(item);
  };

  return (
    <div className={styles.page}>
      <SideBar />
      <div className={styles.mainPart}>
        <MainContent item={selectedItem} />
        <TrendingNow items={trendingItems} onSelect={handleSelect} />
      </div>
    </div>
  );
}
