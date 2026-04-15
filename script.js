// Album data with songs
const albums = [
    {
        id: 1,
        name: "Bruno Mars Hits",
        artist: "Bruno Mars",
        color: "linear-gradient(135deg, #f5e6e8 0%, #ffc0cb 25%, #ffb6d9 50%, #f0e6f6 75%, #e6d7f0 100%)",
        songs: [
            { title: "Risk It All", artist: "Bruno Mars", duration: "3:15" },
            { title: "Too Good To Say Goodbye", artist: "Bruno Mars", duration: "4:12" },
            { title: "Why You Wanna Fight", artist: "Bruno Mars", duration: "3:40" },
            { title: "Leave the Door Open", artist: "Bruno Mars", duration: "4:02" },
            { title: "When I Was Your Man", artist: "Bruno Mars", duration: "3:33" }
        ]
    },
    {
        id: 2,
        name: "BTS",
        artist: "BTS",
        color: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)",
        songs: [
            { title: "Mikrokosmos", artist: "BTS", duration: "3:44" },
            { title: "Magic Shop", artist: "BTS", duration: "4:36" },
            { title: "Just One Day", artist: "BTS", duration: "4:00" },
            { title: "Spring Day", artist: "BTS", duration: "4:34" },
            { title: "Life Goes On", artist: "BTS", duration: "3:27" }
        ]
    },
    {
        id: 3,
        name: "Ema Songs",
        artist: "Ema",
        color: "linear-gradient(to right, #fa709a 0%, #fee140 100%)",
        songs: [
            { title: "All I Ask", artist: "Ema", duration: "4:31" },
            { title: "Happier", artist: "Ema", duration: "2:55" },
            { title: "That Should Be Me", artist: "Ema", duration: "3:52" },
            { title: "Traitor", artist: "Ema", duration: "3:49" },
            { title: "Drivers License", artist: "Ema", duration: "4:02" }
        ]
    },
    {
        id: 4,
        name: "Rides Songs",
        artist: "Rides",
        color: "linear-gradient(to top, #30cfd0 0%, #330867 100%)",
        songs: [
            { title: "The Lazy Song", artist: "Rides", duration: "3:15" },
            { title: "24K Magic", artist: "Rides", duration: "3:46" },
            { title: "That's What I Like", artist: "Rides", duration: "3:26" },
            { title: "Finesse", artist: "Rides", duration: "3:37" },
            { title: "Please Me", artist: "Rides", duration: "3:20" }
        ]
    },
    {
        id: 5,
        name: "Random Fav Songs",
        artist: "Random Fav",
        color: "linear-gradient(to right, #b8cbb8 0%, #b465da 33%, #cf6cc9 66%, #ee609c 100%)",
        songs: [
            { title: "Dalangin", artist: "Random Fav", duration: "4:14" },
            { title: "Ebeb", artist: "Random Fav", duration: "3:52" },
            { title: "Sa susunod nalang", artist: "Random Fav", duration: "4:36" },
            { title: "Naiilang", artist: "Random Fav", duration: "3:28" },
            { title: "Misteryoso", artist: "Random Fav", duration: "4:40" }
        ]
    }
];

// Library tracks - all songs from Popular Tracks section
const libraryTracks = [
    { title: "Risk It All", artist: "Bruno Mars", album: "Bruno Mars Hits", date: "Apr 14, 2026", duration: "3:15", color: "linear-gradient(135deg, #f5e6e8 0%, #ffc0cb 25%, #ffb6d9 50%, #f0e6f6 75%, #e6d7f0 100%)" },
    { title: "Too Good To Say Goodbye", artist: "Bruno Mars", album: "Bruno Mars Hits", date: "Apr 14, 2026", duration: "4:12", color: "linear-gradient(135deg, #f5e6e8 0%, #ffc0cb 25%, #ffb6d9 50%, #f0e6f6 75%, #e6d7f0 100%)" },
    { title: "Why You Wanna Fight", artist: "Bruno Mars", album: "Bruno Mars Hits", date: "Apr 14, 2026", duration: "3:40", color: "linear-gradient(135deg, #f5e6e8 0%, #ffc0cb 25%, #ffb6d9 50%, #f0e6f6 75%, #e6d7f0 100%)" },
    { title: "Leave the Door Open", artist: "Bruno Mars", album: "Bruno Mars Hits", date: "Apr 14, 2026", duration: "4:02", color: "linear-gradient(135deg, #f5e6e8 0%, #ffc0cb 25%, #ffb6d9 50%, #f0e6f6 75%, #e6d7f0 100%)" },
    { title: "When I Was Your Man", artist: "Bruno Mars", album: "Bruno Mars Hits", date: "Apr 14, 2026", duration: "3:33", color: "linear-gradient(135deg, #f5e6e8 0%, #ffc0cb 25%, #ffb6d9 50%, #f0e6f6 75%, #e6d7f0 100%)" },
    { title: "Mikrokosmos", artist: "BTS", album: "BTS", date: "Apr 14, 2026", duration: "3:44", color: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)" },
    { title: "Magic Shop", artist: "BTS", album: "BTS", date: "Apr 14, 2026", duration: "4:36", color: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)" },
    { title: "Just One Day", artist: "BTS", album: "BTS", date: "Apr 14, 2026", duration: "4:00", color: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)" },
    { title: "Spring Day", artist: "BTS", album: "BTS", date: "Apr 14, 2026", duration: "4:34", color: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)" },
    { title: "Life Goes On", artist: "BTS", album: "BTS", date: "Apr 14, 2026", duration: "3:27", color: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)" },
    { title: "All I Ask", artist: "Ema", album: "Ema Songs", date: "Apr 14, 2026", duration: "4:31", color: "linear-gradient(to right, #fa709a 0%, #fee140 100%)" },
    { title: "Happier", artist: "Ema", album: "Ema Songs", date: "Apr 14, 2026", duration: "2:55", color: "linear-gradient(to right, #fa709a 0%, #fee140 100%)" },
    { title: "That Should Be Me", artist: "Ema", album: "Ema Songs", date: "Apr 14, 2026", duration: "3:52", color: "linear-gradient(to right, #fa709a 0%, #fee140 100%)" },
    { title: "Traitor", artist: "Ema", album: "Ema Songs", date: "Apr 14, 2026", duration: "3:49", color: "linear-gradient(to right, #fa709a 0%, #fee140 100%)" },
    { title: "Drivers License", artist: "Ema", album: "Ema Songs", date: "Apr 14, 2026", duration: "4:02", color: "linear-gradient(to right, #fa709a 0%, #fee140 100%)" },
    { title: "The Lazy Song", artist: "Rides", album: "Rides Songs", date: "Apr 14, 2026", duration: "3:15", color: "linear-gradient(to top, #30cfd0 0%, #330867 100%)" },
    { title: "24K Magic", artist: "Rides", album: "Rides Songs", date: "Apr 14, 2026", duration: "3:46", color: "linear-gradient(to top, #30cfd0 0%, #330867 100%)" },
    { title: "That's What I Like", artist: "Rides", album: "Rides Songs", date: "Apr 14, 2026", duration: "3:26", color: "linear-gradient(to top, #30cfd0 0%, #330867 100%)" },
    { title: "Finesse", artist: "Rides", album: "Rides Songs", date: "Apr 14, 2026", duration: "3:37", color: "linear-gradient(to top, #30cfd0 0%, #330867 100%)" },
    { title: "Please Me", artist: "Rides", album: "Rides Songs", date: "Apr 14, 2026", duration: "3:20", color: "linear-gradient(to top, #30cfd0 0%, #330867 100%)" },
    { title: "Dalangin", artist: "Random Fav", album: "Random Fav Songs", date: "Apr 14, 2026", duration: "4:14", color: "linear-gradient(to right, #b8cbb8 0%, #b465da 33%, #cf6cc9 66%, #ee609c 100%)" },
    { title: "Ebeb", artist: "Random Fav", album: "Random Fav Songs", date: "Apr 14, 2026", duration: "3:52", color: "linear-gradient(to right, #b8cbb8 0%, #b465da 33%, #cf6cc9 66%, #ee609c 100%)" },
    { title: "Sa susunod nalang", artist: "Random Fav", album: "Random Fav Songs", date: "Apr 14, 2026", duration: "4:36", color: "linear-gradient(to right, #b8cbb8 0%, #b465da 33%, #cf6cc9 66%, #ee609c 100%)" },
    { title: "Naiilang", artist: "Random Fav", album: "Random Fav Songs", date: "Apr 14, 2026", duration: "3:28", color: "linear-gradient(to right, #b8cbb8 0%, #b465da 33%, #cf6cc9 66%, #ee609c 100%)" },
    { title: "Misteryoso", artist: "Random Fav", album: "Random Fav Songs", date: "Apr 14, 2026", duration: "4:40", color: "linear-gradient(to right, #b8cbb8 0%, #b465da 33%, #cf6cc9 66%, #ee609c 100%)" }
];

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const albumCards = document.querySelectorAll('.album-card');
    const albumOverlay = document.getElementById('album-overlay');
    const closeButton = document.getElementById('close-overlay');
    const closePlayingButton = document.getElementById('close-playing');
    const playingOverlay = document.getElementById('playing-overlay');
    const navLibrary = document.getElementById('nav-library');
    const navHome = document.getElementById('nav-home');
    const contentScroll = document.querySelector('.content-scroll');

    // Add click event to each album card
    albumCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            openAlbumOverlay(albums[index]);
        });
    });

    // Close album overlay when clicking the close button
    closeButton.addEventListener('click', closeAlbumOverlay);

    // Close album overlay when clicking outside the content
    albumOverlay.addEventListener('click', function(e) {
        if (e.target === this) {
            closeAlbumOverlay();
        }
    });

    // Close playing overlay when clicking the close button
    if (closePlayingButton) {
        closePlayingButton.addEventListener('click', function() {
            playingOverlay.classList.remove('overlay-active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close playing overlay when clicking outside
    if (playingOverlay) {
        playingOverlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('overlay-active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Prevent closing when clicking inside the content
    const overlayContent = document.querySelector('.overlay-content');
    if (overlayContent) {
        overlayContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    const playingContent = document.querySelector('.playing-content');
    if (playingContent) {
        playingContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Handle Library navigation
    navLibrary.addEventListener('click', function(e) {
        e.preventDefault();
        showLibraryView();
        updateNavActive(navLibrary, navHome);
    });

    // Handle Home navigation
    navHome.addEventListener('click', function(e) {
        e.preventDefault();
        showHomeView();
        updateNavActive(navHome, navLibrary);
    });
});

function updateNavActive(activeLink, inactiveLink) {
    activeLink.classList.add('active');
    inactiveLink.classList.remove('active');
}

function showLibraryView() {
    const contentScroll = document.querySelector('.content-scroll');
    
    // Build HTML for all library songs
    let libraryHTML = '<h2>Your Library</h2><div class="songs-list"><div class="list-header"><span>#</span><span>Title</span><span>Album</span><span>Date added</span><span>Duration</span></div>';
    
    libraryTracks.forEach((song, index) => {
        libraryHTML += `
            <div class="song-row">
                <div class="song-number">${index + 1}</div>
                <div class="song-title-col">
                    <div class="song-thumb" style="background: ${song.color}"></div>
                    <div class="song-info-text">
                        <span class="song-name">${song.title}</span>
                        <span class="song-artist">${song.artist}</span>
                    </div>
                </div>
                <div class="song-album">${song.album}</div>
                <div class="song-date">${song.date}</div>
                <div class="song-duration">${song.duration}</div>
            </div>
        `;
    });

    libraryHTML += '</div>';
    contentScroll.innerHTML = libraryHTML;

    // Add click event listeners to song rows
    const songRows = contentScroll.querySelectorAll('.song-row');
    songRows.forEach((row) => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            const songName = row.querySelector('.song-name').innerText;
            const songArtist = row.querySelector('.song-artist').innerText;
            const songThumb = row.querySelector('.song-thumb').style.background;

            // Trigger play logic (same as before)
            triggerSongPlay(songName, songArtist, songThumb);
        });
    });
}

function showHomeView() {
    location.reload(); // Reload to show home view with albums
}

function triggerSongPlay(songName, songArtist, songColor) {
    // Show player
    const playingOverlay = document.querySelector('#playing-overlay');
    playingOverlay.classList.add('overlay-active');

    // Update player UI
    document.querySelector('#playing-overlay .player-song-name').innerText = songName;
    document.querySelector('#playing-overlay .player-artist-name').innerText = songArtist;
    document.querySelector('#playing-overlay .player-art').style.background = songColor;



    // Reset player state
    const playPauseBtn = document.querySelector('#playing-overlay .play-pause');
    playPauseBtn.innerHTML = '&#9654;'; // Play icon
    
    // Reset progress
    const playerProgress = document.querySelector('#playing-overlay .progress');
    const playerTimeCurrent = document.querySelectorAll('#playing-overlay .time')[0];
    playerProgress.style.width = '0%';
    playerTimeCurrent.innerText = '0:00';

    document.body.style.overflow = 'hidden';
}

function openAlbumOverlay(album) {
    const overlay = document.getElementById('album-overlay');
    const overlayArt = document.getElementById('overlay-art');
    const overlayAlbumName = document.getElementById('overlay-album-name');
    const overlayArtistName = document.getElementById('overlay-artist-name');
    const overlaySongs = document.getElementById('overlay-songs');

    // Set album info
    overlayArt.style.background = album.color;
    overlayAlbumName.textContent = album.name;
    overlayArtistName.textContent = album.artist;

    // Build songs list
    let songsHTML = '<div class="list-header"><span>#</span><span>Title</span><span>Artist</span><span>Duration</span></div>';
    
    album.songs.forEach((song, index) => {
        songsHTML += `
            <div class="song-row">
                <div class="song-number">${index + 1}</div>
                <div class="song-title-col">
                    <div class="song-info-text">
                        <span class="song-name">${song.title}</span>
                        <span class="song-artist">${song.artist}</span>
                    </div>
                </div>
                <div class="song-album">${song.artist}</div>
                <div class="song-duration">${song.duration}</div>
            </div>
        `;
    });

    overlaySongs.innerHTML = songsHTML;

    // Add click event listeners to song rows
    const songRows = overlaySongs.querySelectorAll('.song-row');
    songRows.forEach((row) => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            const songName = row.querySelector('.song-name').innerText;
            const songArtist = row.querySelector('.song-artist').innerText;
            
            // Close album overlay and open player
            overlay.classList.remove('overlay-active');
            triggerSongPlay(songName, songArtist, album.color);
        });
    });

    // Show overlay
    overlay.classList.add('overlay-active');
    document.body.style.overflow = 'hidden';
}

function closeAlbumOverlay() {
    const overlay = document.getElementById('album-overlay');
    overlay.classList.remove('overlay-active');
    document.body.style.overflow = 'auto';
}
