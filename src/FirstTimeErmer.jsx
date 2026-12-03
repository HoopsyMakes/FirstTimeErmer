import ermSound from "./assets/MyErm.mp3";

/** Called with ```play(audio);```
 *  Refer to https://github.com/HoopsyMakes/FirstTimeErmer/blob/25e6ff2dbc4cfa26b90dc2c9585644c3f082c99f/src/App.jsx
 *  for more info.
 * */
/* export const play = async (audio) => {
  const element = audio.current;
  if (!element) return;

  try {
    element.currentTime = 0;
    await element.play();
    console.log("Audio playback started");
  } catch (error) {
    console.error("Audio playback failed:", error);
  }
}; */

// FIX: Sonarqube linter is whining about: 'audio' is missing in props validation
export const Audio = ({ audio }) => {
  return <audio ref={audio} src={ermSound} preload="auto" />; // Sonarqube linter whines about needing a <track> for captions, safe to ignore
};
