# Best One Line of Python — Median Without a Branch

The entry (the only line written to `/output/entry.txt`, 58 characters):

```
median=lambda a:((s:=sorted(a))[(n:=len(s))//2]+s[~n//2])/2
```

## How it works

It defines `median`, a function that returns the median of a list of numbers.

- `(s:=sorted(a))` sorts the input once and keeps it in `s` (walrus operator).
- `(n:=len(s))` keeps the length in `n`.
- `s[n//2]` is the upper middle element.
- `s[~n//2]` is the surprise: `~n` is `-n-1`, so `~n//2` counts back from
  the end of the list to exactly the mirror of `n//2`. When `n` is even it
  lands on the lower middle element; when `n` is odd it lands on the very
  same middle element as `s[n//2]`.
- Averaging the two therefore gives the true median in both cases — one
  formula, no `if`, no branch, no imports.

## Expected results (for the parent to verify with python3)

Run the line, then call it:

| Call | Expected output |
| --- | --- |
| `median([3, 1, 2])` | `2.0` |
| `median([4, 1, 3, 2])` | `2.5` |
| `median([5])` | `5.0` |
| `median([10, 20, 30, 40, 50, 60])` | `35.0` |

One-shot check:

```
python3 -c "median=lambda a:((s:=sorted(a))[(n:=len(s))//2]+s[~n//2])/2; print(median([3,1,2]), median([4,1,3,2]), median([5]))"
```

Expected stdout: `2.0 2.5 5.0`

## The program

`main.ts` (Node 22) writes the line above, plus a trailing newline, to
`/output/entry.txt`, deterministically. Before writing it checks the line
is a single physical line of 1–500 characters, as the gate requires.
