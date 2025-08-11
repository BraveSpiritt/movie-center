"use client";

import React from "react";
import styles from "./TrendingNow.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";
import { TrendingNowProps } from "@/types/types";


export function TrendingNow({ items, onSelect }: TrendingNowProps) {
  return (
    <div className={styles.swiperConainer}>
      <p className={styles.title}>Trending Now</p>
      <Swiper
        slidesPerView={8}
        spaceBetween={30}
        className={styles.mySwiper}
        slidesOffsetAfter={210}
      >
        {items.map((item) => {
          return (
            <SwiperSlide
              key={item.Id}
              className={styles.swiperItem}
              onClick={() => 
                onSelect(item)
              }
            >
              <Image
                height={250}
                width={180}
                src={`/${item.CoverImage}`}
                alt="card image"
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
