import avatarPhotoUrl from "@/lib/auth/google-photo";
import type { IViewerHint } from "@/lib/auth/viewer-hint";

interface IAccountAvatarProps {
	user: IViewerHint;
}

/** The Google photo, or the first letter of the name while there is none. */
export default function AccountAvatar({ user }: IAccountAvatarProps) {
	if (user.image) {
		return (
			<img
				src={avatarPhotoUrl(user.image)}
				alt=""
				width={96}
				height={96}
				decoding="async"
				fetchPriority="high"
				referrerPolicy="no-referrer"
				className="size-full rounded-full object-cover"
			/>
		);
	}

	return (
		<span className="text-base font-semibold" aria-hidden="true">
			{user.name.trim().charAt(0).toUpperCase() || "?"}
		</span>
	);
}
