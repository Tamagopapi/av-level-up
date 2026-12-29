/*
  SQ5 topic: scenes.
  See consoles-sq5.js for how levels, [square brackets] and pages work.
*/
window.setTopic("consoles", {
  id: "sq5-scenes",
  name: "Scenes",
  summary: "Save the desk, bring it back, and protect what must not change.",
  lesson: [
    {
      id: "what",
      level: 1,
      title: "What a scene remembers",
      body: [
        "A scene is a snapshot of the mix. It stores almost everything you do to build one: patching, gain, EQ, sends, faders, mutes, DCAs and names.",
        "That is powerful and also dangerous. When you recall a scene, all of that can change at the same moment."
      ],
      path: [
        ["Store", "Take the snapshot"],
        ["Show changes", "You move things"],
        ["Recall", "The snapshot comes back"]
      ],
      points: [
        "One show holds up to 300 scenes.",
        "Preamp settings are part of a scene, so a recall can change your gain.",
        "The scene does not store everything. The number of auxes and groups, the global filters and the safes belong to the show."
      ],
      pages: [66]
    },
    {
      id: "store",
      level: 1,
      title: "Store a scene",
      body: ["Store early and store often. A good first scene is the desk at the end of soundcheck, when everything works."],
      steps: [
        "Press the [Scenes] screen key and touch [Scene Manager].",
        "Touch an empty slot.",
        "Touch the scene name field at the top and type a name. The desk stores the scene at the same time.",
        "Or touch [Store] to save it with a standard name."
      ],
      points: [
        "Be careful: if you touch a slot that is already used and then [Store], you overwrite it.",
        "Store does not happen by itself. Changes you make after storing are only in the scene if you store again."
      ],
      tip: "Use names that make sense in a hurry, such as \"01 Walk-in\", \"02 Opening\" and \"03 Panel\".",
      pages: [19, 67, 68]
    },
    {
      id: "recall",
      level: 1,
      title: "Recall a scene safely",
      body: ["Recalling takes two moves on purpose: first you select, then you go. Use the gap between them to check."],
      steps: [
        "Touch the scene to highlight it.",
        "Read the title bar. It shows the current scene and the next one.",
        "Ask yourself what will change: mutes, faders, gain, patching.",
        "Touch [Go]."
      ],
      points: ["[Go] replaces the current state of the desk. Anything you changed and didn't store is lost, unless it is protected."],
      tip: "Try every recall in rehearsal, in show order. Never recall a scene for the first time in front of an audience.",
      pages: [11, 68]
    },
    {
      id: "safes",
      level: 2,
      title: "Protect a channel with a safe",
      body: ["A safe tells the desk: whatever scene I recall, don't touch this channel. Use it for things that must keep running."],
      steps: [
        "Press [Scenes] and touch [Safes].",
        "Touch the [Input], [FX] or [Mix] tab.",
        "Touch the [Safe] button of the channel. It turns white when it is protected."
      ],
      points: [
        "A safe protects one channel, against every scene.",
        "Safes belong to the show, not to a scene. Resetting the mix clears all of them."
      ],
      tip: "Good candidates: a playback channel that runs across a scene change, or the host's mic.",
      pages: [19, 66, 78, 103]
    },
    {
      id: "filters",
      level: 2,
      title: "Protect one kind of setting",
      body: ["A safe protects a channel. A filter protects a type of setting, such as gain or patching, on all channels of that kind."],
      steps: [
        "For every scene: press [Scenes] and touch [Global Filter].",
        "For one scene only: touch the scene, then [Recall Filter].",
        "Touch a setting to switch it between [Allow] and [Block]. A blocked setting stays as it is when you recall."
      ],
      points: [
        "Global filters win over the filter of a single scene.",
        "[Preamp] protects the gain of the input channels. [Fader] protects their faders and their assignment to LR.",
        "The scene still stores everything. A filter only decides what comes back."
      ],
      tip: "Many engineers block [Preamp] after soundcheck, so a scene can't undo a gain change made during the show.",
      pages: [71, 74]
    },
    {
      id: "confirm",
      level: 2,
      title: "Stop accidental recalls",
      body: ["One wrong touch on [Go], [Store] or [Delete] can cost you a show. The desk can ask you first."],
      steps: [
        "Press [Setup], touch [Surface], then [Surface Prefs].",
        "Turn on [Confirm Scene Operations]."
      ],
      points: [
        "The desk then asks before it overwrites, recalls or deletes a scene.",
        "Know this shortcut so you don't use it by mistake: holding [Reset] and touching a scene deletes it."
      ],
      tip: "Some operators turn it off during a fast show, because the extra touch slows them down. Decide in rehearsal, not during the show.",
      pages: [68, 92]
    },
    {
      id: "cues",
      level: 3,
      title: "Run a show with a cue list",
      body: ["A cue list is like a playlist. It puts your scenes in show order, and the same scene can appear more than once."],
      steps: [
        "In [Scene Manager], touch the [All Scenes] / [Cue List] button to change the mode.",
        "Touch a cue, set up the desk, and touch [Add New]. This stores a new scene and adds its cue after the one you selected.",
        "Turn on [Auto Increment], so that [Go] also selects the next cue."
      ],
      points: [
        "[Remove] takes a cue off the list but keeps the scene. [Delete] deletes the scene as well.",
        "[Crossfade Time] moves send levels and pans smoothly, over 0 to 20 seconds. The faders jump to the end position at once, even while the sound is still moving.",
        "The [Go] SoftKey has its own Auto Increment setting."
      ],
      pages: [67, 69, 70, 89]
    },
    {
      id: "backup",
      level: 3,
      title: "Take the show with you",
      body: ["Scenes live inside the desk. A show file holds all of them, plus the settings that scenes don't store. Save it to USB before you leave."],
      steps: [
        "Put a USB drive in the SQ-Drive port.",
        "Press [Utility], touch [Data], then [Shows].",
        "Touch [Store New] and name the show."
      ],
      points: [
        "The desk holds one show at a time. Recalling another show replaces the one on the desk, so store yours first.",
        "You can't store or recall shows while SQ-Drive is recording or playing.",
        "Storing or recalling a show interrupts USB-B audio, so don't do it while a laptop is playing through USB."
      ],
      pages: [20, 66, 80]
    }
  ],
  tasks: [
    {
      id: "task-three-scenes",
      level: 1,
      title: "Store three scenes",
      intro: "Use the test show: four lavs, two handhelds and Playback. Make one scene for each part of the event.",
      steps: [
        "Open SQ MixPad, pick [Offline], then [Connect].",
        "Set up the walk-in: Playback up and all mics muted.",
        "Open [Scenes], then [Scene Manager]. Touch slot 1 and store it as \"01 Walk-in\".",
        "Set up the panel: Playback down and the four lavs open. Store it in slot 2 as \"02 Panel\".",
        "Open the two handhelds as well. Store it in slot 3 as \"03 Questions\".",
        "Touch scene 1, read Current and Next at the top right, then touch [Go]. Check that the mutes came back."
      ],
      fallback: "No MixPad today? Draw a table: scenes down the side, channels across the top. Fill in open or muted, and high or low.",
      checked: "Scenes, Scene Manager, Go, Store and the Current and Next lines seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "That MixPad keeps your scenes after you close it."
    },
    {
      id: "task-protect",
      level: 2,
      title: "Keep the music running",
      intro: "The client wants the walk-in music to continue under the host's opening. Your scene change must not touch Playback.",
      steps: [
        "Open [Scenes], then [Safes]. Find Playback, which is ST1, and make it safe.",
        "Move the Playback fader to a level you will recognise.",
        "Recall \"01 Walk-in\", then \"02 Panel\". Check that Playback didn't move.",
        "Open [Global Filter]. Find the preamp setting for the inputs and block it.",
        "Say in one sentence what the safe does and what the filter does.",
        "Take the safe off again. Say what could go wrong if you forget it."
      ],
      fallback: "On paper: for each scene change, write what must not change. Next to it, write safe or filter.",
      checked: "Scenes, Global Filter and Safes seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "How the Safes and Global Filter pages look inside MixPad. The lesson describes the desk."
    },
    {
      id: "task-runsheet",
      level: 3,
      title: "Rehearse the scene changes",
      intro: "Run the whole event from your three scenes, as if the client were watching.",
      steps: [
        "Turn on [Auto Increment].",
        "Select \"01 Walk-in\" and touch [Go]. Check which scene is now next.",
        "Go through all three scenes. Before each [Go], say out loud what is about to change.",
        "Set a [Crossfade Time] on one scene. Say what the faders will do and what the sound will do.",
        "Pretend one lav was swapped after soundcheck and needs a different gain. Say how you stop your scenes from undoing it.",
        "Write a short run sheet: scene, when to press Go, and what to check."
      ],
      fallback: "On paper: write the run sheet for the three scenes. Mark the one change that worries you most and how you would protect it.",
      checked: "Auto Increment, Crossfade Time and Go seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "That Auto Increment and Crossfade Time behave the same offline as they do on a desk."
    }
  ],
  questions: [
    {
      id: "s-lost",
      level: 1,
      weak: "Storing changes before a recall",
      ask: "You spend ten minutes improving the EQ on the lavs. Then you recall the next scene, and your EQ is gone. What happened, and how do you avoid it?",
      answer: "The recall replaced the current state with the stored one. Store the scene you are in before you leave it. If the new EQ must stay for the later scenes too, block the EQ setting of the inputs before you recall.",
      why: "The desk doesn't store by itself. A scene only knows what was there when you touched [Store]. Don't store the current desk over your later scenes, because you would lose the mutes and levels that make each one different.",
      pages: [68, 71, 74]
    },
    {
      id: "s-gain",
      level: 1,
      weak: "What a scene changes",
      ask: "You turned a lav's gain down during the show because the speaker got loud. You recall the next scene and the lav jumps up again. Why?",
      answer: "Preamp settings are stored in the scene, so the old gain came back.",
      why: "To stop it, block [Preamp] in the filters.",
      pages: [66, 74]
    },
    {
      id: "s-before-go",
      level: 1,
      weak: "Checking before a recall",
      ask: "You are about to change from the walk-in to the opening. What do you check in the seconds before you touch [Go]?",
      answer: "That the right scene is highlighted as next in the title bar, and that you know what it will change: who opens, who mutes, and what the music does.",
      why: "The recall changes everything at once. If you don't know what to expect, you can't see that something is wrong.",
      pages: [11, 68]
    },
    {
      id: "s-overwrite",
      level: 1,
      weak: "Not overwriting a scene by mistake",
      ask: "You want to save a new scene, but \"02 Panel\" is still highlighted. You touch [Store]. What have you just done?",
      answer: "You overwrote \"02 Panel\" with the current state of the desk. Touch an empty slot first, then store.",
      why: "The same button makes a new scene or replaces an old one. It depends only on the slot you selected.",
      pages: [67, 68]
    },
    {
      id: "s-names",
      level: 1,
      weak: "Storing a scene with a clear name",
      ask: "Someone takes over your desk and finds \"Scene 1\", \"Scene 2\" and \"Scene 3\". What went wrong, and how do you name a scene as you store it?",
      answer: "The scenes were saved with standard names. Touch an empty slot, then touch the name field and type the name. The desk stores it at the same time.",
      why: "In a rush, the name is the only thing that tells you what will happen.",
      pages: [67]
    },
    {
      id: "s-safe",
      level: 2,
      weak: "Using a safe to protect a channel",
      ask: "Music must keep playing at the same level while you change scenes. How do you protect that one channel?",
      answer: "Press [Scenes], touch [Safes], and touch [Safe] for the playback channel. It turns white.",
      why: "A safe blocks every change to that channel, whichever scene you recall.",
      pages: [19, 78]
    },
    {
      id: "s-safe-or-filter",
      level: 2,
      weak: "Choosing between a safe and a filter",
      ask: "You want the gain of every input to stay as it is for the whole show, but faders and mutes should still change. Safe or filter?",
      answer: "A filter. Open [Global Filter] and block [Preamp] for the inputs.",
      why: "A safe would freeze the whole channel, including its fader and mute. A filter freezes only one kind of setting.",
      pages: [74, 78]
    },
    {
      id: "s-forgotten-safe",
      level: 2,
      weak: "Remembering an active safe",
      ask: "You recall the panel scene. Every channel changes except Lav 2, which stays muted. Its scene is stored correctly. What do you check?",
      answer: "Check if Lav 2 is safe: press [Scenes], then [Safes]. A white button means the recall can't change it.",
      why: "Safes are not part of a scene, so recalling one doesn't turn them off. One left on from rehearsal can surprise you later.",
      pages: [66, 78]
    },
    {
      id: "s-confirm",
      level: 2,
      weak: "Turning on scene confirmation",
      ask: "A volunteer is going to run your scenes. You are worried about a wrong touch. What do you turn on, and where?",
      answer: "[Confirm Scene Operations]. Press [Setup], touch [Surface], then [Surface Prefs].",
      why: "The desk then asks before it overwrites, recalls or deletes a scene.",
      pages: [92]
    },
    {
      id: "s-crossfade",
      level: 3,
      weak: "What a crossfade does to the faders",
      ask: "A scene has a crossfade of 5 seconds. You touch [Go] and the faders jump at once, but the sound changes slowly. Is something broken?",
      answer: "No. The faders go straight to their final position while the sound takes 5 seconds to get there.",
      why: "The crossfade only applies to the sound. It works on send levels and on pan and balance.",
      pages: [70]
    },
    {
      id: "s-cue",
      level: 3,
      weak: "Removing a cue without losing the scene",
      ask: "The client cuts the second panel from the running order, but might add it back. You are in the cue list. Do you touch [Remove] or [Delete]?",
      answer: "[Remove]. It takes the cue off the list and keeps the scene.",
      why: "[Delete] deletes the scene completely, from the list and from the desk.",
      pages: [69]
    },
    {
      id: "s-show",
      level: 3,
      weak: "Backing up with a show file",
      ask: "You programmed a desk today and will use a different SQ tomorrow. What do you save, where, and what must not be running while you do it?",
      answer: "Save the whole show to a USB drive: [Utility], [Data], [Shows], [Store New]. SQ-Drive must not be recording or playing, and no laptop should be playing through USB.",
      why: "Single scenes don't include everything. The number of auxes and groups, the safes and the global filters are only in the show.",
      pages: [20, 66, 80]
    }
  ]
});
