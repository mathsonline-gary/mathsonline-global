import type { CSSProperties, ReactNode } from "react";
import { MenuIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@workspace/ui/components/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet";
import { cn } from "cn";

export interface HeaderImages {
  logo: { src: string; width: number; height: number };
  primary: string;
  primaryHover: string;
  secondary: string;
  secondaryHover: string;
  teacher: string;
  teacherHover: string;
}

interface HeaderProps {
  currentPath: string;
  images: HeaderImages;
  learningPlatformUrl: string;
}

const pages = [
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

const joinNow = { href: "/purchase", label: "Join Now" };

const logins = [
  { path: "/login/student", label: "Student Login" },
  { path: "/login/teacher", label: "Teacher Login" },
  { path: "/login/parent", label: "Parent Login" },
];

const linkStyle = cn(
  navigationMenuTriggerStyle(),
  "bg-transparent text-lg font-light hover:bg-transparent! hover:text-brand-blue focus:bg-transparent! data-active:bg-transparent data-active:text-brand-blue",
);

export default function Header({
  currentPath,
  images,
  learningPlatformUrl,
}: HeaderProps) {
  const audiences = [
    {
      href: "/elementary-school",
      label: "Primary",
      image: images.primary,
      hoverImage: images.primaryHover,
    },
    {
      href: "/high-school",
      label: "Secondary",
      image: images.secondary,
      hoverImage: images.secondaryHover,
    },
    {
      href: "/for-teachers",
      label: "For Teachers",
      image: images.teacher,
      hoverImage: images.teacherHover,
    },
  ];
  const isCurrent = (href: string) => currentPath === href;

  return (
    <header className="sticky top-0 z-40 bg-background shadow">
      <div className="section-container">
        <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between py-2 lg:py-3">
          <a href="/" aria-label="MathsOnline home">
            <img
              {...images.logo}
              alt="MathsOnline"
              className="h-14 w-auto lg:h-18"
            />
          </a>

          <NavigationMenu align="end" className="hidden lg:flex">
            <NavigationMenuList className="gap-4">
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(linkStyle, "[&>svg]:hidden")}
                >
                  Who is it for?
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-120 grid-cols-3 gap-2 p-4">
                    {audiences.map((audience) => (
                      <li key={audience.href}>
                        <NavigationMenuLink
                          href={audience.href}
                          active={isCurrent(audience.href)}
                          className="group/audience flex-col items-start text-lg font-medium hover:bg-transparent data-active:text-brand-blue"
                        >
                          <span
                            aria-hidden="true"
                            className="block size-36 bg-(image:--image) bg-cover bg-center transition duration-300 group-hover/audience:bg-(image:--hover-image)"
                            style={
                              {
                                "--image": `url('${audience.image}')`,
                                "--hover-image": `url('${audience.hoverImage}')`,
                              } as CSSProperties
                            }
                          />
                          {audience.label}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {pages.map((page) => (
                <NavigationMenuItem key={page.href}>
                  <NavigationMenuLink
                    href={page.href}
                    active={isCurrent(page.href)}
                    className={linkStyle}
                  >
                    {page.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}

              <NavigationMenuItem>
                <NavigationMenuLink
                  href={joinNow.href}
                  active={isCurrent(joinNow.href)}
                  className={cn(linkStyle, "font-bold")}
                >
                  {joinNow.label}
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(linkStyle, "font-bold [&>svg]:hidden")}
                >
                  Login
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex w-64 flex-col px-6 py-2">
                    {logins.map((login) => (
                      <li
                        key={login.path}
                        className="border-b border-border last:border-b-0"
                      >
                        <NavigationMenuLink
                          href={`${learningPlatformUrl}${login.path}`}
                          className="rounded-none px-0 py-4 text-lg hover:bg-transparent hover:text-brand-blue"
                        >
                          {login.label}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon className="size-7" />
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Main" className="flex flex-col text-lg">
                <MobileGroup label="Who is it for?">
                  {audiences.map((audience) => (
                    <MobileLink
                      key={audience.href}
                      href={audience.href}
                      current={isCurrent(audience.href)}
                      nested
                    >
                      {audience.label}
                    </MobileLink>
                  ))}
                </MobileGroup>
                {pages.map((page) => (
                  <MobileLink
                    key={page.href}
                    href={page.href}
                    current={isCurrent(page.href)}
                  >
                    {page.label}
                  </MobileLink>
                ))}
                <MobileLink
                  href={joinNow.href}
                  current={isCurrent(joinNow.href)}
                  className="font-bold"
                >
                  {joinNow.label}
                </MobileLink>
                <MobileGroup label="Login" className="font-bold">
                  {logins.map((login) => (
                    <MobileLink
                      key={login.path}
                      href={`${learningPlatformUrl}${login.path}`}
                      nested
                    >
                      {login.label}
                    </MobileLink>
                  ))}
                </MobileGroup>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function MobileGroup({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-border">
      <p className={cn("px-6 pt-4 pb-2", className)}>{label}</p>
      <div className="flex flex-col bg-muted/50">{children}</div>
    </div>
  );
}

function MobileLink({
  href,
  current = false,
  nested = false,
  className,
  children,
}: {
  href: string;
  current?: boolean;
  nested?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "block border-b border-border py-4 hover:text-brand-blue aria-[current=page]:text-brand-blue",
        nested ? "px-10 py-3 last:border-b-0" : "px-6",
        className,
      )}
    >
      {children}
    </a>
  );
}
