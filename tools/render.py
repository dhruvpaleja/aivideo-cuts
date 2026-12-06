"""Cut AIVideo.com's long Meta ads into short finished ads (1080x1920).

Each cut: one claim, a hook card in frame one (SoraX Bold over a dark gradient), the source's own
burned-in captions kept, a pink progress bar, loudness -14 LUFS, and a 2 s end card.
Usage: python render.py [cut ids...]
"""
import json, subprocess, sys, os

FF = open('../ffpath.txt').read().strip()
BS = chr(92)
END = 2.0
FONTS = 'assfonts'

# id, source, segments (s, e) in source seconds, hook lines (second line pink), end line, tab label
from cuts import CUTS


def ts(x):
    x = max(0, x); h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def tag(*parts):
    return "{" + "".join(BS + p for p in parts) + "}"


HDR = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Hook,SoraX,104,&H00FFFFFF,&H00FFFFFF,&H000E0E0E,&H000E0E0E,-1,0,0,0,100,100,-4,0,3,20,0,8,70,70,0,1
Style: HookP,SoraX,104,&H00FFFFFF,&H00FFFFFF,&H006D23FF,&H006D23FF,-1,0,0,0,100,100,-4,0,3,20,0,8,70,70,0,1
Style: Kick,Inter Tight Medium,34,&H00F4F6F6,&H00F4F6F6,&H00000000,&H00000000,0,0,0,0,100,100,4,0,1,0,0,8,70,70,0,1
Style: End,SoraX,100,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,-4,0,1,0,0,5,90,90,0,1
Style: EndS,Inter Tight Medium,44,&H00E0E4E6,&H00E0E4E6,&H00000000,&H00000000,0,0,0,0,100,100,1,0,1,0,0,5,60,60,0,1
Style: Btn,SoraX,58,&H00FFFFFF,&H00FFFFFF,&H006D23FF,&H006D23FF,-1,0,0,0,100,100,0,0,3,26,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
PINK = "&H6D23FF&"
HOOK_T = 2.8

which = sys.argv[1:] or [c[0] for c in CUTS]
os.makedirs('out', exist_ok=True); os.makedirs('tmp', exist_ok=True)
for cid, src, segs, hook, endline, tab in CUTS:
    if cid not in which: continue
    D = sum(b - a for a, b in segs)
    ev = []
    ev.append(f"Dialogue: 0,{ts(0)},{ts(HOOK_T)},Kick,,0,0,0,,{tag('fad(200,300)', 'pos(540,160)')}AIVIDEO.COM")
    for k, line in enumerate(hook):
        y = 230 + k * 150; d0 = int(60 + k * 160)
        col = ""
        sty = "HookP" if k == len(hook) - 1 and len(hook) > 1 else "Hook"
        ev.append(f"Dialogue: 0,{ts(0)},{ts(HOOK_T)},{sty},,0,0,0,,{tag(f'move(540,{y + 28},540,{y},{d0},{d0 + 600})', 'blur8', 'alpha&HFF&', f't({d0},{d0 + 480},' + BS + 'blur0' + BS + 'alpha&H00&)', 'fad(0,320)')}{col}{line}")
    open(f"tmp/{cid}.ass", "w", encoding="utf8").write(HDR + "\n".join(ev) + "\n")
    endtxt = (BS + 'N').join(endline) if isinstance(endline, (list, tuple)) else endline
    ende = [f"Dialogue: 0,{ts(0)},{ts(END)},End,,0,0,0,,{tag('fad(180,0)', 'pos(540,780)', 'blur6', 't(0,360,' + BS + 'blur0)')}{endtxt}",
            f"Dialogue: 0,{ts(0.3)},{ts(END)},Btn,,0,0,0,,{tag('fad(200,0)', 'pos(540,1080)')} Book a call ",
            f"Dialogue: 0,{ts(0.45)},{ts(END)},EndS,,0,0,0,,{tag('fad(200,0)', 'pos(540,1230)')}aivideo.com"]
    open(f"tmp/{cid}_end.ass", "w", encoding="utf8").write(HDR + "\n".join(ende) + "\n")

    inputs, fc = [], []
    for i, (a, b) in enumerate(segs):
        inputs += ["-ss", f"{a:.2f}", "-t", f"{b - a:.2f}", "-i", f"hd/{src}.mp4"]
        fc.append(f"[{i}:v]scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,setsar=1,fps=30[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo[a{i}]")
    n = len(segs)
    fc.append("".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[cv][ca]")
    # dark gradient behind the hook for the first seconds
    fc.append("[cv]null[c1]")
    fc.append(f"color=c=0xFF236D:s=1080x8:r=30:d={D:.2f}[bar];[c1][bar]overlay=x='-w+w*t/{D:.2f}':y=1912:shortest=1,ass=tmp/{cid}.ass:fontsdir={FONTS},format=yuv420p[m]")
    fc.append(f"color=c=0x0E0E0E:s=1080x1920:r=30:d={END}[e0];[e0]ass=tmp/{cid}_end.ass:fontsdir={FONTS},format=yuv420p[e]")
    fc.append(f"[ca]afade=t=in:d=0.08,afade=t=out:st={D - 0.3:.2f}:d=0.3,loudnorm=I=-14:TP=-1.5,aresample=44100,aformat=channel_layouts=stereo[a]")
    fc.append(f"anullsrc=r=44100:cl=stereo,atrim=0:{END}[ea]")
    fc.append("[m][a][e][ea]concat=n=2:v=1:a=1[ov][oa]")
    cmd = [FF, "-y", "-loglevel", "error"] + inputs + ["-filter_complex", ";".join(fc), "-map", "[ov]", "-map", "[oa]", "-r", "30",
           "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", f"out/av-{cid}.mp4"]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(cid, round(D, 2), "ok" if r.returncode == 0 else r.stderr[-1500:])
    if r.returncode == 0:
        subprocess.run([FF, "-y", "-loglevel", "error", "-ss", "1.6", "-i", f"out/av-{cid}.mp4", "-frames:v", "1", "-q:v", "3", f"out/av-{cid}.jpg"])
