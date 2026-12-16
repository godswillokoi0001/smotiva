import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent as ReactMouseEvent,
  ReactNode,
} from "react";
import { Link, isExternalHref } from "../../lib/router";
import { cn } from "../../lib/utils";

/**
 * One button system for the whole site.
 *
 * - Add a new look in `variants` or a new size in `size` below.
 * - Links (internal or external) stay anchors; actions stay <button>.
 * - `loading` disables the action and shows a spinner until the caller
 *   receives confirmation from its request.
 */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl font-lufga text-base font-semibold leading-7 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white shadow-effect-shadow-small hover:bg-brand/90",
        secondary:
          "bg-coral text-white shadow-effect-shadow-small hover:bg-coral/90",
        outline:
          "border-[1.5px] border-ink text-ink shadow-effect-shadow-small hover:bg-ink/5",
        ghost: "text-ink hover:bg-ink/5",
        text: "font-medium underline-offset-4 hover:opacity-70",
        destructive:
          "bg-coral text-white shadow-effect-shadow-small hover:bg-coral/90 focus-visible:ring-coral",
      },
      size: {
        sm: "h-11 px-5 text-sm leading-6",
        md: "h-[60px] px-7",
        lg: "h-[63px] px-7",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ButtonBaseProps = Omit<ButtonVariantProps, "fullWidth"> & {
  fullWidth?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  children?: ReactNode;
  disabled?: boolean;
};

type ButtonElementProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "disabled"> & {
    href?: undefined;
  };

type ButtonLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href"> & {
    href: string;
    replace?: boolean;
  };

export type ButtonProps = ButtonElementProps | ButtonLinkProps;

export const Button = (props: ButtonProps): JSX.Element => {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    loading = false,
    loadingLabel,
    icon,
    iconPosition = "start",
    children,
    className,
    disabled = false,
    ...restProps
  } = props;

  const isDisabled = disabled || loading;
  const isText = variant === "text";
  const classes = cn(
    buttonVariants({
      variant,
      size: isText ? undefined : size,
      fullWidth,
    }),
    isText && "h-auto p-0 shadow-none",
    className,
  );

  const content = (
    <>
      {loading ? (
        <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
      ) : icon && iconPosition === "start" ? (
        icon
      ) : null}
      {children ? (
        <span>{loading && loadingLabel ? loadingLabel : children}</span>
      ) : null}
      {!loading && icon && iconPosition === "end" ? icon : null}
    </>
  );

  if (typeof props.href === "string") {
    const { href, replace, target, rel, onClick, ...anchorProps } = restProps as Omit<
      ButtonLinkProps,
      | "variant"
      | "size"
      | "fullWidth"
      | "loading"
      | "loadingLabel"
      | "icon"
      | "iconPosition"
      | "children"
      | "className"
      | "disabled"
    >;
    const external = isExternalHref(href);
    const opensNewTab = target === "_blank" || (external && /^https?:\/\//i.test(href));

    const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
      if (isDisabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    if (external) {
      return (
        <a
          {...anchorProps}
          className={classes}
          href={href}
          target={opensNewTab ? "_blank" : target}
          rel={opensNewTab ? (rel ?? "noopener noreferrer") : rel}
          aria-disabled={isDisabled || undefined}
          aria-busy={loading || undefined}
          tabIndex={isDisabled ? -1 : anchorProps.tabIndex}
          onClick={handleClick}
        >
          {content}
          {opensNewTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>
      );
    }

    return (
      <Link
        {...anchorProps}
        className={classes}
        href={href}
        replace={replace}
        target={target}
        rel={rel}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : anchorProps.tabIndex}
        onClick={handleClick}
      >
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = restProps as Omit<
    ButtonElementProps,
    | "variant"
    | "size"
    | "fullWidth"
    | "loading"
    | "loadingLabel"
    | "icon"
    | "iconPosition"
    | "children"
    | "className"
    | "disabled"
  >;

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
    >
      {content}
    </button>
  );
};
