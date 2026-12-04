import { useState } from "react";
import { ChevronDown, Settings, Users, ClipboardCheck, RefreshCcw, CheckCircle, Wrench } from "lucide-react";
import { datenpflegeStrategieAccordionContent } from "@/data/datenpflege-strategie-accordion";

const iconMap: { [key: string]: any } = {
  Settings,
  Users,
  ClipboardCheck,
  RefreshCcw,
  CheckCircle,
  Wrench,
};

export function DatenpflegeStrategieAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const renderSection = (section: any, sectionIdx?: number) => {
    switch (section.type) {
      case "intro":
        return (
          <p key={`${section.type}-intro`} className="font-medium mb-6">
            {section.content}
          </p>
        );

      case "checklist":
        return (
          <ul key={`${section.type}-${Math.random()}`} className="space-y-3 mb-6 pl-2">
            {section.items?.map((item: any, idx: number) => {
              if (item.type === "text-with-links") {
                const parts = item.text.split(/(\{\{link\d+\}\})/);
                return (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 h-5 w-5 shrink-0 text-green-500">✓</span>
                    <div>
                      {parts.map((part: string, i: number) => {
                        const match = part.match(/\{\{(link\d+)\}\}/);
                        if (match) {
                          const linkKey = match[1];
                          const link = item.links[linkKey];
                          return (
                            <a key={i} href={link.url} className="text-blue-600 dark:text-blue-400 hover:underline">
                              {link.text}
                            </a>
                          );
                        }
                        return <span key={i}>{part}</span>;
                      })}
                    </div>
                  </li>
                );
              }
              return (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 h-5 w-5 shrink-0 text-green-500">✓</span>
                  <div>{item.text}</div>
                </li>
              );
            })}
          </ul>
        );

      case "arrow-list":
        return (
          <ul key={`${section.type}-${Math.random()}`} className="space-y-3 mb-6 pl-2">
            {section.items?.map((item: any, idx: number) => {
              if (item.type === "text-with-links") {
                const parts = item.text.split(/(\{\{link\d+\}\})/);
                return (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 h-5 w-5 shrink-0">→</span>
                    <div>
                      {parts.map((part: string, i: number) => {
                        const match = part.match(/\{\{(link\d+)\}\}/);
                        if (match) {
                          const linkKey = match[1];
                          const link = item.links[linkKey];
                          return (
                            <a key={i} href={link.url} className="text-blue-600 dark:text-blue-400 hover:underline">
                              {link.text}
                            </a>
                          );
                        }
                        return <span key={i}>{part}</span>;
                      })}
                    </div>
                  </li>
                );
              }
              if (item.hasSubItems) {
                return (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 h-5 w-5 shrink-0">→</span>
                    <div>
                      <div>{item.text}</div>
                      {item.subItems && (
                        <ul className="mt-4 space-y-2 ml-6">
                          {item.subItems.map((subItem: string, subIdx: number) => (
                            <li key={subIdx} className="relative before:absolute before:-left-4 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gray-400 text-sm">
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              }
              return (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 h-5 w-5 shrink-0">→</span>
                  <div>{item.text}</div>
                </li>
              );
            })}
          </ul>
        );

      case "section":
        return (
          <div key={`section-${section.title}`} className="mb-8">
            <h4 className="font-semibold mb-4">{section.title}</h4>
            <ul className="space-y-3 pl-2">
              {section.items?.map((item: any, idx: number) => {
                if (item.type === "text-with-links") {
                  const parts = item.text.split(/(\{\{link\d+\}\})/);
                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 h-5 w-5 shrink-0">→</span>
                      <div>
                        {parts.map((part: string, i: number) => {
                          const match = part.match(/\{\{(link\d+)\}\}/);
                          if (match) {
                            const linkKey = match[1];
                            const link = item.links[linkKey];
                            return (
                              <a key={i} href={link.url} className="text-blue-600 dark:text-blue-400 hover:underline">
                                {link.text}
                              </a>
                            );
                          }
                          return <span key={i}>{part}</span>;
                        })}
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 h-5 w-5 shrink-0">→</span>
                    <div>{item.text}</div>
                  </li>
                );
              })}
            </ul>
          </div>
        );

      case "subsection-title":
        if (section.linkText && section.url) {
          const parts = section.title.split(section.linkText);
          return (
            <h4 key={section.title} className={`font-semibold mb-6 ${sectionIdx !== 0 ? "mt-8" : ""}`}>
              {parts[0]}
              <a href={section.url} className="text-blue-600 dark:text-blue-400 hover:underline">
                {section.linkText}
              </a>
              {parts[1] && parts[1]}
            </h4>
          );
        }
        return (
          <h4 key={section.title} className={`font-semibold mb-6 ${sectionIdx !== 0 ? "mt-8" : ""}`}>
            {section.title}
          </h4>
        );

      case "text":
        return (
          <p key={`text-${Math.random()}`} className="mb-6 text-gray-700 dark:text-gray-300">
            {section.content}
          </p>
        );

      case "text-bold":
        return (
          <div key={`text-bold-${Math.random()}`} className="mb-6 p-4 rounded-sm bg-gray-100 dark:bg-gray-800">
            <p className="font-semibold mb-2">Tipp:</p>
            <p className="text-gray-700 dark:text-gray-300">{section.content}</p>
          </div>
        );

      case "link":
        return (
          <div key={`link-${Math.random()}`} className="mb-6 flex items-start gap-2">
            <span className="mt-1 text-gray-400">→</span>
            <a href={section.url} className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
              {section.text}
            </a>
          </div>
        );

      case "questions-section":
        return (
          <div key={section.title} className="mb-8">
            <h4 className="font-semibold mb-4">{section.title}</h4>
            <ul className="space-y-3 list-disc pl-6">
              {section.items?.map((item: any, idx: number) => (
                <li key={idx} className="text-gray-700 dark:text-gray-300">
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      {datenpflegeStrategieAccordionContent.map((item) => {
        const IconComponent = iconMap[item.icon];
        return (
          <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              className="w-full flex items-start justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left group"
            >
              <div className="flex-1 flex gap-4">
                {IconComponent && (
                  <IconComponent
                    size={24}
                    className="hidden sm:block mt-1 shrink-0 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.subtitle}</p>
                </div>
              </div>
              <ChevronDown
                size={24}
                className={`ml-4 shrink-0 text-gray-400 transition-transform duration-200 ${openId === item.id ? "rotate-180" : ""}`}
              />
            </button>

            {openId === item.id && (
              <div className="px-6 pt-6 pb-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30">
                <div className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {item.sections?.map((section: any, idx: number) => (
                    <div key={idx}>{renderSection(section, idx)}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
