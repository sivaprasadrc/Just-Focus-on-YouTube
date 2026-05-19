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