import { isProductionRuntime } from "@/lib/is-production-runtime";

// Every trace locally so a test shows one; a tenth in production keeps the free plan's 5M monthly spans far away.
export function traceSampleRate(): number {
	return isProductionRuntime() ? 0.1 : 1;
}
