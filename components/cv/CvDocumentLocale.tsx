"use client";

import { useEffect } from "react";

export function CvDocumentLocale() {
  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.lang;
    const previousDir = root.dir;
    root.lang = "en";
    root.dir = "ltr";

    return () => {
      root.lang = previousLang;
      root.dir = previousDir;
    };
  }, []);

  return null;
}
