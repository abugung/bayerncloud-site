"use client";

import { ClassificationTree } from "./ClassificationTree";
import { useState, useEffect } from "react";

export const BCSubclassifications = () => {
  const [concepts, setConcepts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadConcepts = async () => {
      try {
        setIsLoading(true);
        // Try to fetch from astro-bayern-cloud API first
        const response = await fetch(`/api/loadBctConcepts.json`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        setConcepts(data || []);
      } catch (err) {
        setError("Kategorien konnten nicht geladen werden. Es werden nur die Hauptkategorien angezeigt.");
        setConcepts([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadConcepts();
  }, []);

  if (isLoading) return <div className="py-4 text-muted-foreground">Kategorien werden geladen...</div>;
  if (error) return <div className="py-4 text-red-600">Fehler beim Laden: {error}</div>;

  return <ClassificationTree concepts={concepts} />;
};
