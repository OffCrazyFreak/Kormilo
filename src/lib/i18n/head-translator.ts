import { rootRouteId } from "@tanstack/react-router";
import {
	createTranslator,
	type NamespaceKeys,
	type NestedKeyOf,
} from "use-intl/core";
import type { Locale } from "@/lib/i18n/locales";
import type messages from "@/messages/hr";

type Messages = typeof messages;

interface IRootData {
	locale: Locale;
	messages: Messages;
}

/** The translator for a route's `head()`, which runs outside React, in the language of the page; `locale` names that language for the links and tags that depend on it. The router runs a child route's head only after the root loader succeeded, so its data is there. */
export default function headTranslator<
	Namespace extends NamespaceKeys<Messages, NestedKeyOf<Messages>>,
>(
	matches: readonly { routeId: string; loaderData?: unknown }[],
	namespace: Namespace,
) {
	const root = matches.find((match) => match.routeId === rootRouteId);
	if (!root?.loaderData) throw new Error("Missing root route data");

	const { locale, messages } = root.loaderData as IRootData;

	return Object.assign(createTranslator({ locale, messages, namespace }), {
		locale,
	});
}
