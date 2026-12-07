import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line of Python that computes the median of a list.
// For a sorted list s of length n, s[n//2] and s[~n//2] are the two
// middle elements when n is even, and the same single middle element
// when n is odd (~n//2 counts back from the end to exactly the mirror
// index), so one average covers both cases with no branch.
const LINE =
  "median=lambda a:((s:=sorted(a))[(n:=len(s))//2]+s[~n//2])/2";

// Guard: the gate accepts exactly one physical line of 1-500 characters.
if (LINE.length < 1 || LINE.length > 500 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-500 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
