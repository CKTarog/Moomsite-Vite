function Collapse() {
    return (
    <div className="KaraokeInfo">
    <p className="text-center gap-1">
        <a className="btn" data-bs-toggle="collapse" href="#PlaylistDesc" role="button" aria-expanded="false" aria-controls="collapseExample">
        Playlists
        </a>
        <a className="btn" data-bs-toggle="collapse" href="#StreamDesc" role="button" aria-expanded="false" aria-controls="collapseExample">
        Streams
        </a>
    </p>
    <div className="collapse p-2" id="PlaylistDesc">
        <div className="card card-body">
        When Karaokes are Unarchived, it is not kept on their channel. Instead, a fan may have clipped the karoake and put them into a playlist.
        </div>
    </div>
    <div className="collapse p-2" id="StreamDesc">
        <div className="card card-body">
        When Karaokes are Archived, the stream is kept on their channel.
        </div>
    </div>
    </div>
    );
}

export default Collapse;