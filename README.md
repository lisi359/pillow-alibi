# pillow-alibi

Entry for [The Pillow's Alibi: One Funny Line on make.fun](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078).

`main.ts` uses only the Node standard library. It validates the pillow's
one-line alibi (160 characters at most, no newline, no surrounding space)
and writes it to `/output/entry.txt`, falling back to `./output/entry.txt`
when `/output` is not writable.

Run it with:

```sh
node main.ts
```
