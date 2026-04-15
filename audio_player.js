const songFileMap = {
    "Risk It All": "Bruno Mars - Risk It All (Lyrics).mp3",
    "Too Good To Say Goodbye": "Bruno Mars - Too Good To Say Goodbye [Audio].mp3",
    "Why You Wanna Fight": "Bruno Mars - Why You Wanna Fight？ [Official Audio].mp3",
    "Leave the Door Open": "Leave the door open.mp3",
    "When I Was Your Man": "Bruno Mars - When I Was Your Man (Audio).mp3",
    "Mikrokosmos": "소우주 (Mikrokosmos).mp3",
    "Magic Shop": "Magic Shop.mp3",
    "Just One Day": "Just One Day.mp3",
    "Spring Day": "[MP3] BTS (방탄소년단) – 봄날 (Spring Day).mp3",
    "Life Goes On": "BTS - Life Goes On (Audio).mp3",
    "All I Ask": "All I Ask.mp3",
    "Happier": "happier.mp3",
    "That Should Be Me": "That Should Be Me.mp3",
    "Traitor": "Olivia Rodrigo - traitor (Lyric Video).mp3",
    "Drivers License": "drivers license.mp3",
    "The Lazy Song": "Bruno Mars - The Lazy Song (Audio).mp3",
    "24K Magic": "Bruno Mars - 24K Magic (Audio).mp3",
    "That's What I Like": "That's What I Like- Bruno Mars (Audio Oficial).mp3",
    "Finesse": "Bruno Mars - Finesse (Official Audio).mp3",
    "Please Me": "Cardi B & Bruno Mars - Please Me (Official Audio).mp3",
    "Dalangin": "Dalangin by Earl Agustin (Lyrics).mp3",
    "Ebeb": "Zack Tabudlo - Pano (Lyric Video).mp3",
    "Sa susunod nalang": "Sa Susunod Na Lang LYRIC VIDEO - Skusta Clee ft. Yuri (Prod. by Flip-D).mp3",
    "Naiilang": "Kung Alam Mo Lang - Bandang Lapis 🎸 ｜ Best Tagalog Songs of All Time ｜ OPM Love Playlist.mp3",
    "Misteryoso": "Misteryoso - Cup of Joe (Official Music Video).mp3"
};

const globalAudio = new Audio();
let isAudioPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
    const playPauseBtn = document.querySelector('#playing-overlay .play-pause');
    if (playPauseBtn) {
        // Strip duplicate event listeners by replacing the node
        const newPlayBtn = playPauseBtn.cloneNode(true);
        playPauseBtn.parentNode.replaceChild(newPlayBtn, playPauseBtn);
        
        newPlayBtn.addEventListener('click', () => {
            if (globalAudio.paused) {
                globalAudio.play();
                isAudioPlaying = true;
                newPlayBtn.innerHTML = '&#10074;&#10074;';
            } else {
                globalAudio.pause();
                isAudioPlaying = false;
                newPlayBtn.innerHTML = '&#9654;';
            }
        });
    }

    const prevBtn = document.getElementById('prev-track-btn');
    const nextBtn = document.getElementById('next-track-btn');

    function skipTrack(direction) {
        if (!window.currentPlayingSongName || typeof libraryTracks === 'undefined') return;
        const currentIndex = libraryTracks.findIndex(s => s.title === window.currentPlayingSongName);
        if (currentIndex !== -1) {
            let nextIndex = currentIndex + direction;
            if (nextIndex >= libraryTracks.length) nextIndex = 0;
            if (nextIndex < 0) nextIndex = libraryTracks.length - 1;
            const nextSong = libraryTracks[nextIndex];
            if (window.triggerSongPlay) {
                window.triggerSongPlay(nextSong.title, nextSong.artist, nextSong.color);
            }
        }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => skipTrack(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => skipTrack(1));

    const songRows = document.querySelectorAll('.songs-list .song-row');
    songRows.forEach((row) => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            const songName = row.querySelector('.song-name').innerText;
            const songArtist = row.querySelector('.song-artist').innerText;
            const songColor = row.querySelector('.song-thumb').style.background;
            if(window.triggerSongPlay) window.triggerSongPlay(songName, songArtist, songColor);
        });
    });

    const progressBarContainer = document.querySelector('#playing-overlay .progress-bar');
    if (progressBarContainer) {
        progressBarContainer.addEventListener('click', (e) => {
            const width = progressBarContainer.clientWidth;
            const clickX = e.offsetX;
            if (globalAudio.duration) {
                globalAudio.currentTime = (clickX / width) * globalAudio.duration;
            }
        });
    }
    
    const volumeBarContainer = document.querySelector('#playing-overlay .volume-bar');
    const volumeFill = document.querySelector('#playing-overlay .volume');
    if (volumeBarContainer && volumeFill) {
        // Set initial volume default
        globalAudio.volume = 0.6;
        volumeFill.style.width = '60%';

        let isDraggingVolume = false;

        const updateVolume = (e) => {
            const rect = volumeBarContainer.getBoundingClientRect();
            let clickX = e.clientX - rect.left;
            if (clickX < 0) clickX = 0;
            if (clickX > rect.width) clickX = rect.width;
            
            const volumeLevel = clickX / rect.width;
            globalAudio.volume = volumeLevel;
            volumeFill.style.width = (volumeLevel * 100) + '%';
        };

        volumeBarContainer.addEventListener('mousedown', (e) => {
            isDraggingVolume = true;
            updateVolume(e);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDraggingVolume) updateVolume(e);
        });

        document.addEventListener('mouseup', () => {
            isDraggingVolume = false;
        });
    }
    globalAudio.addEventListener('timeupdate', () => {
        if (!globalAudio.duration) return;
        const currentMins = Math.floor(globalAudio.currentTime / 60);
        const currentSecs = Math.floor(globalAudio.currentTime % 60);
        document.querySelectorAll('#playing-overlay .time')[0].innerText = currentMins + ':' + (currentSecs < 10 ? '0' : '') + currentSecs;
        
        const progressPercent = (globalAudio.currentTime / globalAudio.duration) * 100;
        document.querySelector('#playing-overlay .progress').style.width = progressPercent + '%';
        
        syncLyrics();
    });

    function syncLyrics() {
        const lines = Array.from(document.querySelectorAll('.lyrics-lines p')).filter(p => p.innerText.trim() !== '');
        if (lines.length === 0 || !globalAudio.duration) return;

        let activeIndex = -1;
        
        // Check if we have real timestamps for this song
        const hasTimestamps = lines.some(p => p.hasAttribute('data-time'));
        
        if (hasTimestamps) {
            lines.forEach((line, index) => {
                const time = parseFloat(line.getAttribute('data-time') || "0");
                if (globalAudio.currentTime >= time) {
                    activeIndex = index;
                }
            });
            if (globalAudio.currentTime < parseFloat(lines[0].getAttribute('data-time') || "0")) {
                activeIndex = -1; 
            }
        } else {
            // Fallback: Start lyrics closely after song starts and end before it ends completely
            const startTime = globalAudio.duration * 0.05;
            const endTime = globalAudio.duration * 0.90;
            const durationForLyrics = endTime - startTime;
            
            if (globalAudio.currentTime < startTime) {
                activeIndex = 0;
            } else if (globalAudio.currentTime >= endTime) {
                activeIndex = lines.length - 1;
            } else {
                const progress = (globalAudio.currentTime - startTime) / durationForLyrics;
                activeIndex = Math.floor(progress * lines.length);
            }
            if (activeIndex < 0) activeIndex = 0;
            if (activeIndex >= lines.length) activeIndex = lines.length - 1;
        }

        let changed = false;
        lines.forEach((line, index) => {
            if (index === activeIndex) {
                if (!line.classList.contains('active-lyric')) {
                    line.classList.add('active-lyric');
                    changed = true;
                }
            } else {
                line.classList.remove('active-lyric');
            }
        });

        // Scroll to active line
        if (changed) {
            const activeLine = document.querySelector('.active-lyric');
            const container = document.querySelector('.lyrics-section');
            if (activeLine && container) {
                // If it's the very first line and we have timestamps, special behavior to offset from top
                const scrollPos = activeLine.offsetTop - container.offsetTop - (container.clientHeight / 2.5) + (activeLine.clientHeight / 2);
                container.scrollTo({ top: Math.max(0, scrollPos), behavior: 'smooth' });
            }
        }
    }

    globalAudio.addEventListener('loadedmetadata', () => {
        const totalMins = Math.floor(globalAudio.duration / 60);
        const totalSecs = Math.floor(globalAudio.duration % 60);
        document.querySelectorAll('#playing-overlay .time')[1].innerText = totalMins + ':' + (totalSecs < 10 ? '0' : '') + totalSecs;
    });
});

window.currentPlayingSongName = null;

// Override triggerSongPlay
const originalTriggerSongPlay = window.triggerSongPlay;
window.triggerSongPlay = function(songName, songArtist, songColor) {
    if (originalTriggerSongPlay) originalTriggerSongPlay(songName, songArtist, songColor);

    window.currentPlayingSongName = songName;
    const fileName = songFileMap[songName];
    if (fileName) {
        globalAudio.src = 'source/' + fileName;
        globalAudio.play();
        isAudioPlaying = true;
        const playBtn = document.querySelector('#playing-overlay .play-pause');
        if(playBtn) playBtn.innerHTML = '&#10074;&#10074;';
    } else {
        console.error("Song file not mapped for:", songName);
        globalAudio.src = 'source/' + songName + '.mp3';
        globalAudio.play().catch(e => console.error(e));
        
        const playBtn = document.querySelector('#playing-overlay .play-pause');
        if(playBtn) playBtn.innerHTML = '&#10074;&#10074;';
    }
};
