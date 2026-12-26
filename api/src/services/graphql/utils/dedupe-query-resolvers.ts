import type { GraphQLFieldResolver, GraphQLSchema } from 'graphql';
import { getNamedType, isLeafType } from 'graphql';
import hash from 'object-hash';

/**
 * Make root query fields that are repeated under several aliases with the same arguments resolve
 * only once per execution, so a single request can't multiply expensive resolvers (eg. server_health).
 * Only fields returning a leaf type are concerned: as they have no selection, their result only
 * depends on their arguments.
 * Results are cached on the schema, which must therefore be built for a single execution.
 */
const expensiveMutationFields = new Set([
	'auth_login',
	'auth_password_request',
	'utils_hash_generate',
	'utils_hash_verify',
]);

export function dedupeQueryResolvers(schema: GraphQLSchema): void {
	const results = new Map<string, unknown>();

	dedupeFields(schema.getQueryType()?.getFields() ?? {}, results, (field) =>
		Boolean(field.resolve && isLeafType(getNamedType(field.type)))
	);

	dedupeFields(schema.getMutationType()?.getFields() ?? {}, results, (field) =>
		Boolean(field.resolve && expensiveMutationFields.has(field.name))
	);
}

function dedupeFields(
	fields: Record<string, { resolve?: GraphQLFieldResolver<unknown, unknown> | undefined; name: string; type: unknown }>,
	results: Map<string, unknown>,
	shouldDedupe: (field: { resolve?: GraphQLFieldResolver<unknown, unknown> | undefined; name: string; type: any }) => boolean
) {
	for (const field of Object.values(fields)) {
		const resolve = field.resolve;

		if (!resolve || !shouldDedupe(field)) continue;

		field.resolve = (source, args, context, info) => {
			const key = hash({ field: info.fieldName, args });

			if (!results.has(key)) results.set(key, resolve(source, args, context, info));

			return results.get(key);
		};
	}
}
