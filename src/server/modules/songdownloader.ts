import { langStringDefault } from "../../shared/lang";
import {exec} from "child_process";
import fs from 'fs';
import YoutubeMp3Downloader from 'youtube-mp3-downloader'
// @ts-ignore
import youtubeDuration from 'youtube-duration'
import fetch from 'node-fetch';
import {app, getIp} from "./web";
import express from 'express';
import { WEB_DATA_PORT_EXTERNAL } from "../../shared/web";
import {system} from "./system";
import {SONG_FOLDER, SONG_FOLDER_NAME, YOUTUBE_LIMIT_ACCESS} from "../../shared/songdonwloader";
import {NoSQLbase} from "./nosql";
export const youtubeKey = 'AIzaSyD0esQbj0Em7yLi_gq3gFiYiYoe7Q9-Yds';
import {getAudioDurationInSeconds} from 'get-audio-duration'
export const downloadSong = (url: string): Promise<{status: boolean, res: string, id?: string, new: boolean}> => {
    if(url.includes('spotify')) return downloadSpotifySong(url);
    if(url.includes('youtube.com') || url.includes('youtu.be')) return downloadYoutubeSong(url);
    return new Promise(resolve => {resolve({status: false, res: langStringDefault("songdownloader.243d4b3140ae130f2efdef73b1abb935"), new: false})}); // 🈶 "Spotify and YouTube links are supported"
}

export let songsBlock = new NoSQLbase<string>('songsBlock')
export let songsData = new NoSQLbase<{id: string, name: string, duration: number, owner?: number}>('songsData')

interface YouTubeVideoDataFull {
    "kind": string,
    "etag": string,
    "items": YouTubeVideoData[],
    "pageInfo": {
        "totalResults": number,
        "resultsPerPage": number
    }
}

interface YouTubeVideoData {
    "kind": string,
    "etag": string,
    "id": string,
    "snippet": {
        "publishedAt": string,
        "channelId": string,
        "title": string,
        "description": string,
        "thumbnails": {
            [key: string]: {
                "url": string,
                "width": number,
                "height": number
            }
        },
        "channelTitle": string,
        "tags": string[],
        "categoryId": string,
        "liveBroadcastContent": string,
        "localized": {
            "title": string,
            "description": string
        }
    },
    "contentDetails": {
        "duration": string,
        "dimension": string,
        "definition": string,
        "caption": "true" | "false",
        "licensedContent": boolean,
        "contentRating": {},
        "projection": string
    },
    "statistics": {
        "viewCount": string,
        "likeCount": string,
        "dislikeCount": string,
        "favoriteCount": string,
        "commentCount": string
    }
}

interface YouTubeVideoInfo {
    id: string,
    duration: number,
    likes: number,
    views: number,
    dislikes: number,
    comments: number,
    title: string
}

let lastVideoData = new Map<string, YouTubeVideoInfo>()

// Function to get song duration
export const getSongDuration = async (id: string): Promise<number> => {
    // Fetch duration from API if available, as files are not stored locally
    // const response = await fetch(`http://localhost:YOUR_API_PORT/song/duration?id=${id}`);
    // const data = await response.json();
    return 30000;
};

export const getSongData = (id: string) => {
    const item = songsData.data.find(q => q.id === id);
    if (!item) return null;
    return { ...item, name: system.filterInput(item.name) };
};

// Function to check if the song exists by calling the URL
export const getSongExists = async (id: string): Promise<boolean> => {
    const url = getSongUrl(id);
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
    } catch {
        return false;
    }
};

// Function to get song URL from the R2 bucket
export const getSongUrl = (id: string): string => {
    return `https://zeroday.ws/files/opus/${id}.opus`;
};

// Function to get song URL for a player
export const getSongPlayerUrl = (player: PlayerMp, id: string): string => {
    return getSongUrl(id);
};

// Function to download YouTube song and use the API
export const downloadYoutubeSong = (realUrl: string): Promise<{ status: boolean, res: string, id?: string, new: boolean }> => {
    return new Promise(async (resolve) => {

        const url = youtube_parser(realUrl);

        if (songsBlock.data.find(q => q.toLowerCase() == url.toLowerCase())) {
            return resolve({ // 🈶 "This link is blocked by the project administration"
                status: false,
                res: langStringDefault("songdownloader.d509dffbee30c64745ee3c2a67f5f82c"), // 🈶 "This link is blocked by the project administration"
                new: false
            });
        }

        if (blockId.has(url)) {
            return resolve({ // 🈶 "This song is already being uploaded by another player, please wait"
                status: false,
                res: langStringDefault("songdownloader.6a76d92ac9e139d446abc79763363bbd"), // 🈶 "This song is already being uploaded by another player, please wait"
                new: false
            });
        }

        const data = await getYoutubeVideoData(url);
        if (!data) {
            return resolve({ // 🈶 "Data could not be retrieved from the YouTube server. Check if the link is correct"
                status: false,
                res: langStringDefault("songdownloader.51556982d6f84e6be236d9e0ad93c904"), // 🈶 "Data could not be retrieved from the YouTube server. Check if the link is correct"
                new: false
            });
        }
        if (data.views < YOUTUBE_LIMIT_ACCESS.viewsCount) {
            return resolve({
                status: false,
                res: langStringDefault("songdownloader.c29a337da2d0cb0fc8f3c1f29836dc3f", YOUTUBE_LIMIT_ACCESS.viewsCount),
                new: false
            });
        }
        if (data.duration < YOUTUBE_LIMIT_ACCESS.durationMinSeconds) {
            return resolve({
                status: false,
                res: langStringDefault("songdownloader.843e2a349673872eb80075d60922878d", system.secondsToString(YOUTUBE_LIMIT_ACCESS.durationMinSeconds)),
                new: false
            });
        }
        if (data.duration > YOUTUBE_LIMIT_ACCESS.durationMaxSeconds) {
            return resolve({
                status: false,
                res: langStringDefault("songdownloader.e29029da97e62b25f9012ce152a0f0dd", system.secondsToString(YOUTUBE_LIMIT_ACCESS.durationMaxSeconds)),
                new: false
            });
        }
        if (data.likes < YOUTUBE_LIMIT_ACCESS.likesCount) {
            return resolve({
                status: false,
                res: langStringDefault("songdownloader.cf29db9561f61e8b47a01445213de559", YOUTUBE_LIMIT_ACCESS.likesCount),
                new: false
            });
        }
        if ((((data.likes + data.dislikes) / 100) * data.dislikes) < YOUTUBE_LIMIT_ACCESS.dislikePercent) {
            return resolve({
                status: false,
                res: langStringDefault("songdownloader.63d24c85ac50cf1114f59aa502c94e25", YOUTUBE_LIMIT_ACCESS.dislikePercent),
                new: false
            });
        }

        // Check if the song already exists on the R2 bucket
        const songExists = await getSongExists(url);
        if (songExists) {
            let songIndex = songsData.data.findIndex(z => z.id === url);
            if (songIndex === -1) {
                const songUrl = await getSongUrl(url);

                let q = songsData.data.findIndex(z => z.id === url);
                let c: typeof songsData.data[number] = { id: url, duration: data.duration, name: system.filterInput(data.title) };
                if (q > -1) songsData.data[q] = c;
                else songsData.data.push(c);
                songsData.save();
    
                return resolve({
                    status: true,
                    res: songUrl,
                    id: url,
                    new: true
                });
            }

            return resolve({
                status: true,
                res: getSongUrl(url),
                id: url,
                new: false
            });
        }

        // Call your API to convert the YouTube video
        try {
            const response = await fetch(`https://api.services-gta5onyx.com/youtube/convert?youtube_url=${encodeURIComponent(realUrl)}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const result = await response.json();

            if (response.ok) {
                let q = songsData.data.findIndex(z => z.id === url);
                let c: typeof songsData.data[number] = { id: url, duration: data.duration, name: system.filterInput(data.title) };
                if (q > -1) songsData.data[q] = c;
                else songsData.data.push(c);
                songsData.save();

                return resolve({
                    status: true,
                    res: result.opus_url,
                    id: url,
                    new: true
                });
            } else {
                return resolve({ // 🈶 "An error occurred while loading"
                    status: false,
                    res: result.error || langStringDefault("songdownloader.0847f72e653e32867412d86edd739846"), // 🈶 "An error occurred while loading"
                    new: false
                });
            }
        } catch (error) {
            system.debug.error(`Error downloading music ${error}`);
            return resolve({ // 🈶 "An error occurred while loading"
                status: false,
                res: langStringDefault("songdownloader.b36a65d6e7f798e2455f9f6945d8c3e6"), // 🈶 "An error occurred while loading"
                new: false
            });
        }

    });
};

export const getYoutubeVideoData = (id: string): Promise<YouTubeVideoInfo> => {
    return new Promise(resolve => {
        if(lastVideoData.get(id)) return resolve(lastVideoData.get(id))
        fetch(`https://www.googleapis.com/youtube/v3/videos?id=${id}&key=${youtubeKey}&part=contentDetails,statistics,snippet`).then(q => {
            q.json().then((data: YouTubeVideoDataFull) => {
                if(!data || !data.items || data.items.length == 0) {
                    lastVideoData.set(id, null);
                    setTimeout(() => {
                        lastVideoData.delete(id);
                    }, 120 * 60000)
                    return resolve(null)
                }
                const item = data.items[0]
                const stats = item.statistics
                let res: YouTubeVideoInfo = {
                    duration: youtubeDuration.toSecond(item.contentDetails.duration),
                    id: id,
                    likes: parseInt(stats.likeCount),
                    dislikes: parseInt(stats.dislikeCount),
                    comments: parseInt(stats.commentCount),
                    views: parseInt(stats.viewCount),
                    title: item.snippet.title
                }

                lastVideoData.set(id, res);
                setTimeout(() => {
                    lastVideoData.delete(id);
                }, 120 * 60000)
                return resolve(res)
            }).catch((error => {
                console.log(error)
                lastVideoData.set(id, null);
                setTimeout(() => {
                    lastVideoData.delete(id);
                }, 120 * 60000)
            }))
        })
    })
}
export const testSong = `spotify:track:0bHYVW240JigrvsuzsCCve`
// setTimeout(() => {
//     downloadSong(testSong).then(url => {
//         console.log(`Song URL -> ${url.res}`)
//     })
// }, 1000)

function youtube_parser(url: string){
    let regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    let match = url.match(regExp);
    return (match&&match[7].length==11)? match[7] : null;
}
let blockId = new Map<string, boolean>();

export const downloadSpotifySong = (url: string): Promise<{status: boolean, res: string, id?: string, new: boolean}> => {
    return new Promise((resolve) => {
        if (!fs.existsSync(SONG_FOLDER)) fs.mkdirSync(SONG_FOLDER);
        if(!url.includes('spotify.com')){
            let data = url.split(':');
            if(data.length !== 3) return resolve({status: false, res: langStringDefault("songdownloader.2b5e277ba41291b3d3623bf6a9b77dad"), new: false}); // 🈶 "The Spotify link is incorrectly listed"
            if(data[0] !== 'spotify') return resolve({status: false, res: langStringDefault("songdownloader.eafc3be9cda4e5729a5ed5eb1e49ee17"), new: false}); // 🈶 "The Spotify link is incorrectly listed"
            if(data[1] !== 'track') return resolve({status: false, res: langStringDefault("songdownloader.403b7fb0abfb0802eb14a85d2673da46"), new: false}); // 🈶 "The Spotify link is incorrectly listed"
            url = `https://open.spotify.com/track/${url.split(':')[2]}`;
        } else {
            if(url.indexOf('https://open.spotify.com/track/') !== 0) return resolve({status: false, res: langStringDefault("songdownloader.d53bbdc3b645564f095c1ff33608104b"), new: false}); // 🈶 "The Spotify link is incorrectly listed"
        }
        url = url.split('?')[0];
        let id = url.split(`/track/`)[1];
        if(blockId.has(id)) return resolve({status: false,res: langStringDefault("songdownloader.2363eb8b7f3dca54478650f8e2d17a71"), new: false}) // 🈶 "This song is already being uploaded by another player, please wait"
        if(songsBlock.data.find(q => q.toLowerCase() == id.toLowerCase())) return resolve({status: false,res: langStringDefault("songdownloader.836cd401ebc460ac5e79980818d577c0"), new: false}); // 🈶 "This link is blocked by the project administration"
        if(fs.existsSync(`${SONG_FOLDER}${id}.mp3`) && getSongData(id)) return resolve({status: true, res: `http://${getIp()}:${WEB_DATA_PORT_EXTERNAL}/${SONG_FOLDER_NAME}/${id}.mp3`, id, new: false})
        const targetDir = `${SONG_FOLDER}${id}`
        if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir);
        blockId.set(id, true)
        exec(`spotifydl ${url} -o ${targetDir}`, async (err, out, res) => { // 🈶 "Incorrect data was received while loading"
            console.log(`error: ${err}`)
            console.log(`out: ${out}`)
            console.log(`res: ${res}`)
            blockId.delete(id)
            let str = res.split('\n')
            let r = str.find(q => q.includes('Song: '));
            if(!r) return resolve({status: false,res: langStringDefault("songdownloader.22fca0e4f6f99bf4c86687dd1125cf5b"), new: false}); // 🈶 "Incorrect data was received while loading"
            let name = r.split(' Song: ')[1].replace(/\\/g, '');
            if(!name) return resolve({status: false,res: langStringDefault("songdownloader.ff91da7a3d44f4fc94f6148bf7d0217b"), new: false}); // 🈶 "Failed to retrieve information while booting"
            
            let fileName = name+'.mp3';
            console.log(`filename: ${fileName}`)
            let newFilename = `${id}.mp3`
            console.log(`newfilename: ${newFilename}`)
            const resRenFilename = fs.readdirSync(targetDir)[0];
            console.log(`resRenFilename: ${resRenFilename}`)
            if(!resRenFilename) return resolve({status: false, res: langStringDefault("songdownloader.bebd6a341f25ac2c3ec1141d414bddf3"), new: false}) // 🈶 "An error occurred, please try again"
            console.log(`rename from ${targetDir}/${resRenFilename} to ${SONG_FOLDER}${newFilename}`)
            
            //fs.rename(`${targetDir}/${resRenFilename}`, `${SONG_FOLDER}${newFilename}`, async function(err) {
                setTimeout(() => {
                    //fs.rmdirSync(targetDir, { recursive: true });
                }, 100)
                if(err) {
                    system.debug.error(err);
                    return resolve({status: false, res: langStringDefault("songdownloader.da62cdf9e11ae0598ad4941ddccec914"), new: false}) // 🈶 "An error occurred, please try again"
                }
                let q = songsData.data.findIndex(z => z.id === id);
                let c: typeof songsData.data[number] = {id, duration: await getSongDuration(id), name: system.filterInput(name)}
                if(q > -1){
                    songsData.data[q] = c;
                } else {
                    songsData.data.push(c)
                }
                songsData.save()
                return resolve({status: true, res: `http://${getIp()}:${WEB_DATA_PORT_EXTERNAL}/${SONG_FOLDER_NAME}/${targetDir}/${fileName}`, id, new: true})
            //});

        })
    })

}

app.use('/'+SONG_FOLDER_NAME, express.static(SONG_FOLDER, {
    setHeaders: (req, res) => {
        req.setHeader('Access-Control-Allow-Origin', '*');
    }
}));
