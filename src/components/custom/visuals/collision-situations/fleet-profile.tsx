import { useId } from "react";

interface IFleetProfileProps {
	variant: "sail" | "fish" | "tug";
	label: string;
}

export default function FleetProfile({ variant, label }: IFleetProfileProps) {
	const sky = useId();
	const tug = variant === "tug",
		fish = variant === "fish";
	return (
		<svg
			viewBox="0 0 360 200"
			role="img"
			aria-label={label}
			className="w-full rounded-xl"
		>
			<defs>
				<linearGradient id={sky} x2="0" y2="1">
					<stop stopColor="#69bbe9" />
					<stop offset=".76" stopColor="#ffe7bc" />
					<stop offset=".77" stopColor="#14879b" />
					<stop offset="1" stopColor="#0d4c67" />
				</linearGradient>
			</defs>
			<rect width="360" height="200" fill={`url(#${sky})`} />
			<path
				fill="#61959b"
				d="M0 130L43 110L73 119L160 148L288 136L354 105L360 106V154H0Z"
			/>
			<path
				fill="#357e90"
				d="M0 141Q47 125 93 147L180 154H0M234 154Q298 124 360 133V154Z"
			/>
			{tug && (
				<g>
					<path d="M12 134H155L145 159H20Z" fill="#152e3e" />
					<path
						d="M155 134Q175 149 210 138"
						stroke="#573823"
						strokeWidth="2"
						fill="none"
					/>
					{["#b44324", "#126871", "#c48933"].map((color, i) => (
						<g key={color} transform={`translate(${21 + 42 * i} 111)`}>
							<rect width="40" height="23" fill={color} />
							<path
								d="M6 3v17M12 3v17M18 3v17M24 3v17M30 3v17M36 3v17"
								stroke="white"
								opacity=".32"
							/>
						</g>
					))}
				</g>
			)}
			<g transform={tug ? "translate(188 37) scale(.76)" : "translate(71 0)"}>
				<path
					d="M10 129Q128 140 217 122L195 155L81 159L19 152Z"
					fill={fish ? "#114c65" : tug ? "#b84127" : "#faf7de"}
				/>
				<path d="M14 143H205L201 149H17Z" fill={fish ? "#eeaf45" : "#213e4c"} />
				<path
					d="M12 127H76V119M154 129L211 119V109L155 117Z"
					fill="none"
					stroke="#2a4450"
					strokeWidth="1.5"
				/>
				{variant === "sail" ? (
					<g>
						<path
							d="M115 131V11L203 126M115 11L24 128"
							stroke="#354655"
							strokeWidth="2"
							fill="none"
						/>
						<path
							d="M110 20Q80 49 30 100H110ZM121 29L190 111L124 103Z"
							fill="#fffdf3"
						/>
						<path
							d="M53 88H110M125 94L176 100"
							stroke="#e69f56"
							strokeWidth="4"
						/>
						<path d="M67 130L85 114H144L162 130" fill="#efe9d8" />
						<path d="M84 124L89 118H137L145 124Z" fill="#113952" />
					</g>
				) : (
					<g>
						<path d="M90 135V84H165V132" fill="#fff5da" />
						<path d="M87 89H168V105H87Z" fill="#123545" />
						<path
							d="M105 88V106M127 88V106M150 88V106"
							stroke="#fff4d8"
							strokeWidth="3"
						/>
						<path
							d="M81 83H172M137 83V38M121 55H152"
							stroke="#33444e"
							strokeWidth="4"
						/>
						<circle
							cx="110"
							cy="118"
							r="8"
							fill="none"
							stroke="#eb5924"
							strokeWidth="4"
						/>
						{fish ? (
							<g>
								<path
									d="M47 132V63L-2 86M40 130L0 86V119M47 63L82 130"
									stroke="#8c572d"
									fill="none"
									strokeWidth="3"
								/>
								<path
									d="M-9 114Q-54 157-19 159Q15 161 2 114Z"
									fill="#315959"
									opacity=".87"
								/>
								<path
									d="M-20 142L4 149M-17 133L4 140M-9 121L-13 157"
									stroke="#86c5ac"
									fill="none"
								/>
								<path d="M126 11H148L126 37H148Z" fill="#14171b" />
							</g>
						) : (
							<g>
								<path d="M63 130V75H80V130" fill="#272f31" />
								<path d="M63 87H80" stroke="#d57b32" strokeWidth="10" />
								{[35, 70, 105, 140, 175].map((x) => (
									<circle
										key={x}
										cx={x}
										cy="141"
										r="9"
										stroke="#202832"
										strokeWidth="6"
										fill="none"
									/>
								))}
							</g>
						)}
					</g>
				)}
			</g>
			<path d="M0 157H360V200H0" fill="#116e83" opacity=".66" />
			<path
				d="M12 166h75m12 4h35m9 -4h154m25 -5h28m-136 23h86M59 182h31"
				stroke="#bceff2"
				opacity=".6"
				strokeWidth="1.8"
			/>
		</svg>
	);
}
