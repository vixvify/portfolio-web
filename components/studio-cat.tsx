"use client";

import { useState } from "react";
import { PixelMark } from "./pixel-mark";
import styles from "./intro.module.css";

export function StudioCat() {
  const [pets, setPets] = useState(0);

  return (
    <button className={styles.cat} type="button" aria-label="Pet the cat"
      onClick={() => setPets((count) => count + 1)}>
      {pets > 0 && (
        <span key={pets} className={styles.affection}>
          <PixelMark name="heart" />
        </span>
      )}
    </button>
  );
}
