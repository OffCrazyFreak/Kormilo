interface ILighthouseProps {
	x: number;
	y: number;
}
export default function Lighthouse({ x, y }: ILighthouseProps) {
	return (
		<g transform={`translate(${x} ${y})`} stroke="#183444" strokeWidth="1.2">
			<ellipse cy="8" rx="11" ry="3" fill="#6b5546" />
			<path d="M-7 8L-4 -9H4L7 8Z" fill="#fff6de" />
			<path d="M-6 2L-5 -3H5L6 2Z" fill="#d53e26" stroke="none" />
			<path fill="#fff69c" d="M-5 -9V-17H5V-9Z" />
			<path d="M-8 -17L0 -23L8 -17Z" fill="#ec4d34" />
			<path d="M-8 -9H8" strokeWidth="2" />
		</g>
	);
}
