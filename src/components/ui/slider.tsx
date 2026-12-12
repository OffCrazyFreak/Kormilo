"use client";

import { Slider as SliderPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/lib/utils";

interface ISliderProps
	extends Omit<
		React.ComponentProps<typeof SliderPrimitive.Root>,
		"value" | "defaultValue" | "onValueChange"
	> {
	value: number;
	onValueChange: (value: number) => void;
	"aria-label"?: string;
	"aria-labelledby"?: string;
	"aria-valuetext"?: string;
}

/**
 * A single-value slider. The accent follows `--slider-accent` (default: the primary colour) and the track follows the text colour, so it reads on dark panels too.
 * Touches that start off the thumb are ignored, so a swipe that begins on the track scrolls the page instead of changing the value.
 */
function Slider({
	className,
	value,
	onValueChange,
	"aria-label": ariaLabel,
	"aria-labelledby": ariaLabelledby,
	"aria-valuetext": ariaValuetext,
	...props
}: ISliderProps) {
	return (
		<SliderPrimitive.Root
			data-slot="slider"
			value={[value]}
			onValueChange={([next]) => onValueChange(next ?? value)}
			onPointerDownCapture={(event) => {
				const onThumb = (event.target as HTMLElement).closest(
					"[data-slot=slider-thumb]",
				);

				if (event.pointerType === "touch" && !onThumb) {
					event.stopPropagation();
				}
			}}
			className={cn(
				"relative flex min-h-11 w-full touch-pan-y items-center select-none data-[disabled]:opacity-50",
				className,
			)}
			{...props}
		>
			<SliderPrimitive.Track
				data-slot="slider-track"
				className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-current/20"
			>
				<SliderPrimitive.Range
					data-slot="slider-range"
					className="absolute h-full bg-(--slider-accent,var(--primary))"
				/>
			</SliderPrimitive.Track>
			<SliderPrimitive.Thumb
				data-slot="slider-thumb"
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledby}
				aria-valuetext={ariaValuetext}
				className="relative block size-5 shrink-0 touch-none rounded-full border-2 border-(--slider-accent,var(--primary)) bg-background shadow-sm ring-ring/50 transition-[box-shadow] outline-none after:absolute after:-inset-3.5 after:content-[''] hover:ring-4 focus-visible:ring-4 disabled:pointer-events-none"
			/>
		</SliderPrimitive.Root>
	);
}

export { Slider };
