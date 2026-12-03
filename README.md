# FirstTimeErmer tool

## Status:
FirsttimeErmer - Waiting for approval by anny.

ErmCounter - Done.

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
font-weight:750;
text-align: center;
}
```

Reference image:
<img width="794" height="1193" alt="image" src="https://github.com/user-attachments/assets/ff6ac4b2-7af3-4c34-ad8a-9ce80be60490" />

## Quirks
- Starting stream resets counter (It resets when you are live, not when you are starting to go live).
- 10 seconds of no Erm hides the widget.
- 1 Erm is needed to show the widget for said 10 seconds.
- Chat bot Erm counts (such as combo) for the counter. (Fix is possible but takes a few hours)

## Contributing
### Requirement to participate:
Note: Erm counter is about done. No more work needs to be done on it unless Anny wants something added to it. Please avoid refactors, especially when sonarscanner says there's nothing wrong.
1. Be prepared to have your contribution be in vain, or removed in the future.
2. If you're not familiar with coding projects, don't take big tasks. Sometimes ideas are enough.
3. Zero AI generated code and everything suggested by AI should be researched **well** before applying the code in practice. 
4. Hoopsy takes tasks first. Please respect their opinion on the shape the project takes.
### How you get a task
The way you get a task to complete in this project is by engaging in the #Femboys channel in Anny's discord server.
You have an idea of improvement or implementation of an **issue** discussed. Keep things that are done untouched, unless it **has** to be touched.

## Anny's current task
- Decide whether or not the project should do the FirsttimeErmer sound effect. (It's like 20 minutes of coding from being done)

Currently there is being discussed, how to reset the Erm counter in an unobstructing way. 

- Pick your favorite from these, or give another idea:
1. Resets when stream starts (current)
2. Resets when the number is clicked in the interact view of a browser source. (or the Erm image too, if you don't want the sound effect in this project)
3. go back to the old way, which resets every time you close OBS, change the properties or colors of the browser source, or press the refresh button in OBS.

- Lastly, how we should go about making this a StreamElement. It looks like it is possible to do.

Contact me via @ or DM for anything about these. I won't bite c:


### Credits
1. [Anny](https://www.twitch.tv/anny) - The Idea
2. Hoopsy - The Coding
3. #Femboys in Discord - For emotional support and a reminder to refresh my API key.
4. Puntherline - Fixed double connection issue.
5. Adesi - Help with understanding a security issue.
6. otus - CSS genius, got the file picker to be inside the Erm gif.

#### To Anny
Thanks for giving me an idea to code! This should be as reliable as github pages is.
If you have any thoughts on this, DM or @ me (hoopsy).


### FirstTimeErmer stuff 
So far it's done to the point that you can add your own mp3. And the sound playing on FirsttimeErmer event has been confirmed to work smoothly in an earlier point in time. Saving and using the sound file has not been done yet. Once that is done, the tool is done.
