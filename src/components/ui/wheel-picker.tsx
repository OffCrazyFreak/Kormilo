import "@ncdai/react-wheel-picker/style.css";

import * as WheelPickerPrimitive from "@ncdai/react-wheel-picker";
import { type ComponentProps, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type WheelPickerValue = WheelPickerPrimitive.WheelPickerValue;

type WheelPickerOption<T extends WheelPickerValue = string> =
	WheelPickerPrimitive.WheelPickerOption<T>;

type WheelPickerClassNames = WheelPickerPrimitive.WheelPickerClassNames;

function WheelPickerWrapper({
	className,
	...props
}: ComponentProps<typeof WheelPickerPrimitive.WheelPickerWrapper>) {
	return (
		<WheelPickerPrimitive.WheelPickerWrapper
			className={cn(
				"w-56 rounded-lg border border-border bg-card px-1 shadow-xs",
				"*:data-rwp:first:*:data-rwp-highlight-wrapper:rounded-s-md",
				"*:data-rwp:last:*:data-rwp-highlight-wrapper:rounded-e-md",
				className,
			)}
			{...props}
		/>
	);
}

type WheelPickerProps<T extends WheelPickerValue> =
	WheelPickerPrimitive.WheelPickerProps<T> & {
		/** The accessible name; the package gives its focusable element no role or name. */
		label: string;
	};

function WheelPicker<T extends WheelPickerValue = string>({
	classNames,
	label,
	...props
}: WheelPickerProps<T>) {
	const boxRef = useRef<HTMLDivElement>(null);

	// The package renders no ARIA, so the focusable element becomes a spinbutton whose children are presentational.
	useEffect(() => {
		const node = boxRef.current?.querySelector("[data-rwp]");

		node?.setAttribute("role", "spinbutton");
		node?.setAttribute("aria-label", label);
		node?.setAttribute("aria-valuenow", String(props.value ?? ""));
		node?.setAttribute("aria-valuetext", String(props.value ?? ""));
	}, [label, props.value]);

	return (
		<div ref={boxRef} className="contents">
			<WheelPickerPrimitive.WheelPicker
				classNames={{
					optionItem: cn(
						"text-muted-foreground data-disabled:opacity-40",
						classNames?.optionItem,
					),
					highlightWrapper: cn(
						"bg-accent text-accent-foreground",
						"data-rwp-focused:inset-ring-2 data-rwp-focused:inset-ring-ring/60",
						classNames?.highlightWrapper,
					),
					highlightItem: cn(
						"data-disabled:opacity-40",
						classNames?.highlightItem,
					),
				}}
				{...props}
			/>
		</div>
	);
}

export { WheelPicker, WheelPickerWrapper };
export type { WheelPickerClassNames, WheelPickerOption };
