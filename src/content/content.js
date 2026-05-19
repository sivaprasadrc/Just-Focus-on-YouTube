console.log("Just Focus YouTube content script running");

function handleAds(){
    const adShowing = document.querySelector(".ad-showing");
    if(adShowing){
         console.log("Ad detected");
         const skipButton = document.querySelector(".ytp-skip-ad-button");
         if(skipButton){
            console.log("Skip button found");

            skipButton.click();

            console.log("Ad skipped");
         }

    } else {

        console.log("No ad currently");

    }

}

const observer = new MutationObserver(()=>{
    handleAds();
});


//whenever dom change, that time only method is called
observer.observe(document.body,{
    childList:true,
    subtree:true
});

