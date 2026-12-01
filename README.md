# FirstTimeErmer tool

## Status:
Repurposed as an Erm counter. Might be modified to have FirsttimeErmer at the same time, if Anny wants that.

ErmCounter - Done apart from one security thing that needs to be understood.

## How to use with OBS:
Add the page URL as a browser source.

URL: https://hoopsymakes.github.io/FirstTimeErmer/

Width: 1400

Height: 144

Permissions: No access to OBS (Better safe than sorry).

Add the following CSS to Custom CSS. 
```css
body { background-color: rgba(0, 0, 0, 0); margin: 0px auto; overflow: hidden; }
p{
text-shadow: 0 0 12px #ff0000, 0 0 20px #0000ff; 
color:#FFCCFF;  
font-family: "Nunito", sans-serif;
font-weight:750;
text-align: center;
}
```

Reference image:
<img width="794" height="1193" alt="image" src="https://github.com/user-attachments/assets/ff6ac4b2-7af3-4c34-ad8a-9ce80be60490" />

## Quirks
- Pressing refresh button resets counter. (Same with restarting OBS)
- 10 seconds of no Erm hides the widget.
- 1 Erm is needed to show the widget for said 10 seconds.
- Chat bot Erm counts (such as combo) for the counter. (Fix is possible but takes a few hours)

### Credits
1. [Anny](https://www.twitch.tv/anny) - The Idea
2. Hoopsy - The Coding
3. #Femboys in Discord - For emotional support and a reminder to refresh my API key.
4. Puntherline - Fixed double connection issue.
5. Adesi - Help with understanding a security issue.

#### To Anny
Thanks for giving me an idea to code! This should be as reliable as github pages is.
If you want me to make the FirsttimeErmer thing onto this too, DM or @ me (hoopsy).


### FirstTimeErmer stuff (It's not in the current code, but the code needed for it is backed up to a text file in this repo.)
Changing the mp3 is a very nerm thing. Me teaching you how to do it takes about 15-30 minutes. Afterwards, it takes ~3-5 minutes to change the mp3 unless github is down. 

I can run you through it when the thing is done though.

Sorgy it's not hot swappable. I'd make an entire OBS source or maybe learn stream elements to do this, but that's a LOT of work.
