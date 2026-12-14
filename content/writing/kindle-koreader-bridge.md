---
title: "Kindle to Obsidian Sync"
date: "2026-12-10"
categories: ["Builds"]
tags: ["python", "ebooks", "local-first", "obsidian"]
description: "Say yes to taking notes. Give yourself something worth rereading later."
draft: false
---

Say yes to taking notes. Give yourself something worth rereading later.

I can highlight a sentence in five seconds. A month later, I’ll recognise the line and have no idea why I saved it. So I try to leave a few words for myself while the thought is still fresh.

## A note for the second read

Sometimes it’s a question. Sometimes it’s a reminder to try something at work. Even “I disagree with this” gives me a reason to go back and see whether I still do.

I wanted those thoughts to turn up in Obsidian, where I do my writing. That’s why I built a small tool to bring my Kindle highlights and notes across.

## One note per book

I read in KOReader on my Kindle. The tool reads the annotations over USB or local Wi-Fi and collects them in one Markdown note per book on my Mac. The sync runs one way, from the Kindle to Obsidian.

The part I cared about most was what happens on the second sync. If I’ve added a thought in Obsidian, I want it to stay there. The importer updates the highlights in their own section and leaves the rest of the page alone.

That leaves room for two versions of me on the same page. One has just put the book down. The other has had time to think about it.
