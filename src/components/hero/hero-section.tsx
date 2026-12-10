import { Play } from "lucide-react";
import { Bangers } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const bangers = Bangers({ subsets: ["latin"], weight: "400" });

export function HeroSection() {
	return (
		<section className="relative h-[85svh] min-h-140 w-full overflow-hidden bg-background md:h-screen">
			{/* Hero Image */}
			<div className="absolute inset-0">
				<div className="absolute inset-0 md:left-auto md:w-[90%]">
					<Image
						src="/images/foundathon.jpg"
						alt="Foundathon 3.0"
						fill
						sizes="(min-width: 768px) 90vw, 100vw"
						priority
						className="object-cover object-center md:translate-x-22"
					/>
				</div>

				{/* Left Gradient (desktop) */}
				<div className="absolute inset-y-0 left-54 hidden w-[30%] bg-linear-to-r from-background via-background/90 to-transparent md:block" />

				{/* Bottom-up fade so text stays readable on small screens */}
				<div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-transparent md:hidden" />

				{/* Bottom Gradient */}
				<div className="absolute inset-x-0 bottom-0 h-52 bg-linear-to-t from-background to-transparent" />

				{/* Top Gradient */}
				<div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-background to-transparent" />

				{/* Right Fade */}
				<div className="absolute inset-y-0 right-0 hidden w-32 bg-linear-to-l from-background to-transparent md:block" />
			</div>

			{/* Content */}
			<div className="relative z-10 flex h-full items-end pb-16 md:items-center md:pb-0">
				<div className="max-w-xl px-4 sm:px-8 lg:px-14">
					<h1
						className={`${bangers.className} mb-4 text-5xl text-white sm:text-6xl md:mb-8 md:text-7xl`}
					>
						CLUB WARS
					</h1>

					<p className="mb-8 text-base leading-relaxed text-white/80 sm:text-lg md:mb-10 md:text-xl">
						Club Wars is Founders Club flagship event where all the clubs in
						the campus come together to compete in a series of challenges and
						activities.
					</p>

					<Button
						asChild
						className="h-auto gap-2 rounded-2xl bg-white px-6 py-2 text-black hover:bg-neutral-200 sm:px-8"
					>
						<Link href="/video/1fff445e-c79d-48d1-95f7-a35663dbe17e">
							<Play
								data-icon="inline-start"
								className="size-6 fill-black sm:size-9"
							/>
							<span className="text-2xl font-semibold sm:text-3xl">Play</span>
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
