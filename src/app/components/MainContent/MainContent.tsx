"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import styles from "./MainContent.module.scss";
import { MovieInfo, MainContentProps } from "@/types/types";
import { useImageToVideoDelay } from "@/hooks/useImageToVideoDelay";
import { useFormattedDuration } from "@/hooks/useFormattedDuration";

export function MainContent({ item }: MainContentProps) {
  const showVideo = useImageToVideoDelay(item);
const [movie, setMovie] = useState<MovieInfo>({
    coverImage: "FeaturedCoverImage.png",
    year: '2021',
    mpaRating: '18+',
    duration: "6480",
  });
  useEffect(() => {
    if (item) {
      setMovie({
      coverImage: item.CoverImage || "",
      year: item.ReleaseYear || '',
      mpaRating: item.MpaRating || '',
      duration: item.Duration || "",
    });
    }
  }, [item]);
 
  return (
    <div className={styles.parentDiv}>
      <div className={styles.siblingDiv}>
        <p>Moive</p>
        <Image
          src="/FeaturedTitleImage.png"
          width={703}
          height={100}
          alt="title image"
        />
        <div className={styles.info}>
          <p>{movie?.year}</p>
          <p>{movie?.mpaRating}</p>
          <p>{useFormattedDuration(movie?.duration)}</p>
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
          tempore, ex earum ipsam, deserunt impedit, numquam sunt laudantium
          eveniet nemo voluptas obcaecati in non quos.
        </p>
        <div className={styles.buttonContainer}>
          <button className={styles.playButton}>Play</button>
          <button className={styles.moreInfo}>More Info</button>
        </div>
      </div>
      {showVideo ? (
        <video
          src={item?.VideoUrl}
          autoPlay
          muted
          loop
          playsInline
          className={styles.video}
        />
      ) : (
        <Image
          src={`/${movie?.coverImage}`}
          fill
          alt="cover image"
          className={styles.bgImage}
        />
      )}
      <div className={styles.overlay} />
    </div>
  );
}
