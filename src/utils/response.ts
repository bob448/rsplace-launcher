/**
 * Throws `Error` if `response.ok` is false.
 *
 * `notOkMsg` can contain `{status}` and `{statusText}` which will be replaced
 * by the corresponding values.
 *
 * @throws `Error` if `response.ok` is false.
 * @param response The response to check.
 * @param notOkMsg Replaces the error message if it is not undefined.
 */
export function ensureOk(response: Response, notOkMsg?: string) {
    if (!response.ok)
        throw new Error(
            notOkMsg
                ? notOkMsg
                      .replace("{status}", response.status.toString())
                      .replace("{statusText}", response.statusText)
                : `Response was not ok: \
Status code: ${response.status}, \
Status text: "${response.statusText}"`,
        );
}
