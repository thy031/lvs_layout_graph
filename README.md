# LVS Layout Graph — Interactive Course Portal & Video Builder (`lvs_l5`)

A self-contained, bilingual (**EN / 中文**) interactive course portal and video-lesson build package for **LVS Layout Graph** (`eda-video-builder`). Students watch the narrated video (`final.mp4`) with synchronized dual-line captions and strict sequential lab checkpoints, then reinforce concepts through interactive SVG labs, a code playground, and a shuffled concept quiz.

## Project Structure

```text
lvs_l5/
├── index.html                        # Root interactive course portal (single-file HTML/CSS/JS)
├── final.mp4                         # Final rendered lesson video (root)
├── tts.py                            # Per-line / per-slide TTS & WebVTT generator
├── README.md                         # Project documentation (this file)
├── README.txt                        # Original package notes
├── lesson/
│   ├── index.html                    # Lesson-level portal copy
│   ├── lvs_layout_graph_narrated.mp4 # Narrated video export
│   ├── lvs_layout_graph_narration.wav# Master narration audio track
│   ├── lvs_layout_graph_script.txt   # Timestamped English narration script
│   ├── lvs_layout_graph.en.vtt       # English WebVTT captions
│   ├── lvs_layout_graph.zh.vtt       # Chinese WebVTT captions
│   └── serve.py                      # Local HTTP Range (206) server for testing
├── out/
│   ├── slides_audio/                 # Individual synthesized audio clips
│   ├── audio_list.txt                # ffmpeg concat manifest
│   ├── captions.en.vtt               # Generated English captions
│   ├── narration.wav                 # Combined TTS narration output
│   └── timings.json                  # Exact per-line timestamps and frame counts
└── source/                           # Source assets and slide definitions
```

> **Path check:** Because `index.html` and `final.mp4` are both in the `lvs_l5/` root folder, verify the `<video>` tag in the root `index.html` points to `final.mp4`:
> ```html
> <video id="vid" controls playsinline preload="metadata" src="final.mp4"></video>
> ```

## Regenerating Narration & Captions (`tts.py`)

`tts.py` supports timestamped scripts (`[M:SS.xx]`), Markdown slide headers, and plain paragraphs. Run it from the project root:

```bash
# Auto-detect (when a single matching *_script.txt exists)
python3 tts.py

# Explicit script and output directory
python3 tts.py --transcript lesson/lvs_layout_graph_script.txt --out out

# Fit the final line to an exact video duration
python3 tts.py --transcript lesson/lvs_layout_graph_script.txt --total-duration 95.0 --gap 0.25 --out out
```

**Outputs written to `out/`:**
* `narration.wav` — concatenated narration track synced to script timestamps
* `captions.en.vtt` — sentence-level WebVTT captions
* `timings.json` — per-line start/end times, tempo adjustments, and total frame count
* `slides_audio/` — individual synthesized `.wav` / `.mp3` clips

## Local Preview (HTTP Range `206` Required)

**Important:** Avoid `python -m http.server`. It does not support **HTTP Range (`206 Partial Content`)** requests, which breaks video seeking and causes checkpoint resumes to jump back to `0:00`.

From the **`lvs_l5/` root folder**, use one of:
* **Included Range server:**
  ```bash
  python3 lesson/serve.py 8000
  ```
  Then open `http://127.0.0.1:8000/`.
* **VS Code Live Server** extension or **`npx serve .`** (if you prefer a non-Python local preview).

## Deploying to GitHub Pages

GitHub Pages only hosts static files and **ignores `serve.py`**. That works out of the box because GitHub's CDN natively supports HTTP Range (`206`) requests for video seeking and checkpoint resume.

1. Confirm `index.html` and `final.mp4` are at the repository root (with `<video src="final.mp4">`).
2. Commit and push the static assets:
   ```bash
   git add index.html final.mp4 README.md lesson/*.vtt out/
   git commit -m "Deploy LVS layout graph course portal"
   git push origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source**.
4. Select **Deploy from a branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.

> **File size limit:** GitHub blocks regular pushes over **100 MB**. If `final.mp4` exceeds 100 MB, compress it with `ffmpeg` (`-c:v libx264 -pix_fmt yuv420p -movflags +faststart`) or host it externally and update the `<video src="...">` URL.