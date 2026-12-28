/*
  Lesson content for the Allen & Heath SQ5.

  How to read this file:
  - level 1 appears in every class, level 2 in Medium and Long, level 3 in Long only.
  - [Square brackets] around a word show it as a button or label on the desk.
  - pages: [30, 31] are page numbers in the official SQ Reference Guide V1.6.0.
    The app turns them into links. Anything without a page is shown as "Not verified".
*/
window.SUBJECTS = [
  {
    id: "consoles",
    name: "Consoles",
    color: "#22d957",
    summary: "Gain, routing, mixes, DCAs and scenes",
    desk: "Allen & Heath SQ5",
    source: {
      name: "SQ Reference Guide V1.6.0",
      url: "https://www.adorama.com/col/productManuals/AHSQRACK.pdf",
      note: "Desk facts are checked against Allen & Heath's SQ Reference Guide, firmware V1.6.0. Newer 2.x firmware exists, so a screen on a real desk may look different."
    },
    topics: [
      {
        id: "sq5-gain-patching",
        name: "Gain and patching",
        summary: "Get every source into the right channel at a healthy level.",
        lesson: [
          {
            id: "path",
            level: 1,
            title: "Follow the signal",
            body: [
              "You already know the physical half: a cable goes into a socket. On the SQ5 the software half starts right behind that socket.",
              "The socket's preamp sets the level. Then a patch decides which channel hears that socket. Socket 5 does not have to feed channel 5."
            ],
            path: [
              ["Socket", "Local, SLink, USB or I/O Port"],
              ["Preamp", "48V, Pad, Gain"],
              ["Patch", "Which channel gets it"],
              ["Channel", "Trim, polarity, then processing"]
            ],
            points: [
              "The SQ5 has 16 numbered mic preamps plus Talkback, and the mixer has 48 input channels.",
              "48V, Pad and Gain belong to the socket, not the channel. Two channels patched to the same socket share the same gain."
            ],
            pages: [7, 10, 23, 30]
          },
          {
            id: "patch",
            level: 1,
            title: "Patch a socket to a channel",
            body: ["Patching happens on a grid. Input sockets run along the top and channels run down the left side."],
            steps: [
              "Press the [I/O] screen key.",
              "Touch [Inputs], then [Input Channel].",
              "Touch [Patch] at the top left to allow changes.",
              "Touch the block where your socket and your channel meet. Touch it again to remove the patch."
            ],
            points: [
              "Light grey means patched.",
              "After a Standard reset, local sockets are already patched one-to-one: socket 1 to channel 1, and so on.",
              "[Patch] switches itself off every time you leave the I/O screen, so expect to turn it on again."
            ],
            pages: [23, 24, 123]
          },
          {
            id: "gain",
            level: 1,
            title: "Set the gain",
            body: ["Gain comes first because everything after it, including every mix, works from that level."],
            steps: [
              "Press the channel's [Sel] key.",
              "Press the [Processing] screen key and touch the preamp block.",
              "Press the channel's [PAFL] key to hear it in the headphones and see it on the main LED meter.",
              "Touch [Gain] and turn the touchscreen rotary. The range is 0 to +60 dB."
            ],
            points: [
              "The red [Pk] light by the preamp comes on at -3 dBFS, just before digital clipping. If it lights, turn the gain down.",
              "Input PAFL is pre-fade when the Input AFL option is off, so you can check a channel with its fader down."
            ],
            tip: "Set gain while the person talks or sings as loudly as they will in the show, not at a polite \"check one two\".",
            pages: [13, 29, 31, 52, 59, 94]
          },
          {
            id: "trim",
            level: 2,
            title: "Gain or Trim?",
            body: [
              "Gain controls the analog preamp at the socket. Trim is a digital adjustment inside the channel, from -24 to +24 dB.",
              "Use Gain for anything arriving at a mic preamp. Use Trim for sources that have no preamp on the desk, such as USB."
            ],
            points: [
              "If two desks share one preamp through a digital split, changing Gain changes it for both. Trim only affects your desk.",
              "For that situation there is a setting called [Preamp On Surface]. When it is off, the preamp rotary on the desk moves Trim instead of Gain."
            ],
            pages: [30, 31, 92]
          },
          {
            id: "phantom",
            level: 2,
            title: "48V and Pad",
            body: ["Both live in the preamp section, next to Gain."],
            points: [
              "Touch and hold [48V] to switch phantom power. The channel mutes itself for a short time after you switch it.",
              "[Pad] lowers the signal by 20 dB. Reach for it when a source is still too hot with the gain turned down.",
              "You can also reach 48V, Pad and Gain from the I/O screen by touching a socket number at the top of the grid."
            ],
            tip: "A wireless receiver normally does not need 48V. Check the receiver's own manual before switching it on.",
            pages: [28, 31]
          },
          {
            id: "meters",
            level: 2,
            title: "Read the channel light",
            body: ["Each strip has one light that changes colour with level. These are the factory settings, and they can be changed."],
            meter: [
              ["Above +12 dB", "Orange", "#f08a24"],
              ["Above +3 dB", "Orange/Yellow", "#f4b62c"],
              ["Above -20 dB", "Green", "#2f9e5b"],
              ["Above -40 dB", "Green/Blue", "#2496a3"],
              ["Above -50 dB", "Blue", "#2f6fdb"]
            ],
            points: [
              "The guide calls the -20 to +3 dB range \"Lower Nominal\" and the next one up \"Nominal\".",
              "A layer key that lights red means a channel on that hidden layer is peaking."
            ],
            pages: [54, 59]
          },
          {
            id: "fast",
            level: 3,
            title: "Patch many channels at once",
            body: ["When a stage box or RF rack lands on a row of sockets, patch the whole row in one move."],
            steps: [
              "Turn on [Patch] in the I/O screen.",
              "Touch and hold the first block until the touchscreen rotary lights up. That block must not be patched yet.",
              "Turn the rotary to choose how many channels. They show in blue.",
              "Lift your finger to apply."
            ],
            points: [
              "You can't delete a row of patches this way.",
              "With [Input Channel] open, the [Library] key stores and recalls the whole input patch. Factory one-to-one presets are in there too."
            ],
            pages: [25]
          },
          {
            id: "stereo",
            level: 3,
            title: "Stereo playback",
            body: ["A laptop is a stereo source, so it is easier to run on one stereo channel than on two mono ones."],
            steps: [
              "Press [Setup], touch [Mixer Config], then [Input Stereo].",
              "Find the odd/even pair and touch [Mono/Stereo].",
              "Touch [Apply]."
            ],
            points: [
              "ST1 and ST2 are pairs of 1/4\" jacks. ST3 is a mini jack on the desk surface, made for a laptop or phone.",
              "The Standard reset gives you 40 mono channels, then stereo channels for ST1, ST2, ST3 and USB."
            ],
            pages: [21, 85, 123]
          }
        ],
        tasks: [
          {
            id: "task-patch",
            level: 1,
            title: "Patch the test show",
            intro: "Use SQ MixPad on your laptop. Offline mode means no desk is needed.",
            link: ["Get SQ MixPad from Allen & Heath", "https://www.allen-heath.com/hardware/sq/sq-mixpad/"],
            steps: [
              "Under Choose Unit, pick [Offline], then [Connect].",
              "Open [IO Patch], then [Inputs], then [Input Channels]. Keep [Local] selected at the top.",
              "Find the light grey diagonal. Local sockets 1 to 6 already feed Ip1 to Ip6.",
              "Turn on [Patch]. Remove the patch for Ip1, then put it back.",
              "Name Ip1 to Ip4 as Lav 1 to Lav 4, and Ip5 and Ip6 as HH 1 and HH 2.",
              "Name the ST1 channel (Ip41/42) Playback. It is already stereo.",
              "Give the lavs, handhelds and playback a different colour each."
            ],
            fallback: "No MixPad today? Write the patch list on paper: channel, name, socket, 48V yes or no.",
            checked: "Screen names seen in SQ MixPad V1.6.1 for Windows, offline.",
            unverified: "How to name and colour a channel in MixPad, and where to change the model. If the top left says SQ-7, you can still do this task, but remember that an SQ5 only has 16 numbered mic sockets."
          },
          {
            id: "task-gain",
            level: 2,
            title: "Walk through a line check",
            intro: "Do this for Lav 1 and then HH 1. Say each move out loud before you touch anything.",
            steps: [
              "Open [Processing] and select the channel. Look for the Socket Preamp panel.",
              "Decide: does this source need [48V]? Does it need the [Pad]?",
              "Say how you would listen to it without raising the fader.",
              "Set a starting gain, then say what you would watch while the person speaks.",
              "Say what you would do if the Pk light came on."
            ],
            fallback: "If the preamp controls are greyed out, do the whole walk-through out loud. The order is what you are practising.",
            checked: "Panel names seen in SQ MixPad V1.6.1 for Windows, offline.",
            unverified: "It is not confirmed that MixPad lets you change an input channel's gain while offline."
          },
          {
            id: "task-repatch",
            level: 3,
            title: "The stage plan changed",
            intro: "The RF rack is now plugged into local sockets 9 to 14. Your channels must stay where they are.",
            steps: [
              "Open [IO Patch], then [Inputs], then [Input Channels], and turn on [Patch].",
              "Remove the patches from Ip1 to Ip6.",
              "Patch sockets 9 to 14 to Ip1 to Ip6. Try to do it in one move.",
              "Sockets 9 to 14 also feed Ip9 to Ip14 by default. Decide what to do about those channels.",
              "Say which preamp settings you would now have to check again, and why."
            ],
            fallback: "On paper: rewrite the socket column of your patch list and circle what must be checked again.",
            checked: "Screen names and the default patch seen in SQ MixPad V1.6.1 for Windows, offline.",
            unverified: "The one-move method comes from the desk guide. It may work differently in MixPad."
          }
        ],
        questions: [
          {
            id: "q-no-signal",
            level: 1,
            weak: "Patching a local socket to a channel",
            ask: "Lav 3 is plugged into local socket 3. Channel 3 shows no level, and its row on the patch grid is empty. What do you do?",
            answer: "Press [I/O], touch [Inputs] then [Input Channel], turn on [Patch], and touch the block where local socket 3 meets channel 3.",
            why: "The receiver and cable can be perfect, but an unpatched channel hears nothing.",
            pages: [23, 24]
          },
          {
            id: "q-patch-off",
            level: 1,
            weak: "The Patch button switching itself off",
            ask: "You patched two channels, left the I/O screen to rename one, and came back. Now touching the grid does nothing. What is the likely cause?",
            answer: "[Patch] is off. Touch it at the top left of the grid, then try again.",
            why: "It turns off by itself whenever you leave the I/O screen, so a stray touch can't change a patch. The setting behind it is called [Safe I/O Patching].",
            pages: [24, 92]
          },
          {
            id: "q-peak",
            level: 1,
            weak: "Reacting to a preamp peak",
            ask: "A presenter gets excited on HH 1 and the red Pk light beside the preamp flashes. What do you change, and why not the fader?",
            answer: "Turn down the [Gain] on that channel. If it is still too hot at low gain, use [Pad].",
            why: "The light means the level right after the preamp has reached -3 dBFS. The fader comes later, so it only makes a clipped signal quieter.",
            pages: [31, 59]
          },
          {
            id: "q-pafl",
            level: 1,
            weak: "Checking a channel with PAFL",
            ask: "Guests are already in the room and you need to check Lav 2 without anyone hearing it. What do you press?",
            answer: "Leave the fader down and press [PAFL] on Lav 2. Listen in the headphones and watch the main LED meter.",
            why: "Input PAFL is pre-fade when Input AFL is off, so the fader position doesn't matter. Check that setting under [Setup], [Audio], [PAFL].",
            pages: [52, 94]
          },
          {
            id: "q-48v",
            level: 2,
            weak: "Switching phantom power",
            ask: "A wired condenser mic on the lectern has no signal. It is patched correctly. What do you check on the preamp, and what will the channel do when you change it?",
            answer: "Check 48V. Touch and hold [48V] to turn it on. The channel mutes itself for a short time after switching.",
            why: "Knowing about the automatic mute stops you from chasing a second fault that isn't there.",
            pages: [31]
          },
          {
            id: "q-usb-level",
            level: 2,
            weak: "Gain or Trim on digital sources",
            ask: "Playback comes in over USB and is too quiet. You open the preamp section and there is no Gain to adjust. What do you use?",
            answer: "Use [Trim], from -24 to +24 dB. Also check the output level on the laptop.",
            why: "Gain, Pad and 48V only appear when the source is a socket with a preamp. Trim is a digital control inside the channel, so it is there for USB too.",
            pages: [30, 31]
          },
          {
            id: "q-split",
            level: 2,
            weak: "Sharing preamps between two desks",
            ask: "Front of house and monitors share the same preamps through a digital split. You need more level on Lav 1 at your desk only. What do you do?",
            answer: "Raise [Trim] on your channel, not Gain.",
            why: "Gain changes the shared preamp, so the other engineer's level would jump too. Trim stays inside your desk.",
            pages: [31, 92]
          },
          {
            id: "q-surface",
            level: 2,
            weak: "The Preamp On Surface setting",
            ask: "On a hired SQ5, turning the preamp rotary moves Trim, but you want Gain. Where do you look?",
            answer: "Press [Setup], touch [Surface], then [Surface Prefs], and turn on [Preamp On Surface].",
            why: "When that option is off, the rotary on the desk controls Trim. Someone may have set it that way for a shared preamp, so ask first.",
            pages: [92]
          },
          {
            id: "q-socket-control",
            level: 2,
            weak: "Preamp controls from the I/O screen",
            ask: "You are on the patch grid and want to check 48V on socket 7 without leaving the screen. How?",
            answer: "Touch the socket number at the top of the grid. A pop-up shows 48V, Pad and Gain for that socket.",
            why: "This works because those controls belong to the socket, not to the channel.",
            pages: [28]
          },
          {
            id: "q-sequential",
            level: 3,
            weak: "Patching a row of channels at once",
            ask: "Six receivers arrive on sockets 9 to 14 and need to feed channels 1 to 6. What is the fastest way on the desk?",
            answer: "Turn on [Patch], hold the block where socket 9 meets channel 1 until the touchscreen rotary lights, turn it to choose six, then lift your finger.",
            why: "It only works if the first block is not patched yet, so clear that one first if you need to.",
            pages: [25]
          },
          {
            id: "q-stereo",
            level: 3,
            weak: "Making a stereo input channel",
            ask: "Playback is on channels 7 and 8 as two mono channels. You want one fader for both. Where do you go?",
            answer: "Press [Setup], touch [Mixer Config], then [Input Stereo]. Switch the 7/8 pair to stereo and touch [Apply].",
            why: "Only odd/even pairs can be joined, so 7 and 8 work but 8 and 9 would not.",
            pages: [85]
          },
          {
            id: "q-dante",
            level: 3,
            weak: "Patching through an option card",
            ask: "The SQ5 has a Dante card. You patched I/O Port channels 1 to 4 to your inputs, but there is no audio. The desk patch is right. What is probably missing?",
            answer: "The patch between the Dante devices themselves, which is made outside the SQ.",
            why: "The I/O screen only connects the desk to its own card. Getting audio from another device to that card is a separate patch.",
            pages: [26]
          }
        ]
      },
      { id: "sq5-routing", name: "Routing and monitor mixes", planned: true },
      { id: "sq5-dcas", name: "DCAs and mutes", planned: true },
      { id: "sq5-scenes", name: "Scenes", planned: true },
      { id: "sq5-test-show", name: "Full test show", planned: true }
    ]
  },
  { id: "rf", name: "RF mics", color: "#ff5f7e", planned: true },
  { id: "dante", name: "Dante and networking", color: "#ffc62e", planned: true },
  { id: "led", name: "LED wall", color: "#ff7a2f", planned: true },
  { id: "lighting", name: "Lighting", color: "#5b7bff", planned: true },
  { id: "laser", name: "Laser safety", color: "#ff4438", planned: true },
  { id: "money", name: "Money and tax basics", color: "#2ee6c0", planned: true }
];

// Later topics live in their own files. This puts one in the place reserved for it above.
window.setTopic = function (subjectId, topic) {
  const topics = window.SUBJECTS.find((subject) => subject.id === subjectId).topics;
  topics[topics.findIndex((reserved) => reserved.id === topic.id)] = topic;
};
