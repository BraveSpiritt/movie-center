import { useState, useEffect } from "react";

export function useFormattedDuration(durationStr: string) {
  const [formattedDuration, setFormattedDuration] = useState("");

  useEffect(() => {
    const totalSeconds = parseInt(durationStr, 10);
    if (isNaN(totalSeconds)) {
      setFormattedDuration("");
      return;
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);

    let result = "";
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0) result += `${minutes}min`;

    setFormattedDuration(result.trim());
  }, [durationStr]);

  return formattedDuration;
}