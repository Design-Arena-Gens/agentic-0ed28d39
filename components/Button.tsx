import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "ghost";
};

export default function Button({
  className,
  variant = "solid",
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "btn",
        variant === "solid" ? "btn-solid" : "btn-ghost",
        className ?? ""
      ].join(" ")}
      {...props}
    />
  );
}

