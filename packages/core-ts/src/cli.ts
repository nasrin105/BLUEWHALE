#!/usr/bin/env node
import { parseArgs } from "node:util";
import { extractRouting } from "./routing/extract";
import { stringifyRoutingResult } from "./routing/result";

try {
  const { values } = parseArgs({
    options: {
      dest: { type: "string" },
      memo: { type: "string" },
      type: { type: "string", default: "none" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (values.help) {
    console.log("Usage: stellar-route --dest <address> [--memo <value>] [--type <type>]");
  } else {
    if (!values.dest) throw new Error("--dest is required");
    const result = extractRouting({
      destination: values.dest,
      memoType: values.type ?? "none",
      memoValue: values.memo ?? null,
      sourceAccount: null,
    });
    console.log(stringifyRoutingResult(result, 2));
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : "Routing failed.");
  process.exitCode = 1;
}
