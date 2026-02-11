#!/usr/bin/env -S deno run --ext=ts

import { toText } from "@std/streams";
import { parse } from "./parse.ts";
import type { Data } from "./types.ts";

if (import.meta.main) {
  const text = await toText(Deno.stdin.readable);
  const data: Data = JSON.parse(text);

  const out = parse(data);

  console.log(out);
}
