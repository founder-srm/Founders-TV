import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ProfileCardProps {
	name: string;

	email: string;
}

export function ProfileCard({ name, email }: ProfileCardProps) {
	const initials = name.trim().charAt(0).toUpperCase();

	return (
		<section
			className="
                rounded-3xl sm:rounded-[32px]
                border
                border-white/10
                bg-white/[0.035]
                p-6 sm:p-12
                backdrop-blur-xl
            "
		>
			<div className="flex flex-col items-center">
				<Avatar
					className="
                        size-20 sm:size-28
                        border
                        border-white/10
                        bg-white/5
                    "
				>
					<AvatarFallback
						className="
                            bg-transparent
                            text-3xl sm:text-5xl
                            font-bold
                            text-white
                        "
					>
						{initials}
					</AvatarFallback>
				</Avatar>

				<h1
					className="
                        mt-6 text-center text-2xl break-words sm:mt-8 sm:text-4xl
                        font-bold
                        text-white
                    "
				>
					{name}
				</h1>

				<p
					className="
                        mt-3 text-center text-base break-all sm:text-lg
                        text-neutral-400
                    "
				>
					{email}
				</p>
			</div>
		</section>
	);
}
