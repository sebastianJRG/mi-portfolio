import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

type Common = { variant?: Variant; block?: boolean; children: ReactNode };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

function classes(variant: Variant, block: boolean | undefined, extra: string | undefined) {
  return ["btn", `btn--${variant}`, block ? "btn--block" : "", extra ?? ""].filter(Boolean).join(" ");
}

export function Button(props: AsLink | AsButton) {
  if (typeof props.href === "string") {
    const { variant = "primary", block, className, children, ...rest } = props as AsLink;
    return (
      <a className={classes(variant, block, className)} {...rest}>
        {children}
      </a>
    );
  }
  const { variant = "primary", block, className, children, ...rest } = props as AsButton;
  return (
    <button type="button" className={classes(variant, block, className)} {...rest}>
      {children}
    </button>
  );
}
