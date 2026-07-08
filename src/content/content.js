console.log("Just Focus YouTube content script running");

const observer = new MutationObserver(()=>{
    handleAds();
});


//whenever dom change, that time only method is called
observer.observe(document.body,{
    childList:true,
    subtree:true
});

function handleAds(){//Method
       
    
    let alreadyReloaded;
    let resumeTime;

    let adShowing = document.querySelector(".ad-showing");
    let video = document.querySelector("video");
    let time;



    console.log("video type - "+(adShowing?"ad":"video"));
    
    alreadyReloaded = sessionStorage.getItem("alreadyReloaded");
    if(!adShowing && video && alreadyReloaded!="true"){
        
        time = video.currentTime;
        sessionStorage.setItem("time", time);
        console.log("current time is : "+time);
    }
    sessionStorage.setItem("resumeTime", sessionStorage.getItem("time"));
    if(adShowing && video.currentTime!==Number(sessionStorage.getItem("resumeTime"))){
         console.log("Ad detected");
         console.log("Reloading page...");
         
        

         location.reload();
          sessionStorage.setItem("alreadyReloaded", "true");
    } else {

        console.log("No ad currently");

    }


    resumeTime = sessionStorage.getItem("resumeTime");
    alreadyReloaded = sessionStorage.getItem("alreadyReloaded");
    console.log("Video Reload Status - "+alreadyReloaded);
    console.log("resumeTime - "+resumeTime, typeof resumeTime);
    if(alreadyReloaded && video && !adShowing && resumeTime>0){
      console.log(video.readyState);

      if (video.readyState >= 1 && video.currentTime > 5) {
        console.log("shall we............set");

        if (resumeTime > 0) {
          video.currentTime = Number(resumeTime);
          console.log("Resumed at:", resumeTime);
        }

        sessionStorage.removeItem("resumeTime");
        sessionStorage.removeItem("alreadyReloaded");
      } else if (video.currentTime > 5) {
        video.addEventListener("loadedmetadata", () => {
          video.currentTime = Number(resumeTime);
          //sessionStorage.removeItem("resumeTime");
          sessionStorage.removeItem("alreadyReloaded");
        });
      }
    }


    
   



}
