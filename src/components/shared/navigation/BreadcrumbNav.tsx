interface BreadcrumbNavProps {
  pathname: string;
}

function generateBreadcrumbs(path: string) {
  const segments = path.split("/").filter(Boolean);
  
  if (segments.length === 0) {
    return [];
  }
  const breadcrumbs: Array<{ label: string; href: string }> = [];

  let currentPath = "";
  for (let i = 0; i < segments.length; i++) {
    currentPath += `/${segments[i]}`;

    if (i < segments.length - 1) {
      const label = segments[i]
        .replace(/-/g, " ")
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      breadcrumbs.push({ label, href: currentPath });
    } else {
      const label = segments[i]
        .replace(/-/g, " ")
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      breadcrumbs.push({ label, href: "#" });
    }
  }

  return breadcrumbs;
}

export function BreadcrumbNav({ pathname }: BreadcrumbNavProps) {
  const breadcrumbs = generateBreadcrumbs(pathname);

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="hidden sm:flex">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {breadcrumbs.map((item, index) => (
          <li key={index} className="flex items-center gap-1.5">
            {index > 0 && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevron-right h-3.5 w-3.5"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            )}
            {index === breadcrumbs.length - 1 ?
              <span role="link" aria-disabled="true" aria-current="page" className="font-normal text-foreground">
                {item.label}
              </span>
            : <a href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </a>
            }
          </li>
        ))}
      </ol>
    </nav>
  );
}
