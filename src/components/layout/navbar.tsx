import { UserCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
	{ href: "/", label: "Home" },
	{ href: "/collections", label: "Collections" },
];

export function Navbar() {
	return (
		<header className="absolute top-0 left-0 z-50 w-full">
			<nav className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:h-18 sm:px-8 lg:px-14">
				{/* Left Side */}
				<div className="flex items-center gap-6 sm:gap-12">
					<Link
						href="/"
						aria-label="Founders TV home"
						className="flex shrink-0 items-center"
					>
						<Image
							src="/FCLogo.svg"
							alt="Founders Club"
							width={22}
							height={22}
						/>
					</Link>

					<div className="flex items-center gap-5 sm:gap-10">
						{navLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className="text-base font-semibold text-white transition-opacity hover:opacity-75 sm:text-lg"
							>
								{link.label}
							</Link>
						))}
					</div>
				</div>

				{/* Right Side */}
				<Link
					href="/profile"
					aria-label="Profile"
					className="rounded-full text-white transition-opacity hover:opacity-80"
				>
					<UserCircle2 className="size-9 sm:size-12" strokeWidth={1.75} />
				</Link>
			</nav>
		</header>
	);
}
