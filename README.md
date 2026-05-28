# TanStack Start repro: root `beforeLoad` throwing non-Error value renders empty SSR response

Minimal reproduction for a possible TanStack Start/Router issue.

## Repro

```sh
pnpm install
pnpm dev
```

Then request any route. The root route `beforeLoad` throws a non-`Error` value (`String`):

```sh
curl -i http://127.0.0.1:3000/throw
```

or open:

```txt
http://127.0.0.1:3000/throw
```

## Expected

The thrown value from `tss/routes/__root.tsx` should be handled by the root/default error component and SSR should include one of these markers:

```html
id="root-error-component"
id="default-error-component"
```

## Actual

With this repro, throwing an `Error` instance from root `beforeLoad` renders the root error component correctly. Throwing a non-`Error` value from root `beforeLoad` returns an empty SSR response instead.

Observed locally:

```txt
HTTP/1.1 200
content-type: text/html; charset=utf-8

<empty body>
```

In the reported app, errors are represented as domain values and converted to `exn`/thrown values, not necessarily JavaScript `Error` instances. This forces apps to avoid throwing domain errors in `beforeLoad`, carry `Result<T, E>`-style values in router context, and throw later from `loader` to get a renderable error page.

## Relevant file

```txt
tss/routes/__root.tsx
```
