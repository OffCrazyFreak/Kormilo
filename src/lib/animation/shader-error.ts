// Three logs link errors by default, so a failed draw can still hide the fallback.
export function throwShaderError(): never {
	throw new Error("WebGL shader program failed to link");
}
