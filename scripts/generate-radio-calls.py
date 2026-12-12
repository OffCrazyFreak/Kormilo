"""Reads the English radio calls with Kokoro (Apache-2.0) and gives them a VHF sound.
Needs: pip install kokoro-onnx soundfile numpy, ffmpeg, and kokoro-v1.0.onnx with voices-v1.0.bin from the kokoro-onnx releases.
Usage: python generate-radio-calls.py <folder with the two model files> <output folder>"""
import json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
SKIPPER, MARINA, RATE, GAP = "am_michael", "af_heart", 24000, 0.45
SIGN = "no-vay niner, alpha, beesso too, octo ate, oona won, say-tay seven"
G = "Gahleb"
CALLS = {
 "mayday": [
  ("MAYDAY, MAYDAY, MAYDAY.", "Mayday. Mayday. Mayday."),
  ("THIS IS Galeb, Galeb, Galeb, call sign Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven.", f"This is {G}, {G}, {G}. Call sign: {SIGN}."),
  ("MAYDAY Galeb, call sign 9A2817.", f"Mayday, {G}. Call sign: {SIGN}."),
  ("My position is 43 degrees 20 minutes north, 016 degrees 18 minutes east, south of Šolta.", "My position is: four three degrees, two zero minutes north. Zero one six degrees, one eight minutes east. South of Sholta."),
  ("Fire in the engine compartment, we cannot put it out.", "Fire in the engine compartment. We cannot put it out."),
  ("We require immediate assistance, we are preparing to abandon the boat.", "We require immediate assistance. We are preparing to abandon the boat."),
  ("Persons on board: four, all wearing lifejackets.", "Persons on board: four. All wearing life jackets."),
  ("OVER.", "Over."),
 ],
 "pan-pan": [
  ("PAN PAN, PAN PAN, PAN PAN.", "Pahn, pahn. Pahn, pahn. Pahn, pahn."),
  ("ALL STATIONS, ALL STATIONS, ALL STATIONS.", "All stations. All stations. All stations."),
  ("THIS IS Galeb, Galeb, Galeb, call sign 9A2817.", f"This is {G}, {G}, {G}. Call sign: {SIGN}."),
  ("My position is half a mile east of Cape Ploča.", "My position is: half a mile east of Cape Plocha."),
  ("Engine failure, we are at anchor, no immediate danger.", "Engine failure. We are at anchor. No immediate danger."),
  ("We require a tow to Rogoznica.", "We require a tow to Rogoznitsa."),
  ("Persons on board: three.", "Persons on board: three."),
  ("OVER.", "Over."),
 ],
 "securite": [
  ("SECURITE, SECURITE, SECURITE.", "Say-cure-ee-tay. Say-cure-ee-tay. Say-cure-ee-tay."),
  ("ALL STATIONS, ALL STATIONS, ALL STATIONS.", "All stations. All stations. All stations."),
  ("THIS IS Galeb, Galeb, Galeb.", f"This is {G}, {G}, {G}."),
  ("Listen for a navigational warning on channel 72. OUT.", "Listen for a navigational warning on channel seven two. Out."),
  ("SECURITE, SECURITE, SECURITE. ALL STATIONS, THIS IS Galeb.", f"Say-cure-ee-tay. Say-cure-ee-tay. Say-cure-ee-tay. All stations, this is {G}."),
  ("Floating log about 5 metres long sighted at 10 hours 15 minutes, at position 43 degrees 25 minutes north, 016 degrees 20 minutes east, middle of the Split Channel. Danger to navigation.", "Floating log, about five metres long, sighted at ten hours fifteen minutes. At position: four three degrees, two five minutes north. Zero one six degrees, two zero minutes east. Middle of the Split Channel. Danger to navigation."),
  ("OUT.", "Out."),
 ],
 "routine": [
  ("Marina Kaštela, Marina Kaštela, THIS IS Galeb, Galeb. OVER.", f"Marina Kahshtela, Marina Kahshtela. This is {G}, {G}. Over."),
  ("Galeb, THIS IS Marina Kaštela. OVER.", f"{G}, this is Marina Kahshtela. Over.", MARINA),
  ("We will arrive in about 20 minutes, our boat is 8 metres long, we need a berth for one night. OVER.", "We will arrive in about twenty minutes. Our boat is eight metres long. We need a berth for one night. Over."),
  ("Galeb, message received. Berth at pier B, a deckhand is waiting for you at the entrance. OVER.", f"{G}, message received. Berth at pier B. A deck hand is waiting for you at the entrance. Over.", MARINA),
  ("Received, pier B. Thank you, OUT.", "Received, pier B. Thank you. Out."),
 ],
}
# The speech band of a VHF set, pressed flat, with a little of its hiss.
RADIO = "[0:a]highpass=f=350,lowpass=f=2900,acompressor=threshold=-22dB:ratio=6:attack=4:release=80:makeup=6[v];anoisesrc=r=24000:a=0.006:c=pink,highpass=f=500,lowpass=f=2900[n];[v][n]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-17:TP=-2"
def main(models, out):
    tts = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))
    out.mkdir(parents=True, exist_ok=True); result = {}
    for call, lines in CALLS.items():
        audio, at, shown = [], 0.0, []
        for text, spoken, *voice in lines:
            reply = bool(voice)
            samples, _ = tts.create(spoken, voice=voice[0] if reply else SKIPPER, speed=0.95, lang="en-us")
            shown.append({"start": round(at, 2), "text": text, **({"reply": True} if reply else {})})
            audio += [samples.astype(np.float32), np.zeros(int(RATE * GAP), dtype=np.float32)]
            at += len(samples) / RATE + GAP
        wav = out / f"{call}.wav"; sf.write(wav, np.concatenate(audio), RATE)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-filter_complex", RADIO, "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "32k", "-map_metadata", "-1", str(out / f"{call}.mp3")], check=True)
        wav.unlink(); result[call] = shown; print(call, round(at, 1), "s", (out / f"{call}.mp3").stat().st_size)
    (out / "lines.json").write_text(json.dumps(result, ensure_ascii=False, indent=1))
if __name__ == "__main__": main(Path(sys.argv[1]), Path(sys.argv[2]))
