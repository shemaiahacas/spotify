import subprocess
import os
import sys

# The list of songs from script.js
songs = [
    "Bruno Mars - Risk It All",
    "Bruno Mars - Too Good To Say Goodbye",
    "Bruno Mars - Why You Wanna Fight",
    "Bruno Mars - Leave the Door Open",
    "Bruno Mars - When I Was Your Man",
    "BTS - Mikrokosmos",
    "BTS - Magic Shop",
    "BTS - Just One Day",
    "BTS - Spring Day",
    "BTS - Life Goes On",
    "Adele - All I Ask", 
    "Olivia Rodrigo - Happier",
    "Justin Bieber - That Should Be Me",
    "Olivia Rodrigo - Traitor",
    "Olivia Rodrigo - Drivers License",
    "Bruno Mars - The Lazy Song",
    "Bruno Mars - 24K Magic",
    "Bruno Mars - That's What I Like",
    "Bruno Mars - Finesse",
    "Cardi B & Bruno Mars - Please Me",
    "Earl Agustin- Dalangin",
    "Flow G - Ebeb", 
    "Skusta Clee - Sa susunod nalang",
    "Le John - Naiilang",
    "Cup of Joe - Misteryoso"
]

def main():
    target_dir = os.path.join(os.path.dirname(__file__), 'source')
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)

    print(f"Directory {target_dir} is ready.")
    
    # Check if yt-dlp.exe exists
    yt_dlp_path = 'yt-dlp'
    if os.path.exists('yt-dlp.exe'):
        yt_dlp_path = '.\\yt-dlp.exe'
        
    for song in songs:
        print(f"\\n[{song}] Downloading...")
        # yt-dlp arguments to search and download the best audio, convert to mp3
        # ytsearch1 searches for the term and downloads the first result
        search_query = f"ytsearch1:{song} audio"
        command = [
            yt_dlp_path,
            search_query,
            "--extract-audio",
            "--audio-format", "mp3",
            "--audio-quality", "192K",
            "-o", os.path.join(target_dir, "%(title)s.%(ext)s"),
            "--no-playlist"
        ]
        
        try:
            result = subprocess.run(command, check=True)
            print(f"[{song}] Successfully downloaded and converted.")
        except subprocess.CalledProcessError as e:
            print(f"[{song}] Failed to download. Error: {e}")
        except FileNotFoundError:
            print(f"Error: yt-dlp or ffmpeg not found in PATH or current directory. Please install them or place their executables here.")
            sys.exit(1)

if __name__ == "__main__":
    main()
