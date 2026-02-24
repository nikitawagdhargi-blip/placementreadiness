import { AppLayout } from "@/components/layout";
import { Button, Input, Card, Badge, PromptBox, EmptyState, ErrorState } from "@/components/ui";

export default function Home() {
  return (
    <AppLayout
      currentStep={1}
      totalSteps={5}
      status="in-progress"
      headline="Design System Foundation"
      subtext="A calm, intentional, and coherent design system for the Job Notification App."
      primary={
        <div className="space-y-10">
          {/* Component Showcase */}
          <Card header={<h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold">Button Variants</h3>}>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="ghost">Ghost Button</Button>
            </div>
          </Card>

          <Card header={<h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold">Form Elements</h3>}>
            <div className="space-y-4">
              <Input 
                label="Email Address" 
                placeholder="Enter your email" 
                helperText="We'll never share your email with anyone."
              />
              <Input 
                label="Password" 
                type="password" 
                placeholder="Enter your password"
                error="Password must be at least 8 characters"
              />
            </div>
          </Card>

          <Card header={<h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold">Status Badges</h3>}>
            <div className="flex flex-wrap gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="muted">Muted</Badge>
            </div>
          </Card>

          <Card header={<h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold">States</h3>}>
            <div className="space-y-6">
              <EmptyState
                title="No notifications yet"
                description="Set up your first job alert to start receiving notifications about relevant opportunities."
                actionLabel="Create Alert"
                onAction={() => {}}
                secondaryActionLabel="Learn More"
                onSecondaryAction={() => {}}
              />
              <ErrorState
                title="Unable to load data"
                description="We encountered an error while fetching your notifications. Please check your connection and try again."
                actionLabel="Retry"
                onAction={() => {}}
              />
            </div>
          </Card>
        </div>
      }
      secondary={
        <div className="space-y-6">
          <div>
            <h3 className="mb-3 font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--foreground)]">
              About This Step
            </h3>
            <p className="text-[var(--foreground-secondary)] leading-relaxed">
              This design system establishes the visual foundation for the Job Notification App. 
              Every component follows strict rules for consistency and coherence.
            </p>
          </div>

          <PromptBox
            label="Copy Component"
            prompt={`import { Button } from "@/components/ui";

<Button variant="primary">
  Click Me
</Button>`}
          />

          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--background-elevated)] p-5">
            <h4 className="mb-3 font-medium text-[var(--foreground)]">Design Principles</h4>
            <ul className="space-y-2 text-sm text-[var(--foreground-secondary)]">
              <li className="flex items-start gap-2">
                <span className="text-[var(--accent)]">•</span>
                Calm, intentional, coherent
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--accent)]">•</span>
                Maximum 4 colors
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--accent)]">•</span>
                Spacing: 8, 16, 24, 40, 64px
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--accent)]">•</span>
                No gradients, no glassmorphism
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[var(--accent)]">•</span>
                Transitions: 150-200ms ease-in-out
              </li>
            </ul>
          </div>
        </div>
      }
      footerItems={[
        { label: "UI Built", checked: true },
        { label: "Logic Working", checked: false },
        { label: "Test Passed", checked: false },
        { label: "Deployed", checked: false },
      ]}
    />
  );
}
