import { toast } from "sonner";
import ErrorMessage, { type ErrorCode } from "@/lib/errors/error-message";

/** For code outside React: sonner renders the message inside the page's language provider. */
export default function toastError(code: ErrorCode) {
	toast.error(<ErrorMessage code={code} />);
}
