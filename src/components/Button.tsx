type Variant = "gold" | "line" | "fg" | "ink" | "cream";
type Icon = "up" | "down" | "none";

type Common = {
  children: string;
  variant?: Variant;
  size?: "sm" | "md";
  icon?: Icon;
  className?: string;
};

type AsLink = Common & { href: string; external?: boolean; onClick?: () => void };
type AsButton = Common & { href?: undefined; onClick?: () => void; type?: "button" | "submit" };

function Arrow({ dir, className }: { dir: Exclude<Icon, "none">; className: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      {dir === "up" ? (
        <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function Inner({ children, icon }: { children: string; icon: Icon }) {
  return (
    <>
      <span className="btn__label">
        <span className="btn__roll" data-text={children}>
          {children}
        </span>
      </span>
      {icon !== "none" && (
        <span className={`btn__icon btn__icon--${icon}`} aria-hidden="true">
          <Arrow dir={icon} className="btn__arrow" />
          <Arrow dir={icon} className="btn__arrow btn__arrow--next" />
        </span>
      )}
    </>
  );
}

/**
 * Gallery-style button: a framed pill with spaced small caps, a rolling label
 * and an arrow disc. The gold variant adds a brushed-metal fill and a sheen sweep.
 */
export function Button(props: AsLink | AsButton) {
  const { children, variant = "gold", size = "md", className = "" } = props;
  const icon: Icon = props.icon ?? (props.href?.startsWith("#") ? "down" : "up");
  const cls = `btn btn--${variant} btn--${size} ${icon === "none" ? "btn--plain" : ""} ${className}`;

  if (props.href !== undefined) {
    const ext = props.external ?? /^https?:/.test(props.href);
    return (
      <a className={cls} href={props.href} onClick={props.onClick} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  }
  return (
    <button className={cls} type={props.type ?? "button"} onClick={props.onClick}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
