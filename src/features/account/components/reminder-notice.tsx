import type { ReactNode } from "react";

interface IReminderNoticeProps {
	text: ReactNode;
}

export default function ReminderNotice({ text }: IReminderNoticeProps) {
	return (
		<p className="py-3 text-[0.95rem] leading-relaxed text-muted-foreground">
			{text}
		</p>
	);
}
