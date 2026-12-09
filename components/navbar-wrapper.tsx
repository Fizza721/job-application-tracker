"use client";

import dynamic from "next/dynamic";

const Navbar = dynamic(() => import("@/components/navbar"), {
  ssr: false,
  loading: () => <div className="h-16" />,
});

export default function NavbarWrapper() {
  return <Navbar />;
}
