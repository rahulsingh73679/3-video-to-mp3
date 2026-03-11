const { createFFmpeg, fetchFile } = FFmpeg;

const ffmpeg = createFFmpeg({
log:true,
corePath:"https://unpkg.com/@ffmpeg/core-mt@0.12.6/dist/ffmpeg-core.js"
});

let videoFile;

const dropzone = document.getElementById("dropzone");
const input = document.getElementById("fileInput");

dropzone.addEventListener("dragover",e=>{
e.preventDefault();
});

dropzone.addEventListener("drop",e=>{
e.preventDefault();
videoFile = e.dataTransfer.files[0];
});

input.addEventListener("change",()=>{
videoFile = input.files[0];
});

document.getElementById("convertBtn").onclick = convert;

async function convert(){

if(!videoFile){
alert("Select a video first");
return;
}

const status = document.getElementById("status");
const bar = document.getElementById("bar");

status.innerText="Loading engine...";

if(!ffmpeg.isLoaded()){
await ffmpeg.load();
}

ffmpeg.setProgress(({ratio})=>{
bar.style.width = (ratio*100)+"%";
});

status.innerText="Converting...";

ffmpeg.FS("writeFile","input.mp4",await fetchFile(videoFile));

await ffmpeg.run(
"-i","input.mp4",
"-vn",
"-acodec","libmp3lame",
"-q:a","2",
"output.mp3"
);

const data = ffmpeg.FS("readFile","output.mp3");

const url = URL.createObjectURL(
new Blob([data.buffer],{type:"audio/mp3"})
);

const link = document.getElementById("downloadBtn");

link.href=url;
link.download="audio.mp3";
link.style.display="inline-block";

status.innerText="Conversion Complete";
}
