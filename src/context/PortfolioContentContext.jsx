import { createContext, useContext, useMemo, useState } from "react";
import * as contentData from "../data/content";
import { categories, projects } from "../data/projects";

const STORAGE_KEY = "kartik-portfolio-content";

export const defaultContent = {
  profile: { ...contentData.profile, image: "/kartik1.png" },
  skills: contentData.skills,
  education: contentData.education,
  experience: contentData.experience,
  hackathons: contentData.hackathons,
  certifications: contentData.certifications,
  currentlyBuilding: contentData.currentlyBuilding,
  team: contentData.team,
  projects,
  categories,
};

const PortfolioContentContext = createContext(null);

function readStoredContent() {
  if (typeof window === "undefined") {
    return { content: defaultContent, hasSavedContent: false, error: "" };
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { content: defaultContent, hasSavedContent: false, error: "" };
    const savedContent = JSON.parse(stored);
    if (!savedContent || typeof savedContent !== "object" || Array.isArray(savedContent)) {
      throw new Error("Saved portfolio data has an invalid format.");
    }
    return {
      content: {
        ...defaultContent,
        ...savedContent,
        profile: { ...defaultContent.profile, ...savedContent.profile },
      },
      hasSavedContent: true,
      error: "",
    };
  } catch (error) {
    console.error("Could not read saved portfolio content:", error);
    return {
      content: defaultContent,
      hasSavedContent: false,
      error: error.message || "Could not read saved portfolio content.",
    };
  }
}

export function PortfolioContentProvider({ children }) {
  const [initialState] = useState(readStoredContent);
  const [content, setContent] = useState(initialState.content);
  const [loadError, setLoadError] = useState(initialState.error);
  const [hasSavedContent, setHasSavedContent] = useState(initialState.hasSavedContent);

  const value = useMemo(() => ({
    content,
    loading: false,
    loadError,
    hasSavedContent,
    async saveContent(nextContent) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextContent));
      } catch (error) {
        const message = error.name === "QuotaExceededError"
          ? "This browser's storage is full. Remove some images or use smaller files."
          : error.message || "Could not save portfolio content in this browser.";
        throw new Error(message);
      }
      setContent(nextContent);
      setHasSavedContent(true);
      setLoadError("");
    },
    async uploadImage(file) {
      if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
      if (file.size > 1_200_000) throw new Error("Choose an image smaller than 1.2 MB for browser-only storage.");

      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Could not read this image file."));
        reader.readAsDataURL(file);
      });
    },
  }), [content, loadError, hasSavedContent]);

  return (
    <PortfolioContentContext.Provider value={value}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  const context = useContext(PortfolioContentContext);
  if (!context) throw new Error("usePortfolioContent must be used within PortfolioContentProvider.");
  return context;
}
