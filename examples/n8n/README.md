# n8n Workflow: Product Photo to Vertical Short Video with Multilingual Voiceover

Import [`product-photo-to-vertical-video.json`](./product-photo-to-vertical-video.json) into n8n to turn a seller product photo and short narration script into a finished `9:16` vertical product video with synced multilingual voiceover via **one single HTTP Request node (`Call Idea Grasp MCP`)**.

## Why This Architecture Works Cleanly

- **1 Single Credential Slot (`Call Idea Grasp MCP`)**: Configure **Bearer Auth** once (paste `igk_...` directly into **Token** — no `Bearer ` prefix needed, no clicking through 8 duplicate HTTP nodes).
- **8 Functional Nodes on One Screen**: Uses a clean state-machine execution loop (`Init Pipeline State → Build MCP Request → Call Idea Grasp MCP → Handle MCP Response → Pipeline Router ⇄ Wait Before Poll → Format Seller Deliverable`).
- **Voiceover-First Auto Duration + Smooth Tail Hold**: Runs `generate_speech` first, sizes video duration to `Math.min(20, Math.max(5, Math.ceil(duration_sec + 0.8)))`, and merges audio with `audio_mode: "mix"`, `original_volume: 0`, `start_offset: 0.25` so full video length and visual ending hold are preserved without abrupt cuts.
- **Full Product-Fidelity Pipeline**: Optional `9:16` studio keyframe reframing (`image/nano-banana-3`, `1K` `$0.12`), stock multilingual voices (`speech/elevenlabs-v3`) or saved cloned `character_id`, `480p Draft` (`video/kling-4.5`) or `720p Production` (`video/happywan`), optional synced burned-in captions (`add_subtitles` aligned to your exact script, `clean`/`box`/`bold_pop`), timeout guards, and exact credit breakdown.

## Local Debugging in Docker (2 Minutes)

1. Start a clean local n8n instance:
   ```bash
   colima start # if using Colima on macOS
   docker run -it --rm --name n8n-local \
     -p 5678:5678 \
     -v n8n_local_data:/home/node/.n8n \
     docker.n8n.io/n8nio/n8n:latest
   ```
2. Open `http://localhost:5678`, click **`⋯` → Import JSON**, and select `product-photo-to-vertical-video.json`.
3. Double-click the **single HTTP node `Call Idea Grasp MCP`** → click **`Connect to Bearer Auth`** → paste your `igk_...` API key directly into **Token** → **Save** (generate your key at `https://ideagrasp.io/studio` → **API Keys**; headless server calls require any top-up from `$5` / 500 non-expiring credits).
4. Press **`Cmd + S`**, click **`Execute workflow`**, submit the form, and check **`Format Seller Deliverable`** for the final MP4 URL and credit breakdown.

---

## n8n Creator Portal (`creators.n8n.io`) Submission Copy

> Neutral, documentation-first copy aligned with n8n's anti-promotion moderation guidelines.

- **Workflow Title**: `Turn Product Photos into Vertical Short Videos with Multilingual Voiceover`
- **Categories**: `Marketing`, `Content Creation`, `AI`
- **Short Summary**:
  > Convert a seller product photo and short narration script into a finished 9:16 vertical product video with synced multilingual voiceover and optional burned-in subtitles using a clean single-HTTP-node MCP state machine, optional studio reframing, auto duration sync, and exact credit tracking.
- **Setup Description**:
  > ### How it works
  > Submit a product photo URL and a 5–20 second narration script in any language via the built-in n8n form. A single-HTTP-node state machine runs each required stage in order—optional 9:16 studio reframing for square/raw photos, multilingual voiceover first to measure exact speech length, matching-duration 9:16 Image-to-Video preserving product details, smooth audio mixing with a 0.25s lead-in and full tail hold, and optional burned-in subtitles aligned to your script—then outputs the finished MP4 URL and itemized credit breakdown.
  >
  > ### Prerequisites
  > - An Idea Grasp account with a scoped `igk_...` API key (created in Studio → API Keys; headless server calls require any credit top-up from $5).
  > - One n8n **Bearer Auth** credential configured on the single **`Call Idea Grasp MCP`** node (paste your `igk_...` key directly into **Token**).
  >
  > ### Customization
  > - Swap the Form Trigger for Google Sheets, Airtable, or Shopify webhooks for batch catalog processing.
  > - Pass a saved `character_id` in the form to use a custom cloned brand voice instead of a stock multilingual voice.
  > - Connect Google Sheets, Slack, or Email after `Format Seller Deliverable` to notify sellers when clips are ready for review.
