import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { Link, NavLink, useNavigate } from "react-router-dom";

import Brand from "@components/Brand";
import { Button } from "@components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@components/ui/sheet";

const GUEST = [
  ["/login", "Log in"],
  ["/register", "Register"],
];
const USER = [
  ["/", "Menu"],
  ["/cart", "Cart"],
  ["/orders", "Your orders"],
];
const ADMIN = [
  ["/manage-food-items", "Manage menu"],
  ["/all-orders-admin", "All orders"],
];

/** The page you're on is a tinted column of the header. */
const TAB =
  "flex items-center whitespace-nowrap border-x border-transparent px-2 lg:px-4 font-medium -outline-offset-4 hover:bg-secondary aria-[current=page]:border-border aria-[current=page]:bg-secondary";
const ROW =
  "block w-full border-b px-6 py-3.5 text-left font-medium -outline-offset-4 hover:bg-secondary aria-[current=page]:bg-secondary";

export default function Navbar() {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");
  const isAdmin = JSON.parse(localStorage.getItem("userData"))?.is_admin;
  const links = isAuthenticated ? [...USER, ...(isAdmin ? ADMIN : [])] : GUEST;

  const handleSignOut = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="flex h-[72px] items-center justify-between border-b-2 border-foreground bg-background px-5 md:px-8">
      <Link to="/">
        <Brand />
      </Link>
      <nav className="ml-4 flex flex-1 lg:ml-7 self-stretch text-base max-md:hidden">
        {links.map(([to, name]) => (
          <NavLink key={to} to={to} end className={TAB}>
            {name}
          </NavLink>
        ))}
        {isAuthenticated && (
          <Button variant="ghost" size="sm" className="-mr-3.5 ml-auto self-center text-base text-destructive" onClick={handleSignOut}>
            Log out
          </Button>
        )}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="h-11 w-11 md:hidden" aria-label="Open navigation">
            <HamburgerMenuIcon className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="p-0">
          <SheetTitle className="flex h-[70px] items-center px-6 text-[22px] font-medium">Pages</SheetTitle>
          <SheetDescription className="sr-only">Everything in BillPlease</SheetDescription>
          <nav className="border-t text-lg">
            {links.map(([to, name]) => (
              <SheetClose key={to} asChild>
                <NavLink to={to} end className={ROW}>
                  {name}
                </NavLink>
              </SheetClose>
            ))}
            {isAuthenticated && (
              <SheetClose asChild>
                <button type="button" className={`${ROW} text-destructive`} onClick={handleSignOut}>
                  Log out
                </button>
              </SheetClose>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
