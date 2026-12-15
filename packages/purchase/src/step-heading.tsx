export function StepHeading({
  step,
  children,
}: {
  step: number;
  children: React.ReactNode;
}) {
  return (
    <h2 className="mb-6 flex items-center text-xl font-bold">
      <span className="mr-2 flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
        {step}
      </span>
      {children}
    </h2>
  );
}
