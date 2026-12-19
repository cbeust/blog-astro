---
title: 'That Space Invaders moment, again'
date: '2027-12-19T19:00:00'
slug: space-invaders-moment-again
draft: false
categories:
- Uncategorized
---

<figure style="text-align: center; margin: 1.5rem 0;">
    <img src="/pics/space-invaders.jpg" style="display: block; margin: 0 auto;" />
    <figcaption style="font-size: 0.8rem; color: #666; margin-top: 0.35rem;">
        Space Invaders on the Apple 2
    </figcaption>
</figure>

Decades ago, I visited a friend and saw, for the first time in my life, a personal computer sitting in someone's home. It was an Apple ][, perched on his desk like a small miracle. But what actually rewired my brain that day wasn't the beige box itself, it was what the beige box was displaying: Space Invaders.

To understand why this hit me so hard, you have to know (or remember if you're old enough) what Space Invaders was back then. It was a phenomenon you could only access in an arcade, standing in front of a cabinet, feeding it a quarter at a time, one life at a stretch, one game at a cost. It was a public, metered, and slightly expensive experience.

And then I watched my friend just... play it. At home. Sitting down. For free. Forever, as many times as he wanted, with nobody standing behind him waiting their turn.

I remember the exact thought that went through my head: wait, you can just have this, in your house, and play it forever, for free?

That single realization rewired how I understood computers. I used to see them as glorified calculators or spreadsheet machines, but on that day, it occurred to me that they are portals that could bring the previously rare, expensive, and exclusive directly into your living room, and hand it to you, permanently, at zero marginal cost.

I think we're about to hit that exact same inflection point again but instead of subpar local, underpowered AI models, we're talking frontier-grade AI.

## The Arcade Cabinet of 2026

If you've used a state-of-the-art LLM lately - the kind that lives behind an API that a frontier lab spent months and a small country's GDP training - it can feel a lot like standing in front of an arcade cabinet. It's remarkable, it's a little magical, and every meaningful interaction with it costs you something: a subscription, a per-token fee, a request quota, a dependency on someone else's servers being up and someone else's policies staying favorable.

For a long time, that felt like the permanent shape of things. Frontier AI, like Space Invaders in 1980, seemed destined to live behind a coin slot forever — the compute requirements were too enormous, the models too large, to imagine them running anywhere but a data center.

Except that's not quite how it's playing out.

## My Very Unimpressive Test Rig

I want to be upfront about my hardware, because I think it's actually the point of this whole post: I am not running some exotic AI workstation. My desktop is a gaming PC I bought two or three years ago, before "LLM" was a word anyone outside a research lab used in casual conversation. It's got a Radeon GPU - not even the Nvidia/CUDA ecosystem that basically every AI tutorial assumes you're using - with 24GB of VRAM and 32GB of system RAM. Perfectly respectable for gaming in 2023. Thoroughly unglamorous for 2026's AI conversation, where the reference hardware people casually mention is a $30,000 H100 or a $13,000 workstation card with 96GB of VRAM.

And yet.

These past few weeks, I've been experimenting seriously with running large language models entirely on this machine - no cloud, no API key, no per-token invoice arriving at the end of the month. Just my desktop, doing inference locally, completely offline if I want it to be.

The tools that made this practical arrived faster than I expected. LM Studio was my first entry point - a clean, approachable front end for browsing and running models locally. More recently I've moved to Unsloth Studio, which layers in a few conveniences that matter a lot once you're actually living in this workflow day to day: quantization awareness, easier model management, and tighter integration with the kind of agentic coding harnesses I actually want to use.

And the models themselves have gotten good. Genuinely, surprisingly good. I've been running dense models like Qwen's newest generation and specialized agentic-coding models like the Ornith family - including its sparse mixture-of-experts variant, which activates only a fraction of its total parameters per token, letting it punch well above what its total size would suggest on a card like mine. Pair that with modern quantization schemes that squeeze a 27-billion-parameter model down to something that comfortably fits in 24GB of VRAM with room to spare for a meaningful context window, and you get something that would have sounded like science fiction three years ago: a legitimately capable reasoning-and-coding model, running entirely on hardware I bought for a video game, that owes literally nothing to anyone else's servers.

## The Harness Matters As Much As the Model

The other piece of this that's been eye-opening is that the model is only half the story. The other half is what you wrap around it - the coding harness that actually turns "a model that predicts tokens" into "a tool that can read my codebase, plan changes, and act." I've been rotating through several: Claude Code repointed at a local endpoint, Codex, OpenCode, Pi. Each has its own personality and workflow assumptions, but the underlying trick is the same one that made this whole local-AI moment possible: these harnesses were built with the explicit expectation that the model behind them might not live in someone else's data center at all. Point them at localhost instead of a cloud API, and the entire agentic loop - read file, propose edit, run tests, iterate - just... works, on my desktop, on a model I downloaded once and now own outright.

## Why This Feels Like That Day at My Friend's House

Here's what strikes me most, sitting with this for a few months now: the thing that made the Apple ][ moment so powerful wasn't that home computers were better than arcade cabinets. They weren't, not for years. The Apple ]['s Space Invaders port was a rougher, blockier, slower approximation of the real thing. What mattered wasn't fidelity - it was ownership. It was the removal of the coin slot. It was the fact that the experience became yours, permanently, to use as often as you wanted, on your own terms, on hardware sitting in your own house.

Local LLMs feel like they're tracing the exact same arc. My Radeon card running a locally-quantized Qwen or Ornith model is not going to out-benchmark a frontier model running on a rack of H100s, in the same way that 1980s home Space Invaders wasn't going to out-render the arcade original. That was never really the comparison that mattered. What matters is that a meaningfully capable version of this technology - one that can genuinely help me write code, reason through a problem, or answer a question - now runs entirely under my own roof, on hardware that predates the current AI wave, with no meter running and no one else's infrastructure standing between me and the tool.

I didn't expect to feel that same jolt of "wait, you can just have this?" again, three or four decades later. But sitting at my desk, watching a locally-hosted model quietly work through a coding task on a GPU I bought to play video games, I felt it anyway.

I have a strong feeling we're only at the very beginning of this shift - and that a few years from now, the idea that capable AI ever required a subscription and a network connection will feel as quaint as remembering when Space Invaders required a pocket full of quarters.

We're not there yet, but the writing is on the wall in very bold and neon font.

If there's interest, I'll post further results on what I've been experimenting with on my modest rig, playing with all these parameters (models and submodels, quantized, dense, MoE, MTP, temperatures, k, v, harnesses, IDEs, etc...) and the kinds of tasks they excel, are average, are terrible at. It's very uneven overall but the shape of the future cannot be denied, and I know that all providers of for-pay frontier models are scrambling today about dealing with that inevitable reckoning in a future that's a lot sooner than we all think 