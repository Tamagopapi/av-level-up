/*
  SQ5 topic: routing and monitor mixes.
  See consoles-sq5.js for how levels, [square brackets] and pages work.
*/
window.setTopic("consoles", {
  id: "sq5-routing",
  name: "Routing and monitor mixes",
  summary: "Send the right channels to the right people, and to the right sockets.",
  lesson: [
    {
      id: "mixes",
      level: 1,
      title: "One channel, many mixes",
      body: [
        "Every channel can go to the main LR mix and to 12 more mixes, with a different level in each one.",
        "On an analog desk, each aux is a row of knobs. On the SQ5 you pick a mix, and the faders become that row."
      ],
      path: [
        ["Channel", "Lav, handheld or playback"],
        ["Send level", "How much goes to this mix"],
        ["Mix", "LR, aux or group"],
        ["Socket", "Speaker, wedge or recorder"]
      ],
      points: [
        "Press [LR] or a [Mix] key. The faders now show each channel's level in that mix.",
        "The Master strip sets the overall level of the mix you picked.",
        "After a Standard reset, mixes 1 to 8 are auxes and mixes 9 to 12 are groups."
      ],
      pages: [10, 13, 123]
    },
    {
      id: "fade",
      level: 1,
      title: "Pre-fade or post-fade",
      body: [
        "A post-fade send follows the channel's fader in the LR mix. Pull the lav down in the room and it drops in that mix too.",
        "A pre-fade send doesn't follow that fader, so the people on stage keep hearing the same thing while you mix the room."
      ],
      steps: [
        "Press the [Mix] key for the mix you want to change.",
        "Hold the [Pre Fade] key.",
        "Press the [Sel] key of a channel to switch its send between pre and post."
      ],
      points: [
        "On the [Routing] screen, a green bar is pre-fade and a pink bar is post-fade.",
        "After a Standard reset, aux sends are pre-fade.",
        "[Mute] silences the channel completely. Don't use it when you only want a mic out of the room."
      ],
      tip: "Monitor mixes are usually pre-fade. Effects sends are usually post-fade.",
      pages: [13, 45, 50, 123]
    },
    {
      id: "build",
      level: 1,
      title: "Build a monitor mix",
      body: ["Work on one person's mix at a time, and always finish by going back to LR."],
      steps: [
        "Press the [Mix] key for that person's aux.",
        "Raise the faders of the channels they need to hear.",
        "Set the overall level on the Master strip.",
        "Press [PAFL] on the Master strip to hear the mix in your headphones.",
        "Press [LR] before you touch the faders again."
      ],
      points: ["If you forget the last step, your next fader move changes the monitor and not the room."],
      tip: "Ask what the person needs before you add anything. Bring levels up slowly, because an open mic near a wedge can feed back.",
      pages: [13, 94]
    },
    {
      id: "outputs",
      level: 2,
      title: "Send a mix to a socket",
      body: ["A mix makes no sound until it is patched to an output. This is the same grid you used for inputs, on a different tab."],
      steps: [
        "Press the [I/O] screen key.",
        "Touch [Outputs], then [Mix Outs].",
        "Turn on [Patch].",
        "Touch the block where the mix on the left meets the socket at the top."
      ],
      points: [
        "The SQ5 has 12 XLR outputs, plus A and B on 1/4\" jacks.",
        "After a Standard reset, Aux 1 to 4 are on sockets 1 to 4, and Main LR is on 11 and 12.",
        "Aux 5 to 7 are stereo, so they use two sockets each, from 5 to 10. Matrix 1 is on A and B."
      ],
      pages: [7, 21, 23, 24, 123]
    },
    {
      id: "sends",
      level: 2,
      title: "See every send at once",
      body: ["When something is missing from a mix, look at the sends of that channel before you touch anything."],
      points: [
        "Hold [CH to All Mix] to see the selected channel's level in every mix across the faders. Let go to return.",
        "For more detail, press [Routing] and touch the send levels. You get [On/Off], [Pre/Post], level and pan for each mix.",
        "An outlined bar means the channel is not assigned to that mix, so raising its level does nothing there.",
        "To assign or unassign a channel quickly, hold [Assign] and press its [Sel] key."
      ],
      pages: [13, 45, 50]
    },
    {
      id: "source",
      level: 2,
      title: "What the aux hears",
      body: ["Pre-fade only means \"before the fader\". Your EQ and compressor can still reach the stage. Each aux has a setting that decides."],
      steps: [
        "Select the aux and press [Routing].",
        "Touch [Aux Snd].",
        "Touch the [Channel Source] value and choose where the aux takes its signal."
      ],
      points: [
        "Post Preamp: only the gain affects it.",
        "Post EQ: also the high-pass filter, gate, insert and EQ. This is the Standard reset setting.",
        "Post Compressor: also the compressor.",
        "Post Delay/AMM: all channel processing."
      ],
      pages: [48, 123]
    },
    {
      id: "record",
      level: 3,
      title: "A record feed with its own level",
      body: [
        "A matrix is a mix made from other mixes. Feed it from Main LR and you get a copy of the room mix with its own level and processing."
      ],
      steps: [
        "Select the matrix and press [Routing].",
        "Touch the matrix sources and assign Main LR.",
        "Choose pre or post with the [Pre/Post] button.",
        "Set the level, then check which output the matrix is patched to."
      ],
      points: [
        "Post-fade: the LR master also changes the recording. Pre-fade: it doesn't.",
        "You can also record on a USB drive in the SQ-Drive port. Stereo recordings come from USB outputs 1 and 2, which carry Main LR by default."
      ],
      tip: "A room mix can sound wrong on a recording, because loud sources in the room need less help from the speakers. For an important recording, a separate aux gives you more control.",
      pages: [45, 51, 111, 123]
    },
    {
      id: "buses",
      level: 3,
      title: "Aux, group, mono, stereo",
      body: ["You decide how the 12 mixes are divided. Do it before you build the show, because it moves things around."],
      steps: [
        "Press [Setup] and touch [Mixer Config].",
        "Touch [Bus Config] to change how many mixes are groups and how many are auxes.",
        "Touch [Mix Stereo] to switch a mix between mono and stereo.",
        "Touch [Apply]."
      ],
      points: [
        "More groups means fewer auxes, because they share the same 12.",
        "Auxes always take the first [Mix] keys and groups take the rest.",
        "Aux keys light blue and group keys light magenta."
      ],
      pages: [86, 87]
    }
  ],
  tasks: [
    {
      id: "task-monitors",
      level: 1,
      title: "Build two monitor mixes",
      intro: "Use the test show from the first topic: four lavs, two handhelds and Playback. Aux 1 is for the presenter and Aux 2 is for the panel.",
      steps: [
        "Open SQ MixPad, pick [Offline], then [Connect].",
        "Touch [Aux 1] on the right. Bring up Playback, then a little of HH 1 and HH 2.",
        "Touch [Aux 2]. Bring up HH 1 and HH 2 for audience questions, and keep the lavs down.",
        "Touch [Main LR] to go back. Say why this step matters.",
        "Open [Routing] and look at Mix Sends on Ip1. Say what the green lines above 1 to 8 tell you.",
        "Compare them with the pink line above LR."
      ],
      fallback: "No MixPad today? Draw a table: channels down the side, LR, Aux 1 and Aux 2 across the top. Fill in off, low, medium or high.",
      checked: "Screen names and send colours seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "That the faders switch to Aux 1 as soon as you touch it. This is how the desk works, but it wasn't visible in the MixPad screens we checked."
    },
    {
      id: "task-outputs",
      level: 2,
      title: "Move a wedge to another socket",
      intro: "The panel's wedge is plugged into output socket 4, but Aux 2 comes out of socket 2.",
      steps: [
        "Open [IO Patch], then [Outputs], then [Mix Out]. Keep [Local] selected at the top.",
        "Find Aux1 to Aux4 on the left. Say which socket each one feeds.",
        "Turn on [Patch].",
        "Clear what is on socket 4, then patch Aux2 to socket 4.",
        "Decide whether Aux2 should also stay on socket 2, and say why.",
        "Say how you would prove it works before the panel walks on."
      ],
      fallback: "On paper: write an output list with socket, mix and what is plugged in. Then make the change and circle it.",
      checked: "Screen names and the default output patch seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "How MixPad reacts if you patch a second mix to a socket that is already in use. That is why the task clears it first."
    },
    {
      id: "task-record",
      level: 3,
      title: "Give the client a record feed",
      intro: "The client's recorder needs the room mix. Moving your LR master must not change the recording.",
      steps: [
        "Find matrix 1 in MixPad. It is called MTX 1.",
        "Assign Main LR to it.",
        "Choose pre or post for that send, and say why.",
        "Open [IO Patch], then [Outputs], then [Mix Out]. Scroll down and find which sockets matrix 1 feeds.",
        "Say which cable you would run from the desk to the recorder.",
        "Name one thing in the room mix that could sound wrong on the recording."
      ],
      fallback: "On paper: draw the path from the channels to the recorder, and mark every place where the level can change.",
      checked: "The names MTX 1, IO Patch, Outputs and Mix Out seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "The exact MixPad steps for assigning a mix to a matrix. The lesson shows how the desk does it."
    }
  ],
  questions: [
    {
      id: "r-wrong-mix",
      level: 1,
      weak: "Going back to LR after a monitor change",
      ask: "You push up the Lav 1 fader. Nothing changes in the room, but the presenter says their wedge just got louder. What happened, and what do you press?",
      answer: "An aux is still selected, so the faders are controlling the monitor mix. Put the fader back where it was, then press [LR].",
      why: "The faders always control the mix that is selected. Look at which mix key is lit before you move anything.",
      pages: [13, 87]
    },
    {
      id: "r-follows",
      level: 1,
      weak: "Changing a send from post-fade to pre-fade",
      ask: "Each time you lower HH 1 in the room, it also disappears from the wedge on Aux 1. What is wrong, and how do you fix it?",
      answer: "That send is post-fade. Press the [Mix] key for Aux 1, hold [Pre Fade], and press [Sel] on HH 1.",
      why: "Post-fade sends follow the channel's level in LR. Pre-fade sends don't.",
      pages: [13, 50]
    },
    {
      id: "r-missing",
      level: 1,
      weak: "Finding a source missing from a monitor",
      ask: "The room hears Playback perfectly, but the presenter hears none of it in Aux 1. Name the first two things you check.",
      answer: "Press the [Mix] key for Aux 1. Check that the Playback fader is up in that mix, then check that Playback is assigned to it.",
      why: "The room is fine, so the source, gain and patch are fine. The problem is between the channel and that one mix.",
      pages: [13, 45]
    },
    {
      id: "r-overall",
      level: 1,
      weak: "Changing the overall level of a monitor",
      ask: "The presenter says: \"The balance is perfect, I just need all of it louder.\" What do you move?",
      answer: "Press the [Mix] key for their aux, then raise the Master strip.",
      why: "The Master strip controls the whole mix, so the balance stays the same. Raising each channel would mean building it again.",
      pages: [13]
    },
    {
      id: "r-mute",
      level: 1,
      weak: "Mute or fader with pre-fade monitors",
      ask: "You press [Mute] on HH 1 to take it out of the room. The person on stage says it vanished from their wedge too, even though the send is pre-fade. Why, and what should you do instead?",
      answer: "Mute silences the whole channel, in every mix. Pull its fader down in [LR] instead.",
      why: "A pre-fade send ignores the fader but not the mute.",
      pages: [13]
    },
    {
      id: "r-colour",
      level: 2,
      weak: "Reading send colours on the Routing screen",
      ask: "On the [Routing] screen, the bars for Aux 2 are green on every lav except Lav 3, which is pink. What does that tell you?",
      answer: "Lav 3 goes to Aux 2 post-fade and the others go pre-fade. Touch its send levels and change [Pre/Post].",
      why: "Pink is post-fade, so Lav 3 would move in the wedge whenever you move it in the room.",
      pages: [45, 50]
    },
    {
      id: "r-output",
      level: 2,
      weak: "Checking the output patch",
      ask: "Aux 2 shows level on its meter, but the wedge is silent. You swapped the cable and the wedge itself works. Where do you look on the desk?",
      answer: "Press [I/O], touch [Outputs], then [Mix Outs]. Check that Aux 2 is patched to the socket the wedge is plugged into.",
      why: "The meter proves the mix is good. What is left is the path from the mix to the socket.",
      pages: [23, 24]
    },
    {
      id: "r-all-mixes",
      level: 2,
      weak: "Seeing one channel's level in every mix",
      ask: "You want to know, in one look, how much Lav 1 is being sent to every mix. What do you press?",
      answer: "Press [Sel] on Lav 1, then hold [CH to All Mix]. The faders show its level in each mix until you let go.",
      why: "It is quicker and safer than opening each mix in turn, because you return to where you were.",
      pages: [13, 50]
    },
    {
      id: "r-source",
      level: 2,
      weak: "Choosing where an aux takes its signal",
      ask: "The panel says the lavs sound squashed in their wedge. You are compressing the lavs for the room. How do you keep the compressor out of Aux 2?",
      answer: "Select Aux 2, press [Routing], touch [Aux Snd], and set [Channel Source] to Post EQ.",
      why: "Post EQ is taken before the compressor. Your EQ still reaches the wedge. Choose Post Preamp if you don't want that either.",
      pages: [45, 48]
    },
    {
      id: "r-record",
      level: 3,
      weak: "Keeping a record feed steady with a matrix",
      ask: "The recorder is fed from a matrix that gets Main LR. Whenever you lower the LR master, the recording gets quieter. What do you change?",
      answer: "Set the Main LR send to that matrix to pre-fade with [Pre/Post].",
      why: "Post-fade, the matrix follows the LR master. That is useful for subwoofers or fill speakers, but not for a recording.",
      pages: [51]
    },
    {
      id: "r-usb",
      level: 3,
      weak: "What SQ-Drive records by default",
      ask: "You record in stereo to a USB drive in the desk. The client wanted a special mix from an aux, but the file contains the room mix. Why, and where do you fix it?",
      answer: "Stereo recording takes USB outputs 1 and 2, which carry Main LR by default. Go to [I/O], [Outputs], [Mix Outs], open the USB sockets, and patch the aux to 1 and 2.",
      why: "The recorder doesn't choose a mix. It records whatever is patched to those two outputs.",
      pages: [23, 111]
    },
    {
      id: "r-buses",
      level: 3,
      weak: "Changing the number of auxes and groups",
      ask: "A show needs 10 monitor mixes, but the desk is set to 8 auxes and 4 groups. Where do you change it, and what else moves?",
      answer: "Press [Setup], touch [Mixer Config], then [Bus Config]. Set 10 auxes and 2 groups, and touch [Apply]. The groups move to [Mix] keys 11 and 12.",
      why: "There are 12 mixes to share. Auxes always come first on the keys, so the groups shift along.",
      pages: [86, 87]
    }
  ]
});
