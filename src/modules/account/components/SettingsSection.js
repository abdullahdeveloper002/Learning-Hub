import { Card, CardHeader } from "@/shared/components/ui/card";

// One card of the Settings page. A link to #<id> scrolls to it.
export default function SettingsSection({ id, title, description, action, className = "", children }) {
  return (
    <Card id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 ${className}`}>
      <CardHeader id={`${id}-title`} title={title} description={description} action={action} />
      {children}
    </Card>
  );
}
