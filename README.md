About the project
1. This extension handles the youtube video by skiping or neglecting the ads
2. the intruping ad is neglected and the video is resumed from where it got intrupted



Three Major Scenarios having edge cases
1. Video Starts with the ad
2. Video Intrupted by the ad in the middel
3. Video starting or Intrupted with the ad, the same video is having default saved start time


What i learnt
1. Browser events
2. The HTML5 video API
3. DOM mutations
4 Timing and race conditions
5. State management across reloads 


Mutation Observer
START SCRIPT
│
├── print startup message
│
├── define checkAdState()
│
├── create observer
│
├── start observing DOM
│
└── WAIT...

     DOM changes happen
            ↓
     observer callback fires
            ↓
     checkAdState() runs
            ↓
     logs appear


   