import Image from "next/image";
import React, { useState } from "react";
import styles from "./SideBar.module.scss";

const sideBarData = [
  { iconSrc: "/icons/ICON - Search.png", title: "Search" },
  { iconSrc: "/icons/Group 46.png", title: "Home" },
  { iconSrc: "/icons/Group 56.png", title: "TV Shows" },
  { iconSrc: "/icons/Group 54.png", title: "List" },
  { iconSrc: "/icons/Group 53.png", title: "Genres" },
  { iconSrc: "/icons/Group 47.png", title: "Watch Later" },
];

export function SideBar() {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <>
      <div
        className={styles.sidebar}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className={styles.navigation}>
          <div className={styles.userContainer}>
            <Image
              src="/main character.webp"
              width={50}
              height={60}
              alt="main character image"
              className={styles.mainCharacter}
            />
            <p>Daniel</p>
          </div>
          {sideBarData.map((item) => {
            return (
              <div key={item.iconSrc}>
                <Image
                  src={item.iconSrc}
                  alt="sidebar icon"
                  height={24}
                  width={24}
                />
                <p>{item.title}</p>
              </div>
            );
          })}
        </div>

        <span className={styles.bottomPart}>
          <p>language</p>
          <p>get help</p>
          <p>exit</p>
        </span>
      </div>
      {isHovered && <div className={styles.coverContainer}></div>}
    </>
  );
}
