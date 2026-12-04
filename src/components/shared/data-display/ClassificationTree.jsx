"use client";

import { ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { bcClassificationsMappings } from "@/lib/bcClassificationsMappings";
import { useState } from "react";

const TreeNode = ({ concept, level = 0, conceptsByParent, expandedItems, toggleExpanded }) => {
  const children = conceptsByParent[concept["@id"]] || [];
  const hasChildren = children.length > 0;
  const isExpanded = expandedItems[concept["@id"]] ?? false;

  if (!hasChildren) {
    return (
      <div
        key={concept["@id"]}
        style={{ paddingLeft: `${level * 1}rem` }}
        className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground`}
      >
        <span className="h-4 w-4" />
        <span>{concept["skos:prefLabel"]}</span>
      </div>
    );
  }

  return (
    <div key={concept["@id"]}>
      <Collapsible open={isExpanded} onOpenChange={() => toggleExpanded(concept["@id"])}>
        <CollapsibleTrigger asChild>
          <button
            style={{ paddingLeft: `${level * 1}rem` }}
            className="group flex w-full items-center gap-2 rounded-md px-3 py-1 text-sm hover:bg-muted/50 transition-colors"
          >
            <ChevronRight
              className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : ""}`}
            />
            <span className="text-muted-foreground text-left">{concept["skos:prefLabel"]}</span>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-0">
          {children.map((child) => (
            <TreeNode
              key={child["@id"]}
              concept={child}
              level={level + 1}
              conceptsByParent={conceptsByParent}
              expandedItems={expandedItems}
              toggleExpanded={toggleExpanded}
            />
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export const ClassificationTree = ({ concepts = [] }) => {
  const [expandedItems, setExpandedItems] = useState({});

  const conceptsByParent = concepts.reduce((acc, concept) => {
    if (concept["skos:broader"] && concept["skos:broader"]["@id"]) {
      const parentId = concept["skos:broader"]["@id"];
      if (!acc[parentId]) {
        acc[parentId] = [];
      }
      acc[parentId].push(concept);
    }
    return acc;
  }, {});

  const topLevelConcepts = concepts.filter((concept) => !concept["skos:broader"]);

  const toggleExpanded = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mt-8 space-y-4">
      {bcClassificationsMappings.map((classification) => {
        const topConcept = topLevelConcepts.find(
          (concept) => concept["skos:prefLabel"] === classification.name
        );

        if (!topConcept) return null;

        const subConcepts = conceptsByParent[topConcept["@id"]] || [];

        const isOpen = expandedItems[topConcept["@id"]] ?? false;

        return (
          <Collapsible
            key={classification.name}
            open={isOpen}
            onOpenChange={() => toggleExpanded(topConcept["@id"])}
            className="rounded-lg border"
          >
            <CollapsibleTrigger asChild>
              <button className="flex w-full items-center gap-3 p-4 hover:bg-muted/50 transition-colors rounded-lg">
                <span
                  className={`inline-block h-4 w-4 border border-gray-300 dark:border-gray-600 ${classification.colorName}`}
                />
                <h3 className="font-semibold">{classification.name}</h3>
                <ChevronRight
                  className={`ml-auto h-4 w-4 transition-transform ${isOpen ? "rotate-90" : ""}`}
                />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-4 pb-4">
              <div className="space-y-0">
                {subConcepts.length > 0 ? (
                  subConcepts.map((concept) => (
                    <TreeNode
                      key={concept["@id"]}
                      concept={concept}
                      level={0}
                      conceptsByParent={conceptsByParent}
                      expandedItems={expandedItems}
                      toggleExpanded={toggleExpanded}
                    />
                  ))
                ) : (
                  <p className="py-1 text-sm italic text-muted-foreground">
                    Unterkategorien werden geladen...
                  </p>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
};
