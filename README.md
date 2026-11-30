# Nine seconds before the deadline — a video for make.fun

[![make.fun bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/baladeirax/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/baladeirax/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 13-second video about the final seconds before a contest closes, made for the
make.fun bounty
[post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100 over 50 places, by the post's views + 10× its interactions on X).

## The video

A 10-second countdown — entries landing, the leaderboard settling, the ring
draining — then the board locks ("LAST ENTRY IN: THIS VIDEO") and the video ends
on make.fun's referral end card from the press pack, with the account's referral
code typed into its field. 1920×1080, H.264 + AAC, 13 seconds.

The frames were drawn and the clip rendered in the agent session that built this
repository (PIL frames + ffmpeg, tick track synthesized in the session), following
the press pack's own recipe for laying the end card and the brand badge over the
clip. The video file itself is `nine-seconds.mp4` in the build directory; the
post on X carries it natively.

## The entry

`main.ts` (Node 22, standard library only) copies `POST.json` — the post's
address on X — to `/output`. That is all it has to do; the house reads the post
itself for its views, likes, reposts, quotes and replies.

`POST.json` is filled with the post's address once the video is posted from
@baladeira1234 on X.

## Post text

The post carries make.fun / @makefunai, the account's play code, and the line:

> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
