import Button from "./Button";

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      {Icon && (
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary-50">
          <Icon size={36} className="text-primary-400" aria-hidden="true" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-navy mb-1.5">{title}</h3>
      {description && <p className="text-sm text-navy-400 max-w-sm mb-6">{description}</p>}
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
