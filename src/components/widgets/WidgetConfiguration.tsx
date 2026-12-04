import { useState } from "react";
import { Mail, ArrowRight, Users, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Step {
  number: number;
  title: string;
  description: string;
  list?: string[];
  linkText?: string;
  linkHref?: string;
}

interface CtaButton {
  text: string;
  href: string;
  icon: string;
  variant: string;
}

interface ConfigOption {
  title: string;
  icon: string;
  description: string;
  steps: Step[];
  ctaButtons: CtaButton[];
}

interface WidgetConfigurationProps {
  options: ConfigOption[];
}

const IconMap: Record<string, React.ComponentType<any>> = {
  Users,
  Settings: Users, // Using Users as fallback for Settings
  Mail,
  ArrowRight,
};

export function WidgetConfiguration({ options }: WidgetConfigurationProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpanded = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div>
      {/* Configuration Option Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 mb-8">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => toggleExpanded(index)}
            className="group flex flex-col gap-4 rounded-lg border p-8 text-left transition-all border-gray-100 bg-white hover:scale-[1.02] hover:shadow-md dark:border-gray-800 dark:bg-gray-900 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-xl font-medium">
                <Users className="h-8 w-8 text-bayern-himmelblau dark:text-bayern-lichtblau" />
                {option.title}
              </div>
              <ArrowRight
                className={`h-6 w-6 text-bayern-himmelblau transition-transform duration-200 dark:text-bayern-lichtblau ${
                  expandedIndex === index ? "rotate-90" : ""
                }`}
              />
            </div>
            <p className="text-gray-600 dark:text-gray-300">{option.description}</p>
          </button>
        ))}
      </div>

      {/* Expanded Content */}
      {expandedIndex !== null && (
        <div className="space-y-8 rounded-lg border border-bayern-himmelblau/20 bg-gray-50 p-8 dark:bg-gray-800">
          <div className="space-y-8">
            {options[expandedIndex].steps.map((step, stepIndex) => (
              <div key={stepIndex} className="flex items-start gap-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bayern-lichtblau text-lg font-medium text-white">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-bayern-royalblau font-semibold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    {step.linkText && step.linkHref ? (
                      <>
                        <a
                          href={step.linkHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline inline-flex items-center gap-1"
                        >
                          <span>{step.linkText}</span>
                          <ExternalLink className="w-3 h-3 inline" />
                        </a>
                        {step.description.includes("und erhaltet")
                          ? ` ${step.description.split("und erhaltet")[1]}`
                          : ""}
                      </>
                    ) : (
                      step.description
                    )}
                  </p>
                  {step.list && (
                    <ul className="list-inside list-disc space-y-2 text-gray-600 dark:text-gray-300">
                      {step.list.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col justify-center gap-4 ${
              options[expandedIndex].ctaButtons.length > 1
                ? "sm:flex-row"
                : ""
            }`}
          >
            {options[expandedIndex].ctaButtons.map((btn, btnIndex) => (
              <a
                key={btnIndex}
                href={btn.href}
                rel="noopener noreferrer"
                className={`w-full ${
                  options[expandedIndex].ctaButtons.length === 1
                    ? "flex justify-center md:w-auto"
                    : "md:w-auto"
                }`}
              >
                <Button
                  variant={btn.variant === "primary" ? "default" : "outline"}
                  className="w-full md:w-auto gap-2"
                >
                  {btn.icon === "Mail" && <Mail className="h-5 w-5" />}
                  {btn.icon === "ArrowRight" && <ArrowRight className="h-5 w-5" />}
                  {btn.icon === "Users" && <Users className="h-5 w-5" />}
                  {btn.text}
                </Button>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
