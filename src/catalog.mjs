// Curated Idea Grasp tool catalog for unauthenticated MCP introspection (e.g. Glama Inspector).
// Authenticated sessions forward tools/list directly to https://app.ideagrasp.io/mcp (all 83 live tools).
export const INTROSPECTION_TOOLS = [
  {
    "name": "find_workflows",
    "description": "Discover the best Idea Grasp workflow(s) for a user goal.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "get_workflow",
    "description": "Load step-by-step instructions and model guides for a specific Idea Grasp workflow.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "check_job",
    "description": "Fetch the status and output of a generation job, HTML video project, swap preview session, or pending approval job by job_id.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "estimate_generation",
    "description": "Estimate exact credit cost without queuing or charging.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "get_model_params",
    "description": "Read the full parameter schema, valid resolutions, aspect ratios, durations, and extras for a specific model ID (frame-interpolation short names and interpolate/ prefixes map to the same schema).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "list_models",
    "description": "List available AI generation models filtered by category (when omitted, returns all categories including frame-interpolation models with their tool name).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "generate_video",
    "description": "Generate a single video clip up to 45s (defaults to video/gemini-omni-flash when model is omitted; use create_film_project for multi-shot films).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "generate_image",
    "description": "Generate or edit images (defaults to image/nano-banana-2 when model is omitted).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "generate_speech",
    "description": "Generate speech/voiceover or 1:1 speech-to-speech voice conversion.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "generate_music",
    "description": "Generate songs or instrumentals (defaults to music/lyria-3.5; prompt is required, pass lyrics in lyrics or prompt depending on model).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "generate_sound_effect",
    "description": "Generate non-speech sound effects, Foley, transitions, or ambient loops using sfx/elevenlabs-sound-v2.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "search_voices",
    "description": "Search stock TTS voices by language, accent, gender, and style.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "transcribe",
    "description": "Transcribe speech from either audio_url or video_url (provide exactly one) with word-level timestamps; supports reference_text to align Whisper timestamps to exact lyrics/script and normalize CJK s...",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "design_voice",
    "description": "Design a custom synthetic voice from a text description (preview mode) or persist a chosen preview to a Character (action: \"save\" with preview_id, without regenerating).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "trim_video",
    "description": "Trim a single contiguous time range from a workspace video (start_time is required and 0 is valid; provide either end_time or duration).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "scale_video",
    "description": "Resize an existing workspace video to exact even pixel dimensions without regenerating it.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "increase_frame_rate",
    "description": "Interpolate a workspace video to higher FPS or smooth slow-motion using apollo, chronos, aion, or interpolate/ models (pass target_fps or slow_motion in extras).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "separate_music_stems",
    "description": "Separate a song audio file into individual stems (defaults to 2 stems: vocals and accompaniment; supports 2, 5, or 12 tracks).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "replace_music_track",
    "description": "1:1 AI singing cover or accompaniment replacement.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "add_audio_to_video",
    "description": "Replace or mix an audio track onto an existing workspace video without re-encoding video frames.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "add_subtitles",
    "description": "Burn captions or subtitles into a video.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "merge_media",
    "description": "Concatenate multiple workspace videos (hard cuts via video_urls) or merge audio tracks (crossfade_seconds applies to audio only).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "cut_and_reframe_video",
    "description": "Cut multiple segments from a workspace video and optionally reframe its aspect ratio (preserves source aspect ratio unless width/height are passed).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "swap_video_characters",
    "description": "Swap people or faces in an existing video while keeping motion and audio (use swap_video_objects for products, props, or garments).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "swap_video_objects",
    "description": "Swap a product, prop, garment, or sign in an existing workspace video while preserving motion and audio (does not accept character_ids; use swap_video_characters for people/faces).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "overlay_images",
    "description": "Composite 1 to 8 images or logo watermarks onto an existing workspace video (each overlay specifies image_url, position, width_percent, and optional margin_px).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "stitch_clips",
    "description": "Stitch 1 to 25 workspace image and video clips into one continuous video (image clips require duration_seconds; video clips keep their own audio by default).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "lip_sync_video",
    "description": "Lip-sync a speaker in a workspace video to speech audio (omit audio_url if the video already contains the target speech; pass model: \"sync-3\" only when Sync 3 is explicitly requested).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "remove_background",
    "description": "Remove the background from an image (type: \"image\" + image_url) or video (type: \"video\" + video_url) to produce a transparent cutout or green-screen matte.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "isolate_audio",
    "description": "Isolate clean spoken vocals and remove background noise from either audio_url or video_url (provide exactly one).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "clone_voice",
    "description": "Privately clone a consenting speaker voice onto an existing Character (character_id) or new Character (character_name).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "upscale_image",
    "description": "Upscale a workspace image to higher resolution (defaults to upscale/aura-sr; pass model-specific options in extras).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "upscale_video",
    "description": "Upscale a workspace video to higher resolution (defaults to upscale/bytedance; pass model-specific options in extras).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "manage_account",
    "description": "Inspect account balance, credit ledger history, or approval settings, and optionally persist workspace creative defaults across chats.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "open_studio",
    "description": "Return direct web Studio URLs for the user asset library (page: \"home\") or curated showcase (page: \"explore\") without generating or charging.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "create_budget_project",
    "description": "Create and persist a new budget project for tracking client or campaign credit spend (idempotent: returns the existing project if the name or slug already exists).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "show_budget_project",
    "description": "Read a budget project summary, total credit spend, and linked items (or all projects if budget_project is omitted).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "search_assets",
    "description": "Search the current workspace asset library by type, text, tags, exact name, source, budget project, or date range.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "show_media",
    "description": "Render an inline preview of up to 24 workspace assets, completed jobs, or CDN URLs without modifying or charging anything.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "image_to_3d",
    "description": "Generate a downloadable textured 3D mesh (.glb) from 1 to 4 reference views of a product or character.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "search_examples",
    "description": "Browse curated Idea Grasp showcase examples by intent, media type, model, or tags, or fetch one full example by id/slug.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "list_themes",
    "description": "List all saved workspace brand theme names and identify which theme is currently set as default.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "get_theme",
    "description": "Fetch a saved brand theme (colors, fonts, logo, tone) by name, or the workspace default theme when name is omitted.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "update_theme",
    "description": "Create or update a brand theme.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "render_html_image",
    "description": "Render HTML/CSS to a PNG image synchronously (do not call check_job).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "generate_html_video",
    "description": "Render a quick template-based HTML motion card from a brief (for custom kinetic typography or bespoke HTML/CSS/JS animations, author the HTML yourself and call render_html_video directly; for filme...",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "render_html_video",
    "description": "Render an existing single-page HTML or HyperFrames project ZIP into a video (provide exactly one of html, project_url, or project_asset_id).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "create_film_project",
    "description": "Create and persist a multi-shot film plan in one call (use generate_video instead for a single clip up to 45s).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "update_film_project",
    "description": "Partially update an existing film project plan, shots, audio tracks, or active takes/versions without opening a preview; omitted fields remain unchanged.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "render_film_shots",
    "description": "Queue batch rendering of storyboards, video clips, dialogue audio, or lip-sync for an existing film project.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "assemble_film",
    "description": "Export a film project timeline and active shot takes into a single finished video file.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "list_characters",
    "description": "List all saved reusable Characters in the workspace along with their reference images and bound voices.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "create_character",
    "description": "Create and persist a new reusable Character with an approved reference image and/or a voice preview obtained from design_voice.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "update_character",
    "description": "Partially update an existing saved Character by id (appearance, image, or bound voice; omitted fields remain unchanged; pass replace_voice_option_id when at the voice slot limit).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "extract_frames",
    "description": "Extract still PNG frames or a timeline contact sheet from a workspace video for visual inspection or keyframe reuse.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "create_template",
    "description": "Create and persist a reusable HTML/CSS template with {{slot_name}} placeholders (each slot defines name and type: text or image).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "render_template",
    "description": "Render a saved HTML template with supplied slot values into a PNG asset (use render_html_image for one-off ad-hoc HTML without a saved template).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "get_upload_url",
    "description": "Request a presigned upload URL.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "upload_asset",
    "description": "Import a public HTTPS media file directly into the workspace (returns asset_id and workspace CDN URL immediately), or submit a web page URL to extract media asynchronously (returns job_id for polli...",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "confirm_upload",
    "description": "Mandatory final step after uploading bytes via HTTP PUT to the URL returned by get_upload_url (id and asset_id are aliases).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  }
];
