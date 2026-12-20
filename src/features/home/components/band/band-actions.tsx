import BandLink, {
	type IBandAction,
} from "@/features/home/components/band/band-link";

interface IBandActionsProps {
	primary: IBandAction;
	secondary?: IBandAction;
	/** A running mock exam owns the one filled button, so these step back. */
	demoted: boolean;
}

/** The band's buttons: one filled, at most one outline next to it. */
export default function BandActions({
	primary,
	secondary,
	demoted,
}: IBandActionsProps) {
	return (
		<>
			<BandLink link={primary.link} variant={demoted ? "outline" : "primary"}>
				{primary.label}
			</BandLink>
			{secondary && !demoted && (
				<BandLink link={secondary.link} variant="outline">
					{secondary.label}
				</BandLink>
			)}
		</>
	);
}
