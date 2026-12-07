import type { IViewer } from "@/lib/auth/auth-status-context";

interface IAccountAvatarProps {
	user: IViewer;
}

/** The Google photo, or the first letter of the name while there is none. */
export default function AccountAvatar({ user }: IAccountAvatarProps) {
	if (user.image) {
		return (
			<img
				src={user.image}
				alt=""
				referrerPolicy="no-referrer"
				className="size-full object-cover"
			/>
		);
	}

	return (
		<span className="font-semibold" aria-hidden="true">
			{user.name.trim().charAt(0).toUpperCase() || "?"}
		</span>
	);
}
