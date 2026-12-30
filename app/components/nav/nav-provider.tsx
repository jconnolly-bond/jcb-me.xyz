"use client";

import { Fragment, PropsWithChildren } from "react";
import { create } from "zustand";

import NavMenu from "@/app/components/nav/nav-menu";

interface NavState {
  navVisible: boolean
  disabled: boolean
  toggleNav: () => void
  showNav: () => void
  hideNav: () => void
  enableNav: () => void
  disableNav: () => void
}

export const useNav = create<NavState>(set => ({
  navVisible: false,
  disabled: false,
  toggleNav: () => set(state => ({ navVisible: !state.navVisible })),
  showNav: () => set(() => ({ navVisible: true })),
  hideNav: () => set(() => ({ navVisible: false })),
  enableNav: () => set(() => ({ disabled: false })),
  disableNav: () => set(() => ({ disabled: true })),
}));

const NavProvider = ({ children }: PropsWithChildren) => {

  const { navVisible, hideNav } = useNav();

  const tryHideNav = () => {
    if (navVisible) hideNav();
  };

  return (
    <Fragment>
      <div className={navVisible ? "blur" : ""} onPointerDown={tryHideNav}>
        {children}
      </div>
      {navVisible && <NavMenu />}
    </Fragment>
  );
};

export default NavProvider;