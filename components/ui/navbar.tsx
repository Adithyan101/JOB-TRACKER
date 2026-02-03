import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./button";
import { getSession } from "@/lib/auth";
import { Avatar, AvatarFallback } from "./avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";

export default async function Navbar() {
  const session = await getSession();

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between">
        <Link
          href={"/"}
          className="flex items-center gap-2 text-xl font-semibold text-primary"
        >
          <Briefcase />
          Job Tracker
        </Link>
        <div>
          {session?.user ? (
            <>
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className="text-gray-700 hover:text-black"
                >
                  Dashboard
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full cursor-pointer hover:bg-gray-100"
                  >
                    <Avatar className="h-8 w-8 bg-gray-900 flex items-center justify-center">
                      <AvatarFallback className="text-black bg-pink-600 text-sm font-semibold">
                        {session.user.name[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-56 rounded-lg border border-gray-200 bg-white p-2 shadow-md"
                >
                  <DropdownMenuLabel className="px-2 py-2 font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-semibold text-black">
                        {session.user.name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {session.user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>

                  {/* <DropdownMenuSeparator />
    <DropdownMenuItem className="cursor-pointer text-sm text-black hover:bg-gray-100 rounded-md px-2 py-2">
      Sign out
    </DropdownMenuItem> */}
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href={"/sign-in"}>
                <Button
                  variant="ghost"
                  className="text-gray-800 hover:text-gray-600 cursor-pointer"
                >
                  Log In
                </Button>
              </Link>
              <Link href={"/sign-up"}>
                <Button className="text-gray-100 hover:text-gray-300 cursor-pointer">
                  Start for free
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

//1.45
