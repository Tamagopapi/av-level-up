/*
  SQ5 topic: DCAs and mutes.
  See consoles-sq5.js for how levels, [square brackets] and pages work.
*/
window.setTopic("consoles", {
  id: "sq5-dcas",
  name: "DCAs and mutes",
  summary: "Control many channels with one fader, and silence them with one key.",
  lesson: [
    {
      id: "dca",
      level: 1,
      title: "One fader for many channels",
      body: [
        "A DCA is a remote control. Its fader turns the level of all its members up or down together, and its mute key mutes them all.",
        "No sound passes through a DCA. It only tells its members what to do."
      ],
      path: [
        ["DCA fader", "One move"],
        ["Members", "Lav 1, 2, 3 and 4"],
        ["Mix", "All four change together"]
      ],
      points: [
        "The SQ5 has 8 DCAs.",
        "Channels assigned to a DCA are called its members.",
        "Because no sound passes through it, a DCA has no EQ, no compressor and no meter."
      ],
      tip: "For a panel, put all the lavs on one DCA. Then you can ride the whole panel with one finger and keep the balance between voices. The guide doesn't say whether a DCA fader also moves pre-fade monitor sends, so test that in soundcheck.",
      pages: [10, 49]
    },
    {
      id: "assign",
      level: 1,
      title: "Put channels on a DCA",
      body: ["You can do this from the channel. One channel at a time is slow for a big group, so the desk also shows every channel at once."],
      steps: [
        "Press the channel's [Sel] key, then the [Routing] screen key.",
        "Touch the [DCA/Mute Assign] block.",
        "Touch the [Assign] button for the DCA you want.",
        "Touch [View] next to that DCA to see all its channels, and touch more channels to add them."
      ],
      points: [
        "On the [Routing] screen, a filled icon with a number shows which DCA or mute group a channel is on.",
        "Touch the same button again to take a channel off."
      ],
      pages: [45, 49]
    },
    {
      id: "mutegroups",
      level: 1,
      title: "DCA mute or mute group",
      body: [
        "Both silence many channels with one key. A DCA also gives you a fader. A mute group is only a mute, on a SoftKey."
      ],
      points: [
        "There are 8 mute groups. After a Standard reset, SoftKeys 1 to 6 are mute groups 1 to 6.",
        "Channel mutes, DCA mutes and mute groups all silence the channel in every mix, so the monitors go quiet too.",
        "When a DCA or mute group is muting a channel, that channel's mute key flashes."
      ],
      tip: "A common setup: one DCA to ride the panel, and one mute group called \"All mics\" for walk-in, breaks and the end of the show.",
      pages: [17, 49, 89, 123]
    },
    {
      id: "flash",
      level: 2,
      title: "Why is this channel silent?",
      body: ["A channel can be stopped in more than one place. Read the mute key first, because it tells you where to look."],
      steps: [
        "Mute key flashing: a DCA or a mute group is muting it. Release that one.",
        "Mute key on but not flashing: the channel itself is muted. Press its [Mute].",
        "Mute key off: look for a DCA fader that is down.",
        "Press [Routing] and read the numbered icons to see which DCA or mute group the channel is on."
      ],
      points: [
        "If a channel is muted by itself and by a group, the flash looks different: the light stays on for a different length of time. You have to release both."
      ],
      pages: [9, 13, 45, 49]
    },
    {
      id: "strips",
      level: 2,
      title: "Put a DCA under your hand",
      body: ["A DCA is only useful if you can reach it. Every fader strip on the SQ can hold any channel, so choose where your DCAs live."],
      steps: [
        "Press [Setup], touch [Surface], then [Strip Assign].",
        "Choose the DCA type on the right to see DCA 1 to 8 at the top.",
        "Choose the layer you want at the bottom.",
        "Drag the DCA from the top row to a fader strip."
      ],
      points: [
        "To clear a strip, drag it up and out of the bottom row.",
        "Touch the DCA's name on the [Routing] screen to give it a name and a colour."
      ],
      tip: "Keep DCAs in the same place on every show. In a rush, your hand should already know where they are.",
      pages: [45, 84]
    },
    {
      id: "softkey",
      level: 2,
      title: "Set up a mute key",
      body: ["SoftKeys do nothing useful until they have a job. This is how you give them one."],
      steps: [
        "Press [Setup], touch [Surface], then [Soft Controls].",
        "Touch [Soft Keys] and then the number of the key.",
        "Set the control type to Mute Group.",
        "Choose which mute group, then touch [Apply]."
      ],
      points: [
        "The SQ5 has 8 SoftKeys. After a Standard reset, only SoftKey 7 is free.",
        "Mute keys light red. PAFL keys light yellow.",
        "The same screen can also make a key for DCA Mute or for one channel's mute."
      ],
      pages: [7, 88, 89, 123]
    },
    {
      id: "group",
      level: 3,
      title: "DCA or audio group",
      body: [
        "They look similar on the surface but they are different things. With an audio group, the sound of all the channels is mixed together and passes through the group. With a DCA it doesn't."
      ],
      points: [
        "Use a group when you want one EQ or one compressor on several channels together.",
        "Use a DCA when you only want to control level and mute.",
        "A group takes one of your 12 mixes. A DCA doesn't."
      ],
      tip: "If the channels go to a group, check that they don't also go straight to LR. If they go both ways they get louder than you expect.",
      pages: [10, 49, 87]
    },
    {
      id: "spill",
      level: 3,
      title: "Spill a DCA",
      body: ["Spill brings the members of a DCA to the faders in front of you, so you can fix one lav without searching through the layers."],
      steps: [
        "Press [Setup], touch [Surface], then [Soft Controls]. Give a SoftKey the DCA Spill type and choose [Spill On Sel].",
        "Press that SoftKey. It lights to show that spill is active.",
        "Press the [Sel] key on a DCA strip. Its members appear across the strips, with the DCA on the last one.",
        "Press the flashing [Sel] key on the DCA strip to go back."
      ],
      points: [
        "You can also give a SoftKey to one DCA only. Press it to spill and press it again to go back.",
        "Turning off [Spill On Sel] also ends the spill."
      ],
      pages: [88, 89, 104]
    }
  ],
  tasks: [
    {
      id: "task-panel-dca",
      level: 1,
      title: "Put the panel on one fader",
      intro: "Use the test show: four lavs on Ip1 to Ip4, two handhelds on Ip5 and Ip6, and Playback.",
      steps: [
        "Open SQ MixPad, pick [Offline], then [Connect].",
        "Open [Processing]. In the list at the bottom left, choose [DCAs].",
        "Touch [DCA1], then touch Ip1 to Ip4 in the grid. A green light means the channel is a member.",
        "Touch [DCA2], then touch Ip5 and Ip6.",
        "Choose [Mute Groups] in the same list. Put all six mics on mute group 1, but not Playback.",
        "Open [Routing] and look at the DCA Assign and Mute Assign boxes on Ip1. Say what they show.",
        "Say why Playback stays out of the mute group."
      ],
      fallback: "No MixPad today? Draw a table: channels down the side, DCA 1, DCA 2 and mute group 1 across the top. Mark every member.",
      checked: "The DCAs page, its channel grid and the green light seen in SQ MixPad for Windows, offline. The DCA Assign and Mute Assign boxes seen in V1.6.1.",
      unverified: "That the Mute Groups page works the same way as the DCAs page."
    },
    {
      id: "task-dca-strip",
      level: 2,
      title: "Build a show layer",
      intro: "During the show you want everything important on one layer, without changing pages.",
      steps: [
        "Open [Setup], then [Strip Assign].",
        "Touch [DCAs] at the top to see the DCAs.",
        "Choose a layer at the bottom that you don't use yet.",
        "Drag DCA 1 and DCA 2 to the first two strips.",
        "Add the lavs, the handhelds and Playback next to them.",
        "Explain your order out loud, as if you were handing the desk to someone else."
      ],
      fallback: "On paper: draw the strips of one layer and write what goes on each one. Remember that an SQ5 has fewer faders than an SQ7.",
      checked: "Strip Assign, its DCAs tab and Layers A to F seen in SQ MixPad V1.6.1 for Windows, offline.",
      unverified: "That dragging works the same way in MixPad as it does on the desk."
    },
    {
      id: "task-silent",
      level: 3,
      title: "Break it, then find it",
      intro: "Practise finding a silent mic before it happens in front of a client.",
      steps: [
        "Mute Ip2 on its own channel.",
        "Mute the group or DCA that Ip2 belongs to as well.",
        "Open [Meters]. Look at the [Mute] button on Ip2 and compare it with Ip1.",
        "Release only the group or DCA. Say what you expect to happen to Ip1 and Ip2, then look.",
        "Fix Ip2.",
        "Say your checks in order, from fastest to slowest."
      ],
      fallback: "On paper: list every place that could silence Ip2, then number them in the order you would check.",
      checked: "The Meters screen, its Mute buttons, and its DCAs and Mute Groups pages seen in SQ MixPad V1.6.1 for Windows, offline. Muting a DCA there mutes its members, and unmuting it brings them back.",
      unverified: "That MixPad's mute buttons flash the way the keys on the desk do."
    }
  ],
  questions: [
    {
      id: "d-flash",
      level: 1,
      weak: "Reading a flashing mute key",
      ask: "The host walks on and Lav 1 is silent. Its mute key is flashing. You press it and there is still no sound. What is going on?",
      answer: "A DCA or a mute group is muting it. Release that one, then check that you didn't just mute the channel itself.",
      why: "Flashing means the mute comes from somewhere else. The channel's own key can't release it.",
      pages: [49]
    },
    {
      id: "d-what",
      level: 1,
      weak: "What a DCA does and doesn't do",
      ask: "Someone asks you to put a bit of EQ on the panel DCA. What do you tell them?",
      answer: "A DCA has no EQ, because no sound passes through it. You can EQ each lav, or send the lavs to a group and EQ that.",
      why: "A DCA only controls its members. It is a remote control, not a mix.",
      pages: [49]
    },
    {
      id: "d-ride",
      level: 1,
      weak: "Using a DCA to keep the balance",
      ask: "Four lavs are nicely balanced, but the whole panel is too quiet. What is the fastest safe move?",
      answer: "Raise the DCA that all four lavs are on.",
      why: "The four levels change together, so your balance stays. Moving four faders one at a time takes longer and can upset it.",
      pages: [49]
    },
    {
      id: "d-monitors",
      level: 1,
      weak: "What a group mute does to the monitors",
      ask: "You use a mute group to silence the handhelds in the room. A person on stage was still using one to talk to the crew through a wedge. What happens?",
      answer: "The wedge goes silent too. A mute group silences those channels in every mix.",
      why: "Channel mutes, mute groups and DCA mutes all work this way. To silence only the room, pull the faders down in [LR].",
      pages: [13, 17]
    },
    {
      id: "d-assign",
      level: 1,
      weak: "Adding a channel to a DCA",
      ask: "A fifth lav is added five minutes before doors, on channel 7. How do you add it to the panel DCA?",
      answer: "Press [Sel] on channel 7, press [Routing], touch the [DCA/Mute Assign] block, and touch [Assign] for the panel DCA.",
      why: "If you forget, that lav will ignore your panel fader and stay open when you mute the panel.",
      pages: [45, 49]
    },
    {
      id: "d-down",
      level: 2,
      weak: "Finding a DCA fader that is down",
      ask: "Lav 3 has a good meter level, its fader is up and its mute key is dark, but the room hears nothing. The other lavs work. What do you check next?",
      answer: "Press [Routing] and look at Lav 3's DCA icons. It may be on a DCA the others are not on, with its fader down. Also check that it is assigned to LR.",
      why: "The DCA fader changes the level of its members, but the channel's own fader still looks normal.",
      pages: [9, 45, 49]
    },
    {
      id: "d-strip",
      level: 2,
      weak: "Putting DCAs on the surface",
      ask: "The panel DCA is set up correctly, but it isn't on any layer. How do you get it onto a fader?",
      answer: "Press [Setup], touch [Surface], then [Strip Assign]. Show the DCAs, choose a layer, and drag the DCA to a strip.",
      why: "Every strip can hold any channel, so nothing appears on the surface unless someone put it there.",
      pages: [84]
    },
    {
      id: "d-softkey",
      level: 2,
      weak: "Giving a SoftKey a mute group",
      ask: "Mute group 7 has all the right channels, but no key on the desk works it. Where do you give it one?",
      answer: "Press [Setup], touch [Surface], then [Soft Controls]. Touch [Soft Keys], pick a free key, set the type to Mute Group, choose 7, and touch [Apply].",
      why: "After a Standard reset, only mute groups 1 to 6 have SoftKeys. SoftKey 7 is free.",
      pages: [88, 89, 123]
    },
    {
      id: "d-double",
      level: 2,
      weak: "A channel muted in two places",
      ask: "The break ends. You release the \"All mics\" mute group and every mic comes back except HH 2. What is the likely reason?",
      answer: "HH 2 was also muted on its own channel. Press its [Mute] key.",
      why: "A channel's own mute stays on when the group is released. Before the release, its key was flashing with a different rhythm from the others.",
      pages: [49]
    },
    {
      id: "d-group",
      level: 3,
      weak: "Choosing between a DCA and a group",
      ask: "You want one compressor to work on all four panel lavs together. DCA or group, and why?",
      answer: "A group. The four lavs are mixed together and pass through it, so its compressor can work on them.",
      why: "A DCA has no processing. You can still put a DCA on the same lavs to ride their level.",
      pages: [10, 49]
    },
    {
      id: "d-spill",
      level: 3,
      weak: "Using DCA Spill to reach one channel",
      ask: "One voice in the panel is too loud. The lavs are spread over two layers. How does spill help, and how do you get back afterwards?",
      answer: "With [Spill On Sel] active, press [Sel] on the panel DCA. The lavs appear on the strips in front of you. Fix the loud one, then press the flashing [Sel] key on the DCA strip.",
      why: "Spill is temporary. It changes what the faders show, and your normal layout returns when you leave it.",
      pages: [104]
    },
    {
      id: "d-pafl",
      level: 3,
      weak: "Listening to a whole DCA",
      ask: "You press [PAFL] on the panel DCA and hear all four lavs, but the DCA has no sound of its own. Why does this work?",
      answer: "The desk turns on PAFL for every member at the same time. Their [PAFL] keys flash to show it.",
      why: "It is a quick way to check a whole panel before they walk on.",
      pages: [49]
    }
  ]
});
