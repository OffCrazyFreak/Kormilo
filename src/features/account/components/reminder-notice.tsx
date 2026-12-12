interface IReminderNoticeProps {
	text: string;
}

export default function ReminderNotice({ text }: IReminderNoticeProps) {
	return (
		<p className="py-3 text-[0.95rem] leading-relaxed text-muted-foreground">
			{text}
		</p>
	);
}
