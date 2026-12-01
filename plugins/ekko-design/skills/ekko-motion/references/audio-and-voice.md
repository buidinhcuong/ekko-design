# Audio, music and voice-over

## Music: licensed only

- Use only music Ekko is licensed to use commercially: royalty-free libraries with a commercial licence
  (YouTube Audio Library tracks that allow commercial use, Pixabay Music, or paid libraries such as Artlist,
  Epidemic Sound, Envato Elements under the company's subscription), music commissioned for Ekko, or the
  platform's own **commercial** music library (TikTok Commercial Music Library, Meta Sound Collection) when
  posting from a business account.
- **Never** use copyrighted songs (V-pop, K-pop, film scores, "trending sounds") even for a short clip or an
  internal video that "might" get shared. Ekko is a brand account; Content ID claims and takedowns hit the
  brand, and it is a legal risk.
- Keep the licence proof with the project: put a `MUSIC-LICENSE.txt` (track, author, source URL, licence
  type, date, account) next to the audio file. If the licence of an existing file (e.g. an old `nhac-nen.wav`)
  is unknown, replace the track before publishing.
- Mood: warm, optimistic, light acoustic/electronic pop, 95–120 BPM, no lyrics under a voice-over. Avoid
  dramatic trailer hits and "corporate stock" ukulele clichés.
- Cut to the music: big scene changes on a bar line, small entrances on beats. Fade the music out over the
  last 1–2 s; don't hard-stop.

## Mix: voice first

| Element | Target |
|---|---|
| Final master, social/web (TikTok, Reels, YouTube, Facebook, Zalo) | **−14 LUFS integrated**, true peak ≤ **−1 dBTP** |
| Event/projector playback | −16 to −18 LUFS (venue sets the level) |
| Voice-over | Clear and dominant, peaks around −6 dBFS before mastering; high-pass at 80 Hz, de-ess |
| Music under voice | **ducked 15–20 dB** below the voice while it speaks; ramps of 300 ms down / 500 ms up |
| Music without voice (intro, outro, logo sting) | back up to about −18 to −16 LUFS short-term |
| UI sound effects (tap, success) | subtle, short, −20 dB or lower; optional; never a cash-register "ka-ching" |

Measured on the team's existing renders: HDSD video −15.9 LUFS / −1.5 dBTP, EEVN how-to −16.2 LUFS /
−0.5 dBTP (peak slightly too hot). Normalising to −14 LUFS / −1 dBTP keeps them consistent with platform
playback.

Ducking and loudness commands are in `tools.md` §6 (ffmpeg `sidechaincompress`, two-pass `loudnorm`), and
the Remotion `volume` callback in `tools.md` §5.

Always deliver two masters when there is a voice-over: **with voice** and **without voice/music stems**
(the team already does `-khong-nhac` / `-khong-tieng` versions). That lets HR partners re-voice or re-use.

## Voice-over: tone and pace

- Voice: warm, positive, natural Vietnamese (the brand voice: optimistic, plain, no bureaucratic stiffness).
  Southern or neutral accent is fine; match the audience of the client company.
- Pace: about **4–5 syllables per second**, with a short pause at the end of each line.
- Address the viewer as "bạn" (or "các bạn đồng nghiệp <Client>" in client videos). Short sentences. Name UI
  labels exactly as they appear in the app ("nhấn **Tiếp tục**", "chọn **Xác nhận**").
- Read numbers the way people say them ("tám triệu đồng", "hai trăm nghìn"), show digits on screen.
- Steps are counted out loud: "Bước một: …", "Bước hai: …".
- Standard closing line: **"Cần hỗ trợ, hãy gọi tổng đài 028 99999 582. Có Ekko là Ok!"** It can be recorded
  once and reused across videos.

## Voice script table (the team's format)

Write the script as a Markdown file named `<Video-name> - Kich ban voice.md` (or `Kich-ban-thu-am-<name>.md`)
in Vietnamese, with this structure:

```markdown
# Kịch bản voice: <Tên video>

Video: `<file-name>-1080x1920.mp4`, dài 1:06.

- Giọng đọc: ấm, tích cực, tốc độ vừa phải (khoảng 4–5 tiếng/giây). Mỗi đoạn chừa khoảng nghỉ ngắn ở cuối.
- Mốc thời gian là lúc cảnh bắt đầu. Có thể thu từng đoạn rồi đặt đúng mốc, hoặc thu liền một mạch rồi canh lại.

| # | Thời gian | Trên màn hình | Lời thoại |
|---|---|---|---|
| 0 | 0:00 – 0:09 | Ekko × <Đối tác>, "Ứng lương trên ứng dụng Ekko" | Xin chào các bạn đồng nghiệp <Đối tác>! Cùng xem cách ứng lương trên ứng dụng Ekko, chỉ với bốn bước đơn giản. |
| 1 | 0:09 – 0:19 | Bước 1/4: Xem hạn mức | Bước một: tại màn hình chính, bạn sẽ thấy hạn mức khả dụng. … Bấm nút Ứng lương để bắt đầu. |
| … | … | … | … |
| 6 | 0:59 – 1:06 | Có Ekko là Ok! + liên hệ | Cần hỗ trợ, hãy gọi tổng đài 028 99999 582. Có Ekko là Ok! |

## Bản đọc liền (để thu một mạch)

<all lines again as plain paragraphs, one per scene>

## Ghi chú

- <reuse notes, e.g. the closing line is identical to a previous video's recording>
- Gửi một file thu tất cả các câu liền nhau, hoặc mỗi câu một file đều được.
```

Workflow the team uses (and the Remotion setup supports):
1. Write the script table with **estimated** times (syllables ÷ 4.5 + pauses).
2. Record the voice in one take (`voice.wav`, 48 kHz).
3. Note where each line starts/ends in the recording (`VOICE = { id: [start, end, lead?] }` in `shots.ts`).
4. Each scene's length becomes `max(planned, lead + line length + 0.9 s)`, so the picture re-times itself to
   the voice. Then update the "Thời gian" column of the script so it matches the final cut.
