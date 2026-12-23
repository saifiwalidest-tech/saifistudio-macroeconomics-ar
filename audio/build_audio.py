#!/usr/bin/env python3
"""Generate saifistudio Arabic Macroeconomics audio briefing with studio SFX cues."""

import asyncio
import json
import subprocess
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
WORK = ROOT / "audio" / "_build"
ASSETS = ROOT / "assets"
WORK.mkdir(parents=True, exist_ok=True)
ASSETS.mkdir(parents=True, exist_ok=True)

VOICE = "ar-SA-HamedNeural"
RATE = "-4%"

CHAPTERS = [
    (
        "مقدمة: لماذا يحتاج طالب السياسة والقانون إلى الاقتصاد الكلي؟",
        "مرحباً بكم في هذا الإصدار الصوتي التعليمي من استوديو سيفي ستوديو. "
        "الاقتصاد الكلي هو العلم الذي يدرس أداء الاقتصاد الوطني كوحدة متكاملة. "
        "بالنسبة لطالب العلوم السياسية والقانون، ليس الاقتصاد مجرد أرقام ومعادلات، "
        "بل هو الأداة التي تفسر قرارات الحكومات، وصياغة الموازنات العامة، "
        "وتشريع القوانين المالية والضريبية، واستقرار المؤسسات الدستورية."
    ),
    (
        "الفصل الأول: الدائرة الاقتصادية الكلية",
        "في الدائرة الاقتصادية الكلية تتفاعل أربع فئات رئيسية: الأسر التي توفر العمل وتستهلك السلع، "
        "والمؤسسات التي تنتج وتستثمر، والدولة التي تجبي الضرائب وتنفق على المرافق العامة، "
        "والقطاع الخارجي عبر الصادرات والواردات. "
        "فهم هذا الترابط يساعد رجل القانون على تنظيم العقود، وحماية المنافسة، وضمان التوازن الاجتماعي."
    ),
    (
        "الفصل الثاني: الناتج المحلي الإجمالي (GDP)",
        "يُعد الناتج المحلي الإجمالي المؤشر الأهم لقياس حجم النشاط الاقتصادي خلال سنة واحدة. "
        "ويُحسب وفق منهج الإنفاق بالمعادلة الشهيرة: "
        "الناتج يساوي الاستهلاك الخاص، زائد الاستثمار، زائد الإنفاق الحكومي، زائد صافي الصادرات. "
        "ويفرق الاقتصاديون بين الناتج الاسمي بالأسعار الجارية، والناتج الحقيقي بعد استبعاد أثر التضخم."
    ),
    (
        "الفصل الثالث: التضخم والبطالة والسياسة النقدية",
        "التضخم هو الارتفاع المستمر في المستوى العام للأسعار مما يضعف القدرة الشرائية للمواطنين. "
        "أما البطالة فتمثل هدراً في الموارد البشرية وضغطاً اجتماعياً وسياسياً. "
        "هنا يتدخل البنك المركزي بأدوات السياسة النقدية، وعلى رأسها تعديل سعر الفائدة الرئيسي، "
        "لحماية استقرار العملة وضمان التوازن بين النمو والأسعار."
    ),
    (
        "الفصل الرابع: السياسة المالية والموازنة العامة للدولة",
        "تمارس الدولة السياسة المالية عبر قانون المالية السنوي الذي يقرّه البرلمان. "
        "فعندما يتجاوز الإنفاق العام الإيرادات الضريبية يظهر عجز الموازنة، "
        "وهو ما يُموَّل عادة عبر الاقتراض الداخلي أو الخارجي، فتتراكم الديون العامة. "
        "لذلك تُعد الرقابة البرلمانية والقضائية على المال العام حجر الزاوية في دولة القانون."
    ),
    (
        "الفصل الخامس: التجارة الدولية وسعر الصرف",
        "في اقتصاد عالمي مفتوح، يؤثر سعر الصرف في تنافسية الصادرات وتكلفة الواردات، "
        "بينما يعكس ميزان المدفوعات جميع التعاملات المالية مع الخارج. "
        "كما تتحكم الاتفاقيات التجارية الدولية والسياسات الجمركية في السيادة الاقتصادية للدول، "
        "وهي نقطة التقاء مباشرة بين الاقتصاد الكلي والقانون الدولي والعلاقات الدولية."
    ),
    (
        "خاتمة وحقوق الملكية الفكرية",
        "بإتقان هذه المفاهيم السبعة، يصبح طالب الجامعة والسياسة والقانون قادراً على قراءة الأخبار الاقتصادية بوعي، "
        "وتحليل السياسات العمومية بعين نقدية، وربط النص القانوني بواقعه الاقتصادي والاجتماعي. "
        "أُنتج هذا العمل التعليمي بواسطة سيفي ستوديو، جميع حقوق الملكية الفكرية محفوظة لـ saifistudio."
    ),
]


def run(cmd: list[str]) -> None:
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path)
    ], text=True).strip()
    return float(out)


def fmt_vtt_time(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def make_chime(out_path: Path, freq1: int = 523, freq2: int = 659, dur: float = 0.55) -> None:
    """Synthesize a clean, royalty-free two-note studio chime using ffmpeg."""
    filter_expr = (
        f"sine=frequency={freq1}:duration={dur},"
        f"afade=t=in:st=0:d=0.03,afade=t=out:st=0.22:d=0.33,volume=0.14[a];"
        f"sine=frequency={freq2}:duration={dur},"
        f"adelay=110|110,afade=t=in:st=0.11:d=0.03,afade=t=out:st=0.32:d=0.30,volume=0.10[b];"
        f"[a][b]amix=inputs=2:duration=longest:dropout_transition=0"
    )
    run([
        "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo:d=0.8",
        "-filter_complex", filter_expr,
        "-ar", "44100", "-ac", "2", "-t", "0.75",
        str(out_path)
    ])


async def synth_chapter(idx: int, text: str, out_mp3: Path) -> None:
    comm = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE)
    await comm.save(str(out_mp3))


async def main() -> None:
    chime_open = WORK / "chime_open.wav"
    chime_mid = WORK / "chime_mid.wav"
    make_chime(chime_open, 440, 659, 0.7)
    make_chime(chime_mid, 523, 784, 0.5)

    concat_list = WORK / "concat.txt"
    segments: list[Path] = []
    timeline = []
    cursor = 0.0

    # Opening chime
    open_pad = WORK / "open_pad.wav"
    run(["ffmpeg", "-y", "-i", str(chime_open), "-ar", "44100", "-ac", "2", str(open_pad)])
    segments.append(open_pad)
    cursor += ffprobe_duration(open_pad)

    for i, (title, body) in enumerate(CHAPTERS):
        raw_mp3 = WORK / f"ch_{i:02d}.mp3"
        wav_path = WORK / f"ch_{i:02d}.wav"
        print(f"Synthesizing chapter {i + 1}/{len(CHAPTERS)}: {title}")
        await synth_chapter(i, body, raw_mp3)
        run([
            "ffmpeg", "-y", "-i", str(raw_mp3),
            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
            "-ar", "44100", "-ac", "2",
            str(wav_path)
        ])
        dur = ffprobe_duration(wav_path)
        timeline.append({
            "index": i + 1,
            "title": title,
            "text": body,
            "start": round(cursor, 2),
            "end": round(cursor + dur, 2),
        })
        segments.append(wav_path)
        cursor += dur

        if i < len(CHAPTERS) - 1:
            sep = WORK / f"sep_{i:02d}.wav"
            run([
                "ffmpeg", "-y", "-i", str(chime_mid),
                "-af", "apad=pad_dur=0.25",
                "-ar", "44100", "-ac", "2",
                str(sep)
            ])
            segments.append(sep)
            cursor += ffprobe_duration(sep)

    # Concatenate all segments
    with concat_list.open("w", encoding="utf-8") as f:
        for seg in segments:
            f.write(f"file '{seg.as_posix()}'\n")

    voice_track = WORK / "voice_track.wav"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_list), "-c", "copy", str(voice_track)])

    total_dur = ffprobe_duration(voice_track)
    # Soft ambient harmonic bed generated synthetically (no third-party copyright)
    bed_wav = WORK / "ambient_bed.wav"
    run([
        "ffmpeg", "-y", "-f", "lavfi",
        "-i", f"aevalsrc=0.012*sin(2*PI*110*t)+0.008*sin(2*PI*164.81*t)+0.006*sin(2*PI*220*t):s=44100:d={total_dur:.2f}",
        "-af", f"lowpass=f=480,afade=t=in:st=0:d=1.5,afade=t=out:st={max(0, total_dur - 2.0):.2f}:d=2.0",
        "-ac", "2",
        str(bed_wav)
    ])

    final_mp3 = ASSETS / "macro_dub_ar.mp3"
    run([
        "ffmpeg", "-y",
        "-i", str(voice_track),
        "-i", str(bed_wav),
        "-filter_complex", "[0:a][1:a]amix=inputs=2:duration=first:dropout_transition=2,alimiter=limit=0.95",
        "-metadata", "title=الاقتصاد الكلي لطلبة الجامعة والسياسة والقانون",
        "-metadata", "artist=saifistudio",
        "-metadata", "copyright=© 2026 saifistudio",
        "-c:a", "libmp3lame", "-b:a", "128k",
        str(final_mp3)
    ])

    # Write VTT subtitles
    vtt_path = ASSETS / "macro_dub_ar.vtt"
    with vtt_path.open("w", encoding="utf-8") as f:
        f.write("WEBVTT\n\n")
        for item in timeline:
            f.write(f"{fmt_vtt_time(item['start'])} --> {fmt_vtt_time(item['end'])}\n")
            f.write(f"{item['title']}\n{item['text']}\n\n")

    # Write chapters JSON for the web player
    meta_path = ASSETS / "macro_chapters.json"
    meta_path.write_text(
        json.dumps({"duration": round(total_dur, 2), "voice": VOICE, "artist": "saifistudio", "chapters": timeline}, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    print(f"DONE: {final_mp3} ({total_dur:.1f}s)")


if __name__ == "__main__":
    asyncio.run(main())
