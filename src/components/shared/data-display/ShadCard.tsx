import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ShadCardProps {
  title?: string;
  subtitle?: string;
  className?: string;
  id?: string;
  children: React.ReactNode;
}

export const ShadCard = ({ title, subtitle, className, id, children }: ShadCardProps) => (
  <Card className={className} id={id}>
    {title || subtitle ?
      <CardHeader>
        {title && <CardTitle className="mb-0! text-lg">{title}</CardTitle>}
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>
    : null}
    <CardContent>{children}</CardContent>
  </Card>
);
