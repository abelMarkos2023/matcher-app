import Image from "next/image";
import { Button } from "@heroui/react";
import { ThemeToggle } from "@/components/ThemeToggler";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {/* <ThemeToggle /> */}
      <h1 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        Welcome to HeroUI with Next.js!
      </h1>

      <p className="mt-2 text-zinc-700 dark:text-zinc-300">
        Get started by editing <code className="rounded-md bg-zinc-200 p-1 dark:bg-zinc-800">src/app/page.tsx</code>
      </p>
      <Link href="/members">
        <Button variant="primary" className="mt-4">
          Go to Members Page
        </Button>
      </Link>
    </div>
  );
}
