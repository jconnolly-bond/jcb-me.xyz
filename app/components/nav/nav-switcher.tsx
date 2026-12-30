"use client";

import { TableOfContents } from "lucide-react";
import { useNav } from "@/app/components/nav/nav-provider";

interface Props {
  /** Classname for styling NavSwitcher container div */
  className?: string;
}

const NavSwitcher = ({ className }: Props) => {

  const { toggleNav, disabled } = useNav();

  if (disabled) return;

  return (
    <div className={className}>
      <button onClick={toggleNav} className="cursor-pointer w-8 h-8 rounded-sm bg-background border border-foreground p-0.5">
        <TableOfContents className="w-5 h-5 m-auto" />
        <span className="sr-only">Toggle navigation</span>
      </button>
    </div>
  );
};


export default NavSwitcher;