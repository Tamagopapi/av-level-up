/*
  SQ5 topic: the full test show. It joins the four earlier topics into one event.
  See consoles-sq5.js for how levels, [square brackets] and pages work.
*/
window.setTopic("consoles", {
  id: "sq5-test-show",
  name: "Full test show",
  summary: "Build a complete event from an empty desk, then keep it running.",
  lesson: [
    {
      id: "brief",
      level: 1,
      title: "Turn the brief into a list",
      body: [
        "The show: four wireless lavs, two handhelds, laptop playback, a record feed and two monitor mixes.",
        "Before you touch the desk, write down what comes in and what goes out. Every button you press later comes from this list."
      ],
      path: [
        ["Inputs", "Lavs 1 to 4, handhelds 5 and 6, playback on ST1"],
        ["Mixes", "Main LR, Aux 1 presenter, Aux 2 panel"],
        ["Control", "DCA 1 panel, DCA 2 handhelds, mute group 1 all mics"],
        ["Outputs", "Main 11 and 12, wedges 1 and 2, recorder A and B"]
      ],
      points: [
        "This list uses the Standard reset patch, so most of the patching is already done.",
        "After that reset, Aux 1 and 2 are on sockets 1 and 2, Main LR is on 11 and 12, and matrix 1 is on A and B."
      ],
      tip: "Ask three questions early: who speaks first, who needs to hear what, and who gets the recording.",
      pages: [21, 123]
    },
    {
      id: "order",
      level: 1,
      title: "Build in the same order every time",
      body: ["A fixed order means you don't forget anything when people talk to you. It follows the signal from the socket to the speaker."],
      steps: [
        "Start clean: [Setup], [Mixer Config], [Role], choose Standard and touch [Reset].",
        "Patch and name the inputs. Give each type of source its own colour.",
        "Set gain with [PAFL], one source at a time.",
        "Bring up the LR mix, then the two monitor mixes.",
        "Assign the DCAs and the mute group.",
        "Set up the record feed.",
        "Store the first scene."
      ],
      points: [
        "Reset clears the current mix. It doesn't delete stored scenes, but it does turn off every safe.",
        "If the desk isn't yours, ask before you reset it, and store the current state first."
      ],
      tip: "A good target is to build the whole show in 20 minutes. Get it right first. Speed comes from doing it in the same order each time.",
      pages: [103, 122, 123]
    },
    {
      id: "linecheck",
      level: 1,
      title: "Check every line",
      body: ["A line check answers one question for each source: does the right sound arrive on the right channel? Mixing comes later."],
      steps: [
        "Keep the faders down. Ask someone to speak into Lav 1.",
        "Press [PAFL] on channel 1. Listen, and watch the meter.",
        "Check that it really is Lav 1 and not another mic.",
        "Set the gain, then go to the next one.",
        "Finish with playback. Listen to both the left and right sides."
      ],
      points: ["By default PAFL listens before the fader, so you can check a mic while the room hears nothing."],
      tip: "Write a tick on your list for every line you hear. Don't trust \"it worked yesterday\".",
      pages: [13, 94]
    },
    {
      id: "outputs",
      level: 2,
      title: "Prove every output",
      body: ["Inputs are only half of it. Send something you know to each output, one at a time, and go and listen."],
      steps: [
        "Press [Setup], touch [Audio], then [Talkback]. Assign talkback to Aux 1 only.",
        "Hold [Talk] and speak. Only the presenter's wedge should answer.",
        "Do the same for Aux 2, then for LR.",
        "For a steady signal, use [SigGen] in the same place. Set [Level] low before you unmute it."
      ],
      points: [
        "Talkback goes to every mix that is assigned to it. Check the list again before the audience comes in.",
        "The signal generator can send sine, white noise, pink noise and band-pass noise."
      ],
      tip: "Warn people on stage before you send noise to a wedge. Mute the generator and unassign it when you finish.",
      pages: [96, 97]
    },
    {
      id: "speech",
      level: 2,
      title: "Make speech clear, then copy it",
      body: ["Four lavs of the same model need nearly the same settings. Make one good, copy it to the others, then adjust each voice."],
      steps: [
        "Select Lav 1. Switch in the [HPF] and raise its frequency until the rumble goes and the voice still sounds natural.",
        "Hold [Copy] and press the [Sel] key of Lav 1.",
        "Hold [Paste] and press the [Sel] key of Lav 2, then 3, then 4.",
        "Listen to each one and make small changes."
      ],
      points: ["The high-pass filter goes from 20 Hz to 2 kHz. After a Standard reset it is off, and set to 100 Hz."],
      tip: "For speech, many engineers start between 80 and 120 Hz. Every mic, voice and room is different, so trust your ears.",
      pages: [13, 34, 123]
    },
    {
      id: "faults",
      level: 2,
      title: "Find a fault fast",
      body: ["Follow the signal and cut the problem in half. The first question is always the same: does the channel show level?"],
      steps: [
        "No level on the meter: the problem is before the channel. Check the mic, receiver, cable, patch and gain.",
        "Level on the meter but no sound: the problem is after it. Check mute, fader and DCA.",
        "Then check that the channel is assigned to that mix.",
        "Then check that the mix is patched to the right output."
      ],
      points: [
        "A flashing mute key means a DCA or mute group is muting the channel.",
        "If one mix has the source and another doesn't, the input is fine. Look only at the mix that is missing it."
      ],
      tip: "Change one thing at a time. If it didn't help, put it back before you try the next thing.",
      pages: [13, 23, 45, 49]
    },
    {
      id: "amm",
      level: 3,
      title: "Let the desk help with the panel",
      body: [
        "The SQ has an automatic mic mixer, called AMM. It raises the people who are speaking and lowers the others. This means less room noise and less risk of feedback."
      ],
      steps: [
        "Set gain, HPF and EQ on the four lavs first.",
        "Press [Utility], touch [AMM], then [Input Assign].",
        "Drag Lav 1 to 4 from the top row into slots at the bottom.",
        "Touch [Overview], switch the AMM [In/Out] button to in, and watch the gain move as people speak."
      ],
      points: [
        "It is made for speech only. Don't put playback or music in it.",
        "To favour the host, raise the fader of that slot. Priority goes from -15 to +15.",
        "AMM can change what you hear in PFL, so finish your line check before you use it."
      ],
      pages: [118, 119, 120]
    },
    {
      id: "wrap",
      level: 3,
      title: "Finish the job",
      body: ["The show isn't over when the audience leaves. Ten calm minutes now can save an hour on the next one."],
      steps: [
        "Mute all mics with the mute group before anyone takes off a lav.",
        "Stop the recording, and check that the file or recorder has sound on it.",
        "Store the final state as a scene.",
        "Save the show to USB: [Utility], [Data], [Shows], [Store New].",
        "Write down what surprised you."
      ],
      points: [
        "A show can't be stored while SQ-Drive is recording, so stop the recording first.",
        "The show file keeps things a scene doesn't, such as safes, global filters and the number of auxes and groups."
      ],
      tip: "Your notes are the best study material you have. Paste them into a chat with Claude after the class.",
      pages: [49, 66, 80]
    }
  ],
  tasks: [
    {
      id: "task-build",
      level: 1,
      title: "Build the whole show",
      intro: "Start from an empty desk in SQ MixPad and use your list. Take as long as you need.",
      steps: [
        "Pick [Offline], then [Connect]. Write your input and output list first.",
        "Open [IO Patch]. Check that sockets 1 to 6 feed Ip1 to Ip6, and that Aux1, Aux2 and Main LR go to the right outputs.",
        "Name and colour the lavs, handhelds and Playback.",
        "Touch [Aux 1] and build the presenter's mix. Touch [Aux 2] and build the panel's mix. Then return to [Main LR].",
        "Open [Processing] and choose [DCAs]. Put the lavs on DCA1 and the handhelds on DCA2.",
        "Put all six mics on mute group 1.",
        "Open [Scenes], then [Scene Manager], and store \"01 Walk-in\" with all mics muted."
      ],
      fallback: "No MixPad today? Draw the show on one page: inputs on the left, mixes in the middle, outputs on the right. Add the DCAs, the mute group and the first scene.",
      checked: "Every button here was seen in SQ MixPad for Windows, offline, and assigning channels to a DCA was tried there.",
      unverified: "How to name and colour a channel in MixPad, and the exact steps on its Mute Groups page."
    },
    {
      id: "task-again",
      level: 2,
      title: "Build it again, faster",
      intro: "Repeat the build from an empty desk, without looking at the steps. Twenty minutes is a stretch target, not a rule.",
      steps: [
        "Note the time, if you want to.",
        "Build the show from your own list only.",
        "Add the record feed: matrix 1 gets Main LR and goes to the recorder.",
        "Store three scenes: walk-in, panel and questions.",
        "Go through the scenes and check mutes, monitors and playback in each one.",
        "Write down the step where you stopped to think. That is what to practise next."
      ],
      fallback: "On paper: write the build order from memory. Then compare it with the lesson and circle what you missed.",
      checked: "IO Patch, MTX 1, Scenes and Store seen in SQ MixPad for Windows, offline.",
      unverified: "The exact MixPad steps for assigning a mix to a matrix. The routing topic shows how the desk does it."
    },
    {
      id: "task-trouble",
      level: 3,
      title: "Run the show with problems",
      intro: "Run your scenes from start to finish. At each point, stop, say what you would do, then do it in MixPad.",
      steps: [
        "Walk-in: the client wants the music quieter in the room, but the same on the recording.",
        "Opening: the host's lav fails. You have a handheld ready.",
        "Panel: a fifth guest arrives with a lav on socket 7.",
        "Panel: someone on stage says, \"I can't hear the questions.\"",
        "Questions: you recall the next scene and Lav 2 comes back too loud.",
        "End: silence every mic with one touch, and then save your work.",
        "For each one, say what you would check first next time."
      ],
      fallback: "On paper: write one line for each problem. What you check, what you press, and what you tell the client.",
      checked: "The screens needed for these steps were seen in SQ MixPad for Windows, offline.",
      unverified: "Offline there is no sound, so you can't hear if the fix worked. Check that part on a real desk."
    }
  ],
  questions: [
    {
      id: "t-first",
      level: 1,
      weak: "Starting a build in the right order",
      ask: "You arrive at a hired SQ5 that still has someone else's show on it. You have the brief in your hand. What are your first three moves?",
      answer: "Write the input and output list. Ask if the old show matters, and store it if it does. Then reset the mix with the Standard role.",
      why: "The reset gives you a starting point you know. It clears the current mix, so you check before you press it.",
      pages: [103, 122]
    },
    {
      id: "t-list",
      level: 1,
      weak: "Knowing the default outputs",
      ask: "After a Standard reset, you plug the presenter's wedge into output 1 and the PA into outputs 11 and 12. Which mixes come out there without any patching?",
      answer: "Aux 1 on output 1, and Main LR on outputs 11 and 12.",
      why: "If you plan your cables around the default patch, you have less to change and less to get wrong.",
      pages: [123]
    },
    {
      id: "t-swapped",
      level: 1,
      weak: "Doing a proper line check",
      ask: "During the line check you ask for Lav 2, but the level appears on channel 3. What are the two likely causes, and how do you tell which one it is?",
      answer: "The cables from the receivers are swapped (or the packs were), or the patch is wrong. Look at the patch grid. If it shows socket 3 to channel 3, then look at the cables, receivers and packs.",
      why: "The grid tells you what the desk is doing. If the desk is right, the fault is in the physical part.",
      pages: [23, 24]
    },
    {
      id: "t-both",
      level: 1,
      weak: "Finding which half of the signal path is wrong",
      ask: "The host is silent in the room. Their channel meter is moving. Which half of the signal path do you ignore, and what do you check first?",
      answer: "Ignore everything before the channel: the mic, cable, patch and gain are working. Check mute first, then the fader, the DCA, and the assignment to LR.",
      why: "One look at the meter removes half of the possible causes.",
      pages: [13, 45, 49]
    },
    {
      id: "t-backup",
      level: 1,
      weak: "Changing to a backup mic",
      ask: "The host's lav fails in the middle of the opening. You have a spare handheld on channel 6. What do you do on the desk, and in what order?",
      answer: "Mute the lav, so it can't crackle in any mix. Get the handheld to the host. Release its mute and raise it in [LR]. Then check it in the monitors.",
      why: "The audience notices noise before it notices silence. Close the bad mic first, then open the good one.",
      pages: [13]
    },
    {
      id: "t-talkback",
      level: 2,
      weak: "Testing one output with talkback",
      ask: "You want to test the panel wedge without sending anything to the room. How do you do it with talkback?",
      answer: "Press [Setup], touch [Audio], then [Talkback]. Assign it to Aux 2 only, then hold [Talk] and speak.",
      why: "Talkback goes to every mix assigned to it. Check that LR is off in that list before you talk.",
      pages: [96]
    },
    {
      id: "t-copy",
      level: 2,
      weak: "Copying settings between channels",
      ask: "Lav 1 sounds great. Lavs 2 to 4 are the same model and have no EQ yet. What is the fast way on the desk?",
      answer: "Hold [Copy] and press [Sel] on Lav 1. Then hold [Paste] and press [Sel] on Lav 2, 3 and 4. Listen to each one afterwards.",
      why: "Copying gives everyone a good start. Voices are different, so you still finish by ear.",
      pages: [13]
    },
    {
      id: "t-one-mix",
      level: 2,
      weak: "Reading what one missing mix tells you",
      ask: "The recording has the lavs and the handhelds, but no playback. The room hears playback well, and the recorder is fed from its own aux. Where is the problem?",
      answer: "In that aux only. Press its [Mix] key, then check the playback level and that playback is assigned to it.",
      why: "The room proves that the source, patch and gain are good. Only the send to the recorder is left.",
      pages: [13, 45]
    },
    {
      id: "t-fifth",
      level: 2,
      weak: "Adding a source during a show",
      ask: "A fifth panel guest arrives with a lav on socket 7. The show starts in three minutes. List everything channel 7 needs.",
      answer: "The patch, a name, gain, its level in [LR], the monitor sends, the panel DCA and the all mics mute group. Then make channel 7 safe, because your stored scenes don't include it yet.",
      why: "The mutes and scenes are easy to forget. Don't store this state over your other scenes: each one has its own mutes, and you would lose them. Update the scenes one by one when you have time.",
      pages: [23, 49, 68, 78]
    },
    {
      id: "t-amm",
      level: 3,
      weak: "When to use the automatic mic mixer",
      ask: "Four people talk over each other and the open mics make the room sound hollow. The client also plays videos. What can the AMM do for you, and what do you keep out of it?",
      answer: "Put the four lavs in it. It raises whoever is speaking and lowers the others. Keep playback out, because it is made for speech only.",
      why: "Fewer loud open mics means less room sound. You still set gain and EQ first, because AMM doesn't fix a bad channel.",
      pages: [118]
    },
    {
      id: "t-music-record",
      level: 3,
      weak: "Separating the room mix from the recording",
      ask: "The client says, \"Turn the walk-in music down in the room, but keep it the same on the recording.\" The recorder is on a matrix fed by Main LR. Can you do it, and what would you do differently next time?",
      answer: "Not by moving the playback fader, because the matrix carries the LR mix. If the matrix send is pre-fade you can lower the LR master, but that turns down everything in the room. Next time, feed the recorder from its own aux with pre-fade sends.",
      why: "A matrix copies a finished mix. An aux lets you choose a level for each source.",
      pages: [13, 51]
    },
    {
      id: "t-pack",
      level: 3,
      weak: "Closing the show properly",
      ask: "The show is over and you want to save it to USB, but the desk won't store the show. SQ-Drive still says it is recording. What do you do, and why save a show and not only a scene?",
      answer: "Stop the recording, then store the show from [Utility], [Data], [Shows]. The show file also keeps the safes, the global filters and the number of auxes and groups.",
      why: "With only a scene, some of your setup would be missing on the next desk.",
      pages: [20, 66, 80]
    }
  ]
});
