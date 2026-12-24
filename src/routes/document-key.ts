import type { Request, Response } from "express";
import {
	DEFAULT_KEY_LENGTH,
	generateDocumentKey,
	hashDocumentKey,
	KEY_TYPE_OA_1,
} from "../document.js";
import type { AppContext } from "../config.js";

/**
 * Generates a key before the document exists, so its QR code can be printed in
 * advance. The key must later be passed to encrypt-document.
 */
export function documentKeyHandler(
	ctx: AppContext,
	_req: Request,
	res: Response,
): void {
	const type = ctx.config.document_key_type ?? KEY_TYPE_OA_1;
	const key = generateDocumentKey(
		type,
		ctx.config.document_key_length ?? DEFAULT_KEY_LENGTH,
	);

	res.json({
		document_key: key,
		document_key_type: type,
		document_key_hash: hashDocumentKey(key),
	});
}
