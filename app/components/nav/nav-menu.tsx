"use client";

import Link from "next/link";

import { useNav } from "@/app/components/nav/nav-provider";
import { useEffect } from "react";

interface Props {
  /** Error message as a result of react-error-boundary error */
  error?: unknown,
  /** Function provided by react-error-boundary if used as fallback */
  resetErrorBoundary?: () => void,
}

const NavMenu = ({ error, resetErrorBoundary }: Props) => {

  const { hideNav, enableNav, disableNav } = useNav();

  useEffect(() => {
    // Disable/Enable normal navigation logic when showing this as an error fallback
    if (error) disableNav();
    return () => enableNav();
  }, [error, enableNav, disableNav]);

  const reset = () => {
    if (resetErrorBoundary) resetErrorBoundary();
    hideNav();
  };

  const hardNavigate = (href: string) => () => {
    window.location.href = href;
  };

  return (
    <div
      className={`
        prose 
        prose-standard 
        absolute 
        top-[20%] 
        justify-self-center 
        justify-items-center 
        bg-background
        rounded
        border
        border-secondary
        p-15
        pr-20
        pb-18
    `}
    >
      <ul>
        <li><Link className="text-foreground text-xl" href="/" onClick={reset}>home</Link></li>
        <li><Link className="text-foreground text-xl" href="/projects" onClick={reset}>projects</Link></li>
        <li><Link className="text-foreground text-xl" href="/cv" onClick={reset}>cv</Link></li>
        <li><a className="text-foreground text-xl cursor-pointer" onClick={hardNavigate("/github")}>github</a></li>
        <li><a className="text-foreground text-xl cursor-pointer" onClick={hardNavigate("/linkedin")}>linkedin</a></li>
      </ul>
    </div>
  );
};

export default NavMenu;