
//AI app with LLM, RAG piplines, AI ML projects
console.log("Just Focus YouTube content script running");
let reloadStatus = false;

let currentVideoUrl;



const observer = new MutationObserver(()=>{
    handleAds();
});


//whenever dom change, that time only method is called
observer.observe(document.body,{
    childList:true,
    subtree:true
});

async function handleAds(){//Method
           
    let alreadyReloaded;
    let resumeTime;
    let adShowing = document.querySelector(".ad-showing");
    let video = document.querySelector("video");
    let time;
    
    
    if(adShowing){
    console.log('Showing Ad : '+Boolean(adShowing)+' Current Time : from sessionStorage : '+formatTime(sessionStorage.getItem("time")));
    }else if(video){
    console.log('Showing Video whose reload status is '+sessionStorage.getItem("reloadStatus")+ ': and Current Time : '+formatTime(video.currentTime)+' from sessionStorage time : '+formatTime(sessionStorage.getItem("time")));
    video.currentTime
    }


    if(!adShowing&&video){
      if(sessionStorage.getItem("reloadStatus")=="false" ||sessionStorage.getItem("reloadStatus")==null){
        ticktickTime(video);
      }else if(sessionStorage.getItem("reloadStatus")=="true" ){
         sessionStorage.reloadStatus = false;
        if(sessionStorage.getItem("currentVideoUrl")==location.href){
        resumeTime = sessionStorage.getItem("time");
        console.log("Setting the time after reload to : "+formatTime(resumeTime));
        video.currentTime = resumeTime;
        ticktickTime(video);
        }else if(sessionStorage.getItem("currentVideoUrl")!=location.href){
            sessionStorage.removeItem("time");
            sessionStorage.removeItem("reloadStatus");
            sessionStorage.removeItem("currentVideoUrl");
            console.log("Video changed. Session data cleared.");
        }
        
        
       
        
      }

      
    }else if(adShowing){
        location.reload();
        reloadStatus = true;
        sessionStorage.reloadStatus = reloadStatus;
        console.log("Reloading page due to ad  "+reloadStatus);
     
        
    }



}

function ticktickTime(video){
video.addEventListener("timeupdate", () => {
    sessionStorage.setItem("time", video.currentTime);
    sessionStorage.currentVideoUrl = location.href;
    console.log(formatTime(video.currentTime));
});
}















function formatTime(totalSeconds) {
    totalSeconds = Math.floor(totalSeconds);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [
        String(hours).padStart(2, '0'),
        String(minutes).padStart(2, '0'),
        String(seconds).padStart(2, '0')
    ].join(':');
}

