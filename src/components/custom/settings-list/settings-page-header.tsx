import SettingsTabs from "@/components/custom/settings-list/settings-tabs";

interface ISettingsPageHeaderProps {
	title: string;
	lede: string;
}

/** The top of Preference and Postavke: the title, one line about the page and the switch to the other page. */
export default function SettingsPageHeader({
	title,
	lede,
}: ISettingsPageHeaderProps) {
	return (
		<header className="max-w-[40rem]">
			<h1 className="font-serif text-3xl leading-tight">{title}</h1>
			<p className="mt-1 text-[0.95rem] text-muted-foreground">{lede}</p>

			<div className="mt-4">
				<SettingsTabs />
			</div>
		</header>
	);
}
