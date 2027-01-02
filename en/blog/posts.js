/* =======================================================================
   BLOG & TIPS — add your posts here.

   Each post is a block between { } with these fields:

     date:  "YYYY-MM-DD"            (required — the page sorts on this)
     type:  "blog"  or  "tip"
     title: "Title of the post"
     body:  `<p>Your text. Use <p>...</p> per paragraph.</p>`

   Only for a tip (type: "tip") you can also add:
     app:    "Name of the app"
     link:   "https://..."           (to the app or website)

   The new blog page also uses:
     slug:     "short-name"          (the address: /en/blog/short-name/)
     topic:    documenten, bestanden, bediening, typen, privacy, uren or achtergrond
     platform: "Mac", "iPhone" or "beide" (both)
     builtin:  true                  (only if it's already on the device)
     intro:    "One or two sentences" (on the card and when sharing)
   After every change, run:  node blog/maak-paginas.js

   To add a post: copy a whole block (including the comma), paste it in and
   edit the fields. The newest one automatically appears at the top.

   AUTOMATIC PUBLISHING: a post with a date in the FUTURE is still hidden
   and appears automatically as soon as that date is reached. This way you
   can queue up all posts now (e.g. a date every Monday) and push once.
   ======================================================================= */

var POSTS = [

  {
    date: "2027-04-12",
    slug: "focus",
    topic: "bediening",
    platform: "iPhone",
    builtin: true,
    intro: "A phone buzzing during a hearing is embarrassing. Turning everything off isn't ideal either, because then you miss the one call that does matter.",
    type: "tip",
    app: "Focus",
    nodisc: true,
    icon: "/blog/icons/settings.png",
    title: "One Focus for court, another for the office",
    body: `<p>A phone buzzing during a hearing is embarrassing. Turning everything off isn't ideal either, because then you miss the one call that does matter. A Focus lets you decide who and what may interrupt you in each situation.</p>
<p><strong>How to create a "Court" Focus</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Go to "Settings" > "Focus" and tap the plus button.</li><li>Choose a custom Focus and call it "Court".</li><li>Choose who may reach you, for instance only your assistant.</li><li>Leave out all apps, or choose only what you really need.</li></ol>
<img src="/blog/img/focus-en.png" alt="Example of a Focus for court and a Focus for the office" width="1360" height="566" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>You turn the Focus on from Control Center. With "Add Schedule" it can also happen by itself: at a set time or in a certain place, such as the court you visit most.</p>
<p><strong>For the office,</strong> a second Focus works well. Let only work apps through, and use a Focus filter to show your work calendar. In the evening, do the opposite.</p>
<p><strong>Not sure it's set up right?</strong> Have someone call you while the Focus is on. And in court, just to be safe, switch your phone to silent as well.</p>`
  },

  {
    date: "2027-04-05",
    slug: "text-from-photo",
    topic: "typen",
    platform: "iPhone",
    builtin: true,
    intro: "Retyping a case number from a letter is tedious, and it's easy to make a mistake.",
    type: "tip",
    app: "Live Text",
    nodisc: true,
    icon: "/blog/icons/photos.png",
    title: "Copy text from a photo with your iPhone",
    body: `<p>Retyping a case number from a letter is tedious, and it's easy to make a mistake. Your iPhone can read the text in a photo, so you can simply copy it. Apple calls this Live Text.</p>
<p><strong>How it works</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Take a photo of the letter or open an existing photo.</li><li>Touch and hold a word in the photo.</li><li>Drag the blue dots until you have everything you need.</li><li>Tap "Copy" and paste the text into an email or note.</li></ol>
<img src="/blog/img/livetekst-en.png" alt="A sample letter with the case number selected for copying" width="1360" height="656" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>Is there a phone number or email address in the photo? Tap it to call or email right away. You can also have text translated on the spot, which is handy for a document in another language. For official use you still need a sworn translation, of course.</p>
<p><strong>Not working?</strong> Go to "Settings" > "General" > "Language & Region" and check that "Live Text" is turned on.</p>
<p><strong>Always check numbers.</strong> A 1 and a 7, or a 0 and an O, sometimes get mixed up, especially in a blurry photo.</p>`
  },

  {
    date: "2027-03-29",
    slug: "screenshots",
    topic: "typen",
    platform: "Mac",
    builtin: true,
    intro: "Capturing a post on a website, forwarding an error message, showing part of a document: with these keys you're done in a second.",
    type: "tip",
    app: "Screenshot",
    nodisc: true,
    icon: "/blog/icons/screenshot.png",
    title: "Taking screenshots: four key combinations worth knowing",
    body: `<p>Capturing a post on a website, forwarding an error message, showing part of a document: with these keys you're done in a second.</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Shift + Command + 3:</strong> your whole screen.</li><li><strong>Shift + Command + 4:</strong> part of your screen. Drag a box around what you need.</li><li><strong>Shift + Command + 4, then the space bar:</strong> a single window, neatly cut out. Click the window.</li><li><strong>Shift + Command + 5:</strong> a bar with all options, including recording your screen.</li></ul>
<img src="/blog/img/schermafbeelding-en.png" alt="Overview of the four screenshot key combinations" width="1360" height="744" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>The handiest trick:</strong> hold down Control as well. The image then goes to your clipboard instead of your desktop. You paste it straight into an email or document, and your desktop stays empty.</p>
<p>Prefer to keep the images in a fixed folder? Press Shift + Command + 5 and choose another location under "Options".</p>
<p><strong>Using a screenshot as evidence?</strong> Make sure the web address and date are visible, and keep the original file. If you want to add arrows or make names unreadable, take a look at Shottr, which I covered earlier.</p>`
  },

  {
    date: "2027-03-22",
    slug: "clipboard-history",
    topic: "typen",
    platform: "Mac",
    builtin: true,
    intro: "You copy a case number, then an address, and the case number is gone. Since macOS Tahoe (version 26), your Mac remembers what you copied earlier.",
    type: "tip",
    app: "Spotlight",
    nodisc: true,
    icon: "/blog/icons/spotlight.png",
    title: "Clipboard history is now built into your Mac",
    body: `<p>You copy a case number, then an address, and the case number is gone. Since macOS Tahoe (version 26), your Mac remembers what you copied earlier. You'll find it in Spotlight, your Mac's search bar.</p>
<p><strong>How it works</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Press Command + Space to open Spotlight.</li><li>Press Command + 4. The first time, your Mac may ask whether you want to allow this.</li><li>You see a list of what you copied. Type a word to search.</li><li>Choose what you need and use it again.</li></ol>
<img src="/blog/img/klembord-en.png" alt="The keys for Spotlight and the clipboard, with a list of copied text" width="1360" height="543" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Think about confidentiality.</strong> Anything you copy can end up in that list, including client data. In "System Settings" > "Spotlight" you can set how long the history is kept, clear it, or turn it off altogether. I would choose a short period.</p>
<p>I previously wrote about Maccy, which does the same thing. If you want to pin snippets or exclude certain apps, Maccy is still the better choice. For everyday use, the built-in version is enough.</p>`
  },

  {
    date: "2027-03-15",
    slug: "smart-folders",
    topic: "bestanden",
    platform: "Mac",
    builtin: true,
    intro: "A Smart Folder is really a saved search. You don't move anything: the folder automatically shows every file that meets your conditions, wherever it is stored.",
    type: "tip",
    app: "Finder",
    nodisc: true,
    icon: "/blog/icons/finder.png",
    title: "Smart Folders: the right documents, always together",
    body: `<p>A Smart Folder is really a saved search. You don't move anything: the folder automatically shows every file that meets your conditions, wherever it is stored.</p>
<p><strong>Example: all PDFs from the last seven days</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open the Finder and choose "File" > "New Smart Folder".</li><li>Click the plus button at the top right.</li><li>As the first condition, choose that the kind is PDF.</li><li>Click the plus again and choose that the file was modified within the last seven days.</li><li>Click "Save" and leave "Add To Sidebar" turned on.</li></ol>
<img src="/blog/img/slimmemap-en.png" alt="Conditions on the left, matching PDFs from different folders on the right" width="1360" height="543" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>The folder now appears on the left of every Finder window and keeps itself up to date.</p>
<p><strong>More ideas for the office:</strong></p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>all documents with a particular case number in the name;</li><li>large files you haven't opened for a year;</li><li>all Word files you worked on this week.</li></ul>
<p><strong>Note:</strong> if you delete a file in a Smart Folder, you delete the real file. If you delete the Smart Folder itself, your files stay where they are.</p>`
  },

  {
    date: "2027-03-08",
    slug: "combine-pdfs",
    topic: "documenten",
    platform: "Mac",
    builtin: true,
    intro: "Filing a court document with its exhibits as a single file? Don't upload your documents to a random website that merges PDFs: you'd be handing over case files.",
    type: "tip",
    app: "Preview",
    nodisc: true,
    icon: "/blog/icons/preview.png",
    title: "Combine PDFs without extra software",
    body: `<p>Filing a court document with its exhibits as a single file? Don't upload your documents to a random website that merges PDFs: you'd be handing over case files. Your Mac can do it by itself.</p>
<p><strong>How it works</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open the first PDF in Preview and choose "File" > "Duplicate". That keeps your original as it is.</li><li>Choose "View" > "Thumbnails". You now see all pages on the left.</li><li>Drag the next PDF from the Finder to the spot in that column where it belongs.</li><li>Drag pages up or down to change the order.</li><li>One page too many? Select it and press the Delete key.</li><li>Save the file under a new name.</li></ol>
<img src="/blog/img/samenvoegen-en.png" alt="A PDF is dragged between pages 1 and 2 in the thumbnail column" width="1360" height="820" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Watch where you drop it.</strong> Afterwards, check in the column that all pages are there and in the right place. If you often create large bundles with bookmarks or page numbers, an app like PDF Expert is more convenient.</p>`
  },

  {
    date: "2027-03-01",
    slug: "rename-files",
    topic: "bestanden",
    platform: "Mac",
    builtin: true,
    intro: "You have a folder full of files with names like \"scan0043.pdf\", and they need to be called \"Exhibit 1\", \"Exhibit 2\" and so on.",
    type: "tip",
    app: "Finder",
    nodisc: true,
    icon: "/blog/icons/finder.png",
    title: "Rename twenty exhibits in ten seconds",
    body: `<p>You have a folder full of files with names like "scan0043.pdf", and they need to be called "Exhibit 1", "Exhibit 2" and so on. You don't have to do that one by one. The Finder does it in one go.</p>
<p><strong>How it works</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Put the files in the right order and select them all.</li><li>Right-click them and choose "Rename".</li><li>In the menu at the top left, choose "Format".</li><li>Under "Name Format", choose "Name and Index".</li><li>Under "Custom Format", type "Exhibit" followed by a space, and choose the number to start with.</li><li>Check the example at the bottom and click "Rename".</li></ol>
<img src="/blog/img/hernoemen-en.png" alt="The old file names on the left, Exhibit 1 to 4 on the right" width="1360" height="635" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>The same window also lets you replace or add text. That way you can put a case number in front of every file name at once.</p>
<p><strong>Did it go wrong?</strong> Press Command + Z and all the old names are back. Check the order in particular, because that's where things usually go wrong.</p>`
  },

  {
    date: "2027-02-22",
    slug: "shortcuts",
    topic: "bediening",
    platform: "beide",
    builtin: true,
    intro: "Your Mac and iPhone come with an app many people never open: Shortcuts.",
    type: "tip",
    app: "Shortcuts",
    nodisc: true,
    icon: "/blog/icons/shortcuts.png",
    title: "Shortcuts: let your Mac and iPhone do the boring work",
    body: `<p>Your Mac and iPhone come with an app many people never open: Shortcuts. It puts things you do over and over behind a single button. You don't need to know how to program. You stack blocks on top of each other, and each block does one thing.</p>
<p><strong>What you can do with it in practice</strong></p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>On your way to court:</strong> one tap messages your office, turns on a Focus and opens the route.</li><li><strong>Photos to PDF:</strong> select a few photos of documents and turn them into one PDF.</li><li><strong>Shrink a PDF:</strong> reduce the size of an attachment that's too big to email.</li><li><strong>Text from an image:</strong> photograph a letter and put the text straight on your clipboard.</li></ul>
<img src="/blog/img/opdrachten-en.png" alt="The example shortcut: receive photos, turn them into a PDF and save it" width="702" height="594" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Your first shortcut in five minutes</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open Shortcuts on your iPhone and tap the plus button. If you see a box asking you to describe your shortcut, tap "Edit".</li><li>Search for "Make PDF" and add that action. Add "Save File" below it.</li><li>Tap the i button at the bottom and turn on "Show in Share Sheet".</li><li>Next to "Make PDF from", tap "Input" and choose "Shortcut Input".</li><li>Tap the name at the top and call the shortcut something like "Make PDF".</li><li>In Photos, select a few photos, tap the share button and choose your shortcut.</li></ol>
<p>On the Mac you can also pin a shortcut to the menu bar or use it as a Quick Action in the Finder. Don't feel like building one yourself? The Gallery has ready-made examples.</p>
<p><strong>Automations</strong> go even further. They start a shortcut by themselves, for example at a set time or when you arrive at the office.</p>
<p><strong>Two tips.</strong> Start small, with one thing you do every day. And with shortcuts made by others, first check which blocks are inside, because a shortcut can also send data.</p>`
  },

  {
    date: "2027-02-15",
    slug: "lock-apps-iphone",
    topic: "privacy",
    platform: "iPhone",
    builtin: true,
    intro: "You show someone a photo or hand over your phone for a moment. One swipe away are your messages and email.",
    type: "tip",
    app: "iPhone",
    nodisc: true,
    icon: "/blog/icons/settings.png",
    title: "Lock or hide apps on your iPhone",
    body: `<p>You show someone a photo or hand over your phone for a moment. One swipe away are your messages and email. That's why you can lock apps individually, so they only open with your face, fingerprint or passcode.</p>
<p><strong>How to lock an app</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Touch and hold the app's icon on your Home Screen.</li><li>Tap "Require Face ID". On some devices it says "Require Touch ID" or "Require Passcode".</li><li>Confirm your choice.</li></ol>
<img src="/blog/img/vergrendelen-en.png" alt="The two choices: lock an app, or hide it as well" width="1360" height="533" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>The contents of a locked app no longer show up in notifications and search results either. Exactly what you want when your phone is on the table during a meeting.</p>
<p><strong>Hiding goes one step further.</strong> If you choose "Hide and Require Face ID", the app disappears from your Home Screen and moves to the "Hidden" folder in the App Library. Note that a hidden app no longer sends notifications. Apple's built-in apps can't be hidden.</p>
<p>My advice: at the very least, lock the apps you use to communicate with clients.</p>`
  },

  {
    date: "2027-02-08",
    slug: "scan-documents-iphone",
    topic: "documenten",
    platform: "iPhone",
    builtin: true,
    intro: "A document handed to you in court, a signed power of attorney, a receipt: your iPhone turns it into a tidy PDF.",
    type: "tip",
    app: "Notes and Files",
    nodisc: true,
    icon: "/blog/icons/notes.png",
    title: "Scan documents with your iPhone, no extra app needed",
    body: `<p>A document handed to you in court, a signed power of attorney, a receipt: your iPhone turns it into a tidy PDF. You don't need a separate scanning app.</p>
<p><strong>Straight into a folder as a PDF</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open the Files app.</li><li>Tap the button with the three dots and choose "Scan Documents".</li><li>Hold your iPhone above the paper. The picture is taken and straightened automatically.</li><li>Scan the next pages and save everything as one file in the folder you want.</li></ol>
<img src="/blog/img/scannen-en.png" alt="The menu in the Files app with the Scan Documents option" width="702" height="521" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Or in a note</strong>: open a note, tap the paperclip and choose "Scan Documents". Handy if you want to add comments right away. You can also sign a scan in Notes.</p>
<p><strong>For a good scan:</strong> put the paper on a dark surface, use light from the side, and choose black and white if it's only text. Give the file a clear name straight away, because you'll never find "Scanned Document 14" again.</p>`
  },

  {
    date: "2027-02-01",
    slug: "share-photo-without-location",
    topic: "privacy",
    platform: "iPhone",
    builtin: true,
    intro: "Your iPhone stores where most photos were taken. If you send such a photo on, the recipient can see that place.",
    type: "tip",
    app: "Photos",
    nodisc: true,
    icon: "/blog/icons/photos.png",
    title: "Share a photo without sharing where you took it",
    body: `<p>Your iPhone stores where most photos were taken. If you send such a photo on, the recipient can see that place. With a photo taken at a client's home, you don't want that.</p>
<p><strong>Per photo, just before sharing</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open Photos and select the photo or photos.</li><li>Tap the share button.</li><li>Tap "Options" at the top.</li><li>Turn off "Location" and share the photo as usual.</li></ol>
<img src="/blog/img/fotolocatie-en.png" alt="The Options screen in Photos, with Location turned off" width="702" height="693" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p>The photo on your own phone doesn't change. Only the copy you send no longer contains a location.</p>
<p><strong>Prefer never to store a location?</strong> Go to "Settings" > "Privacy & Security" > "Location Services" > "Camera" and choose "Never". This only applies to new photos. Bear in mind that a location can also be useful, for instance if you later need to show where a photo was taken.</p>`
  },

  {
    date: "2027-01-25",
    slug: "password-protect-a-pdf",
    topic: "privacy",
    platform: "Mac",
    builtin: true,
    intro: "Sometimes you need to email a document that not everyone should be able to open.",
    type: "tip",
    app: "Preview",
    nodisc: true,
    icon: "/blog/icons/preview.png",
    title: "Protect a PDF with a password",
    body: `<p>Sometimes you need to email a document that not everyone should be able to open. You don't need extra software for that: Preview can put a password on a PDF.</p>
<p><strong>How it works</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open the PDF in Preview and choose "File" > "Export".</li><li>Give the file a different name, so your original stays unprotected.</li><li>Click "Permissions".</li><li>Turn on the option that requires a password to open the document, and enter it twice.</li><li>Enter an owner password as well. It controls who may print, copy or change the document.</li><li>Confirm and click "Save".</li></ol>
<img src="/blog/img/wachtwoord-en.png" alt="Send the file by email and the password by phone or text" width="1360" height="609" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Never send the password in the same email.</strong> Pass it on by phone or text message. Keep a copy yourself, for example in the Passwords app.</p>
<p>A password is a useful extra lock, not a replacement for secure email. If your firm uses a service for that, keep using it for sensitive documents.</p>`
  },

  {
    date: "2027-01-18",
    slug: "redact-a-pdf",
    topic: "privacy",
    platform: "Mac",
    builtin: true,
    intro: "Drawing a black box over a name looks safe, but it often isn't. The text is still underneath and can be revealed with a simple copy and paste.",
    type: "tip",
    app: "Preview",
    nodisc: true,
    icon: "/blog/icons/preview.png",
    title: "How to properly redact a PDF on your Mac",
    body: `<p>Drawing a black box over a name looks safe, but it often isn't. The text is still underneath and can be revealed with a simple copy and paste. Preview, the app your Mac uses to open PDFs, has a feature that really removes the text: "Redact".</p>
<p><strong>How it works</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Open the PDF in Preview and first choose "File" > "Duplicate". Preview saves changes automatically, so always work on a copy.</li><li>Choose "Tools" > "Redact".</li><li>Drag across the text you want to remove. It turns black.</li><li>Save the document and close it. The text is only permanently removed once you close it.</li></ol>
<img src="/blog/img/zwartlakken-en.png" alt="On the left the name under the black box can still be copied, on the right it is really gone" width="1360" height="590" loading="lazy" style="display:block;width:100%;max-width:620px;height:auto;margin:1.25rem auto;border-radius:12px;border:1px solid var(--brd)">
<p><strong>Always check the result.</strong> Open the copy again, press Command + F to search for the name you redacted, and try to copy the text under a black box. If nothing turns up, it worked. Take extra care with scanned documents, and don't forget the file name: it often contains a name too.</p>`
  },

  {
    date: "2027-01-11",
    slug: "clean-up-zip-files",
    topic: "bestanden",
    platform: "Mac",
    builtin: true,
    intro: "You receive a case file as a zip, double-click it, and the folder of documents appears.",
    type: "tip",
    app: "Archive Utility",
    nodisc: true,
    icon: "/blog/icons/archiveringshulp.png",
    title: "No more duplicate zip files in your Downloads folder",
    body: `<p>You receive a case file as a zip, double-click it, and the folder of documents appears. But the zip file itself stays right next to it. A few months later, your Downloads folder is full of files you unpacked long ago. Your Mac can tidy that up for you. The setting has been around for years, but it sits in an app almost nobody ever opens.</p>
<p><strong>How to set it up</strong></p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75">
<li>Press Command + Space, type "Archive Utility" and press Enter. No window appears, only a menu bar at the top.</li>
<li>Press Command + comma to open the settings.</li>
<li>Next to "After expanding", choose "move archive to Trash".</li>
</ol>
<p>That's it. From now on, double-clicking a zip file leaves you with just the unpacked folder.</p>
<p>The same menu also offers "delete archive", which removes the zip file straight away. I recommend the Trash: if you do need the original, you can simply get it back. If you want the Trash to empty itself, go to the Finder settings and, under "Advanced", turn on removing items after 30 days.</p>
<p>Want to go further and have other downloads sorted automatically too? Take a look at Hazel, which I covered earlier. The idea for this tip came from <a href="https://9to5mac.com/2026/12/11/this-one-macos-setting-has-made-my-downloads-folder-much-less-cluttered/">9to5Mac</a>.</p>`
  },

  {
    date: "2027-01-04",
    slug: "soulver-calculations",
    topic: "uren",
    platform: "Mac",
    intro: "Sometimes you just want to work something out quickly without setting up a spreadsheet: a sum of items, an interest amount, a split of costs.",
    type: "tip",
    app: "Soulver",
    icon: "/blog/icons/soulver.png",
    link: "https://soulver.app",
    title: "Soulver: a notepad that does the maths with you",
    body: `<p>Sometimes you just want to work something out quickly without setting up a spreadsheet: a sum of items, an interest amount, a split of costs. <a href="https://soulver.app">Soulver</a> is a notepad in which you simply calculate in words. You type "fee 2,500 + 21% VAT" or "350 per hour × 6.5 hours", and the answer appears right next to your line. Your calculation stays readable, so you can adjust it later and follow how you arrived at an amount.</p>
<p>That works far more pleasantly than a bare calculator, where one typo costs you the overview. You can give intermediate results a name and keep calculating with them ("subtotal", "VAT"), combine amounts with percentages, and even work with dates and currencies. For legal practice it's handy when checking a fee, splitting costs, working out statutory interest or a simple deadline calculation. Soulver is a paid app, but it's one you'll probably open more often than you expect beforehand — like a smart notepad that thinks along with you instead of just handing you an answer.</p>`
  },

  {
    date: "2027-01-02",
    slug: "software-for-lawyers",
    topic: "achtergrond",
    platform: "beide",
    intro: "Search for software for lawyers and you mostly find large practice management suites. They are needed, but they are only part of the story.",
    type: "blog",
    title: "What software does a lawyer need?",
    body: `<p>Search for software for lawyers and you mostly find large practice management suites. They are needed, but they are only part of the story. A lawyer's work consists of hundreds of small actions every week, and a suite often doesn't help with those.</p>
<p>I split it into two layers.</p>
<p><strong>The foundation: a practice management system</strong></p>
<p>Case files, time tracking, billing, your contacts. You want those in one system, especially if your office works in it together. When choosing one, pay attention to two things in particular:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Does it work on your phone?</strong> Not just "there is an app", but: can you open a case file, read a document and log your hours on the go? Unfortunately, many of the mobile apps of widely used software suites are not exactly outstanding.</li><li><strong>Does it fit your area of law?</strong> A suite for the whole legal profession is not the same as a suite for your practice. Ask about the things you do every day.</li></ul>
<p><strong>The layer on top: small tools</strong></p>
<p>This is where you save the most time, and it costs little or nothing.</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Standard texts.</strong> Type a few letters and a whole paragraph appears. You can do this with <a href="/en/blog/text-replacement-macos/">Text Replacement</a>, which is already on your Mac, or with an app such as <a href="/en/blog/atext-standard-text/">aText</a>.</li><li><strong>PDFs.</strong> Combining, redacting, protecting with a password. Your Mac can already do much of this itself: <a href="/en/blog/combine-pdfs/">combining PDFs</a>, <a href="/en/blog/redact-a-pdf/">truly redacting</a>, <a href="/en/blog/password-protect-a-pdf/">a PDF with a password</a>. For more, there is <a href="/en/blog/pdf-expert/">PDF Expert</a>, among others.</li><li><strong>Time tracking.</strong> Hours you don't write down right away are lost. Take a look at <a href="/en/blog/timing-billable-hours/">Timing</a>: it keeps track of what you work on, so you don't have to reconstruct anything afterwards.</li><li><strong>Security.</strong> You can encrypt confidential documents in the cloud with apps such as <a href="/en/blog/cryptomator-encryption/">Cryptomator</a>. Store your passwords in the Passwords app, which is already on your Mac and iPhone.</li><li><strong>On the go.</strong> You can scan a document with your iPhone, <a href="/en/blog/scan-documents-iphone/">without an extra app</a>. And with a <a href="/en/blog/focus/">focus for court hearings</a> your phone goes silent by itself.</li></ul>
<p><strong>And a few I built myself</strong></p>
<p>Because I couldn't find them anywhere:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><a href="/en/verhinderdata/">Verhinderdata</a> takes your unavailable dates from your calendar.</li><li><a href="/en/afstanden/">Afstanden</a> gives you the postcode and kilometres for your legal aid claim.</li><li><a href="/en/qrfactuur/">QRfactuur</a> puts a payment QR code on your invoice.</li><li><a href="https://ritlog.com/en/">RitLog</a> keeps track of your trips.</li></ul>
<p>A good practice management system is the foundation. But you save time with the small things.</p>`
  },

  {
    date: "2027-01-02",
    slug: "qr-code-on-invoice",
    topic: "documenten",
    platform: "Mac",
    intro: "With a payment QR code on your invoice, your client doesn't have to type anything. Scan, confirm, done.",
    type: "blog",
    icon: "/blog/icons/qrfactuur.png",
    title: "A QR code on your invoice: your client pays with one scan",
    body: `<p>For your client, paying an invoice usually means typing the account number, the amount and the reference into the banking app. That takes effort, and with one typo the payment doesn't come through properly.</p>
<p>A payment QR code solves that. Your client opens the banking app, scans the code, and everything is filled in correctly: your account number, your name, the amount and the invoice number. All they have to do is confirm.</p>
<p><strong>How does it work?</strong></p>
<p>The QR code follows a European standard for bank transfers. Most Dutch banking apps can read it, including ING, Rabobank, ABN AMRO, SNS, ASN, RegioBank, bunq, Knab and Triodos.</p>
<p><strong>How to put one on your invoice</strong></p>
<p>You can do this with <a href="/en/qrfactuur/">QRfactuur</a>, a free Mac app I made:</p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Drag your invoice PDF into the window.</li><li>The app reads the amount and the invoice number from the PDF.</li><li>Choose the corner where the QR code goes.</li><li>Save the invoice as a PDF, with the QR code on it.</li></ol>
<p>Everything happens on your Mac. Your invoices don't go anywhere.</p>
<p><strong>It also works the other way round</strong></p>
<p>Did you receive an invoice yourself? QRfactuur reads the account number, the amount and the reference from the PDF and turns them into a QR code. You scan it with your own banking app. The app checks the account number for errors, so a misread digit stands out. You always confirm the payment itself in your banking app.</p>
<p>The easier paying is, the sooner you get paid.</p>`
  },

  {
    date: "2027-01-02",
    slug: "unavailable-dates",
    topic: "uren",
    platform: "beide",
    intro: "Unavailable dates (verhinderdata) are the days on which you as a lawyer can't attend. The problem isn't submitting them, it's working them out.",
    type: "blog",
    icon: "/blog/icons/verhinderdata.png",
    title: "Unavailable dates: what are they, and how do you share them quickly?",
    body: `<p>Unavailable dates, verhinderdata in Dutch, are the days on which you as a lawyer can't attend, for example because you already have a hearing, are on holiday or have a fixed day off. Courts ask for them, so that a hearing can be scheduled on a day when you can be there too.</p>
<p>The problem isn't submitting them. The problem is working them out.</p>
<p><strong>This is how it usually goes</strong></p>
<p>You open your calendar, leaf a few months ahead and write down which days are full. Then you turn that into a list, in a letter or an email. It takes a quarter of an hour every time, and it's easy to miss one.</p>
<p><strong>This is how it can be faster</strong></p>
<p>With <a href="/en/verhinderdata/">Verhinderdata</a>, a free app for Mac and iPhone that I made:</p>
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Choose a period, for example the next three months.</li><li>The app reads your calendar and lists all days with appointments.</li><li>Consecutive days become one block, for example "3 to 7 March".</li><li>Copy the overview and paste it into your letter or email.</li></ol>
<p>You can also set which calendars count, which appointments don't (for example everything with "lunch" in the title) and which weekdays are always off.</p>
<p><strong>For the whole office</strong></p>
<p>Does your secretary keep track of the unavailable dates of several lawyers? Then you add everyone with their own calendars. You fetch them in one go, for one lawyer, for everyone or for a combination. For each date you see who can't make it.</p>
<p>The app works with the calendars on your Mac, including Outlook. Everything stays on your own device.</p>`
  },

  {
    date: "2027-01-02",
    slug: "tracking-billable-hours",
    topic: "uren",
    platform: "beide",
    intro: "Almost every lawyer records fewer hours than they work. Three ways to leave less on the table.",
    type: "blog",
    icon: "/blog/icons/timing.png",
    title: "Tracking billable hours: how to leave less on the table",
    body: `<p>Almost every lawyer records fewer hours than they work. Not because they don't work hard, but because they don't write it down right away. A ten-minute phone call, an email in between, a document you quickly read through. By the end of the day you no longer remember.</p>
<p>Three ways that work.</p>
<p><strong>1. Record it right away</strong></p>
<p>The best way, and the hardest. Do you work in a practice management system with an app on your phone? Then record your time right after a meeting or hearing, while still in the hallway. Twenty seconds now saves ten minutes of searching later.</p>
<p><strong>2. Let your computer keep track</strong></p>
<p>An app such as <a href="/en/blog/timing-billable-hours/">Timing</a> keeps track on your Mac of which documents, emails and websites you work on. At the end of the day you see a timeline and assign the blocks to your case files. No timers you forget to start or stop.</p>
<p><strong>3. A fixed moment every day</strong></p>
<p>Set a reminder for five o'clock: record your hours. Five minutes, every day. Go through your calendar, your sent mail and your call history. Almost everything you did is in there.</p>
<p><strong>What doesn't work</strong></p>
<p>Reconstructing everything at the end of the week or the month. You forget the small things, and those are exactly what adds up. Ten minutes a day easily becomes forty hours by the end of the year.</p>`
  },

  {
    date: "2027-01-02",
    slug: "distance-between-postcodes",
    topic: "uren",
    platform: "Mac",
    intro: "For a claim with the Dutch Legal Aid Board you need the postcode and sometimes the kilometres. That can be faster than looking it up every time.",
    type: "blog",
    icon: "/blog/icons/afstanden.png",
    title: "Calculating the distance between two postcodes, for your claim",
    body: `<p>If you claim a criminal case or duty case with the Legal Aid Board (Raad voor Rechtsbijstand), you need the postcode of the location. For a duty case, also the kilometres from your office to that location. You look that up again every time: the address of the police station, the postcode, and then a route planner for the distance.</p>
<p>That can be faster.</p>
<p><strong>With Afstanden it's in your menu bar</strong></p>
<a href="/en/afstanden/">Afstanden</a> is a free Mac app I made for exactly this:
<ol style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Click the icon in your menu bar.</li><li>Type a name, place or abbreviation, such as CZO or APU.</li><li>You immediately see the postcode and the driving distance from your office.</li><li>Click it, and it's on your clipboard. Paste it into your claim on Mijn RvR.</li></ol>
<p><strong>All locations are already in it</strong></p>
<p>With one tap you download complete lists:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>the Supreme Court, all district courts, courts of appeal, subdistrict locations and public prosecutor's offices;</li><li>all prisons, juvenile institutions and forensic psychiatric centres;</li><li>all police stations in the Netherlands.</li></ul>
<p>The app then calculates the distances from your office address, via Apple Maps. You can also add your own locations and give locations your own search terms.</p>
<p><strong>Do you drive a lot for work?</strong></p>
<p>Then <a href="https://ritlog.com/en/">RitLog</a> might be something for you too. It lets you keep track of your trips on your iPhone, with odometer readings and allowance.</p>`
  },

  {
    date: "2027-01-01",
    slug: "a-good-2027",
    topic: "achtergrond",
    intro: "Half a year ago I started this site. A look back, and best wishes for 2027.",
    type: "blog",
    title: "A good 2027",
    body: `<p>Half a year ago I started this site. The idea was simple: I make apps that I need in my own practice, and I share them with colleagues. On top of that, I write a weekly tip about apps that make the work lighter.</p>
<p>There are now four apps: <a href="/en/verhinderdata/">Verhinderdata</a>, <a href="/en/afstanden/">Afstanden</a>, <a href="/en/qrfactuur/">QRfactuur</a> and <a href="https://ritlog.com/en/">RitLog</a>. And 29 posts have appeared, from standard texts with <a href="/en/blog/atext-standard-text/">aText</a> to <a href="/en/blog/swish-arrange-windows/">arranging windows</a> and <a href="/en/blog/setting-up-a-new-mac/">setting up a new Mac</a>.</p>
<p>Almost all of those tips come from the same insight. A lawyer's work consists largely of small actions that keep coming back. Every action you no longer have to do yourself is time for your client.</p>
<p>That remains the starting point in 2027. The tips continue, every Monday.</p>
<p>Thanks to everyone who tried an app or passed on a tip. I wish you a good and healthy 2027.</p>`
  },

  {
    date: "2026-12-28",
    slug: "setting-up-a-new-mac",
    topic: "achtergrond",
    platform: "Mac",
    builtin: true,
    intro: "Your new Mac has arrived. Now what? My tips for getting to work quickly.",
    type: "blog",
    icon: "/blog/icons/settings.png",
    title: "Your new Mac has arrived. Now what?",
    body: `<p>Your new Mac has arrived. Now what? My tips for getting to work quickly.</p>
<p>The way your new Mac is set up by default may not be the way you like to work. It certainly is not for me. Right after unpacking it, I first set everything up the way I like it.</p>
<p><strong>The settings</strong></p>
<p><strong>Dark mode.</strong> Under "Appearance" I choose "Dark". A matter of taste, I know. But if you are finishing a brief late in the evening, you would rather not stare into a light box.</p>
<p><strong>Trackpad and mouse speed.</strong> By default the pointer is too slow. Far too slow. Under "Trackpad" and under "Mouse" I push the tracking speed up considerably. The smallest change with the biggest effect: you notice it with every movement, all day long.</p>
<p><strong>Tap to click.</strong> Also under "Trackpad". A light tap instead of a click. Once you are used to it for a week, you no longer understand why it is not on by default.</p>
<p><strong>Tap with two fingers.</strong> Under "Secondary click" I choose "Click or tap with two fingers". The right-click menu – "Copy", "Rename", "Open With" – is then under two fingertips.</p>
<p><strong>Three-finger drag.</strong> Moving a window or dragging a file into a folder without holding the trackpad down: you simply glide over it with three fingers. It is so pleasant that it is surprising where Apple has hidden the setting. Not under "Trackpad", where you would look for it, but under "Accessibility" > "Pointer Control" > "Trackpad Options". Turn on "Use trackpad for dragging" and choose "Three Finger Drag".</p>
<p><strong>Hot Corners.</strong> My favourite. Under "Desktop & Dock" > "Hot Corners" you give each corner of the screen a task. Move the pointer into the corner, and it happens.</p>
<p>This is how I have set them up. Which task you give to which corner is, of course, up to you.</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li>Top left: <strong>Mission Control</strong>. All open windows side by side.</li><li>Bottom left: <strong>Application Windows</strong>. Only the windows of the app you are in – handy with five Word documents open.</li><li>Bottom right: <strong>Desktop</strong>. Everything slides aside.</li><li>Top right: <strong>nothing</strong>.</li></ul>
<p>That last one is no mistake. The top right of the menu bar holds the clock, Control Center and a row of buttons. Your pointer is there all the time. A hot corner in that spot will go off all the time when you do not want it to. It would drive me mad.</p>
<p><strong>A calm Dock.</strong> Under "Desktop & Dock" I turn off "Show suggested and recent apps in Dock". Otherwise apps appear in the Dock that you did not put there yourself, and everything keeps shifting one place over. A Dock should be predictable.</p>
<p><strong>Finder.</strong> The Finder is the Mac's filing cabinet. Four settings make it a lot clearer:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Show file extensions.</strong> Under Finder > "Settings" > "Advanced" I turn on "Show all filename extensions". Then you see at once whether you are about to send a .pdf or a .docx. That difference matters.</li><li><strong>Path bar and status bar.</strong> In the "View" menu I choose "Show Path Bar" and "Show Status Bar". At the bottom of the window you then see which folder you are in, how many files it holds and how much space is left.</li><li><strong>New windows open in your own folder.</strong> Under "General" you choose what a new Finder window shows. Not "Recents", but the folder you work in – for me, the case files folder.</li><li><strong>Search the current folder.</strong> Under "Advanced" I set "When performing a search" to "Search the Current Folder". If you search within a case file, you want results from that case file, not from the whole Mac.</li></ul>
<p><strong>Apps that start right away.</strong> Under "General" > "Login Items" I add my regular apps, so they are ready as soon as the Mac starts.</p>
<p>While you are there, check what is already on that list. Apps that add themselves without asking do not belong there – remove them. But the apps you open first every morning anyway, the Mac may as well open for you in advance.</p>
<p><strong>Touch ID and Apple Pay.</strong> Under "Touch ID & Password" I register my fingerprint. Unlocking, filling in passwords, approving installations: a finger on the key. Under "Wallet & Apple Pay" I add all my cards. Paying in the browser then works the same way.</p>
<p><strong>Passwords.</strong> This one matters most, and it is used least. Many people still use the same password everywhere, or keep a list in a note. There is no need for that any more. Apple has its own app for it, Passwords, and it is already on your Mac. It creates strong passwords, remembers them, fills them in with your fingerprint and also stores passkeys and two-factor verification codes. Under your Apple Account, in "iCloud", turn on "Passwords" as well, and they are on your iPhone and iPad too, encrypted. Free, built in and secure.</p>
<p><strong>The apps</strong></p>
<p>Then I immediately install this lineup:</p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Proton Mail, Proton Drive and Proton VPN.</strong> Email, storage and a secure connection, from a Swiss company that encrypts your data and earns its money from subscriptions – not from your data. For a lawyer, that is no luxury.</li><li><strong>Signal and WhatsApp.</strong> Signal where possible. WhatsApp because clients simply use it.</li><li><strong><a href="/en/blog/atext-standard-text/">aText</a>.</strong> Standard texts with a few letters.</li><li><strong><a href="/en/blog/folder-quick-look/">Folder Quick Look</a> and <a href="/en/blog/folder-peek/">Folder Peek</a>.</strong> Look inside a folder without opening it, and folders as a menu in the menu bar.</li><li><strong><a href="/en/blog/new-file-menu/">New File Menu</a>.</strong> A new, empty document from the right-click menu. Especially if you are used to working on Windows, this will feel pleasantly familiar.</li><li><strong><a href="/en/blog/tasktab-to-do-list/">TaskTab</a>.</strong> My to-do list, always within reach.</li><li><strong><a href="/en/blog/ice-menu-bar/">Ice</a>.</strong> A tidy menu bar. Only the icons you really need stay visible.</li><li><strong>My own apps:</strong> <a href="/en/verhinderdata/">Verhinderdata</a>, <a href="/en/afstanden/">Afstanden</a> and <a href="/en/qrfactuur/">QRfactuur</a>. I made them because I needed them myself. That is still the best reason to make an app.</li></ul>
<p><strong>A few more things</strong></p>
<ul style="margin:0 0 1rem 1.3rem;color:var(--t2);font-size:0.95rem;line-height:1.75"><li><strong>Update first.</strong> A new Mac rarely ships with the latest version of macOS. "General" > "Software Update".</li><li><strong>Find My Mac and FileVault.</strong> Lost then does not mean gone: you can locate the Mac or erase it remotely. And without your password the drive is unreadable.</li><li><strong>A backup.</strong> Time Machine and an external drive. The first run takes a long time. After that you will not notice it, until the day you need it.</li></ul>
<p>Perhaps an hour of work. After that it is no longer a new Mac. It is your Mac.</p>`
  },

  {
    date: "2026-12-28",
    slug: "maccy-clipboard-history",
    topic: "typen",
    platform: "Mac",
    intro: "How often do you copy something, paste something else over it, and lose that first thing?",
    type: "tip",
    app: "Maccy",
    icon: "/blog/icons/maccy.png",
    link: "https://maccy.app",
    title: "Maccy: your clipboard history within reach",
    body: `<p>How often do you copy something, paste something else over it, and lose that first thing? <a href="https://maccy.app">Maccy</a> remembers your clipboard history, so you can always go back to what you copied earlier. One shortcut, and you see a list of your latest clippings — text, links, a case number, an IBAN — from which you pick the right one directly.</p>
<p>It sounds small, but in practice it helps throughout the day. When drafting a document you often copy several things in a row: a quotation, a citation, an address. With Maccy you don't have to keep jumping back and forth to fetch each item separately — you paste them in the order that suits you. You can search your history and pin frequently used fragments. Maccy is free, open source and easy on system resources; it runs invisibly in your menu bar. Good to know: your clipboard can contain sensitive data, so you can set how long the history is kept and exclude certain items. A simple tool that, once in use, feels indispensable.</p>`
  },

  {
    date: "2026-12-21",
    slug: "shottr-screenshots",
    topic: "typen",
    platform: "Mac",
    intro: "Taking a screenshot on a Mac is easy, but actually doing something with it — adding an arrow, highlighting a passage, wiping out sensitive data — is cumbersome with the…",
    type: "tip",
    app: "Shottr",
    icon: "/blog/icons/shottr.png",
    link: "https://shottr.cc",
    title: "Shottr: take screenshots, annotate them and OCR",
    body: `<p>Taking a screenshot on a Mac is easy, but actually doing something with it — adding an arrow, highlighting a passage, wiping out sensitive data — is cumbersome with the built-in tools. <a href="https://shottr.cc">Shottr</a> makes that lightning-fast. You take a screenshot and can draw on it right away: arrows, boxes, text, numbering, and a blur tool to make names or amounts unreadable before you share anything.</p>
<p>Two features stand out for legal work. The built-in text recognition (OCR) lets you copy text out of an image or scan — handy when you quickly want to take a passage from a photographed document. And with the measuring tool you can point precisely, for example in a floor plan or drawing. Shottr is light, lightning-fast and — a nice detail — free for personal use. Everything happens locally on your Mac; nothing goes to a server. For anyone who regularly has to capture, annotate and safely share part of their screen, this is a small tool you'll use surprisingly often.</p>`
  },

  {
    date: "2026-12-14",
    slug: "raycast",
    topic: "bediening",
    platform: "Mac",
    intro: "Raycast replaces the built-in Spotlight search bar with a lightning-fast command bar that can do much more.",
    type: "tip",
    app: "Raycast",
    icon: "/blog/icons/raycast.png",
    link: "https://www.raycast.com",
    title: "Raycast: run your whole Mac from a single bar",
    body: `<p><a href="https://www.raycast.com">Raycast</a> replaces the built-in Spotlight search bar with a lightning-fast command bar that can do much more. With one shortcut you call it up and type what you want: open an app, find a file, do a calculation, check your calendar, paste a text snippet or move a window — without taking your hands off the keyboard.</p>
<p>Where it really saves time is the sum of small things. Instead of clicking through folders and menus with your mouse, you type a few letters and you're there. You can set up fixed text blocks (snippets) for sentences you type over and over, consult a clipboard history, and use extensions to link to the services you use. For a busy practice in which you switch between documents, email and calendar all day, Raycast keeps you in a calm, keyboard-driven flow. The basics are free and set up in a few minutes; you don't have to learn everything at once, but can discover step by step which commands pay off most for you. Once you're used to it, you won't want to go back to clicking.</p>`
  },

  {
    date: "2026-12-07",
    slug: "cryptomator-encryption",
    topic: "privacy",
    platform: "beide",
    intro: "Many lawyers keep documents in the cloud — iCloud, Dropbox, OneDrive — for the convenience of access anywhere.",
    type: "tip",
    app: "Cryptomator",
    icon: "/blog/icons/cryptomator.png",
    link: "https://cryptomator.org",
    title: "Cryptomator: confidential documents encrypted in the cloud",
    body: `<p>Many lawyers keep documents in the cloud — iCloud, Dropbox, OneDrive — for the convenience of access anywhere. But simply putting confidential files with a cloud service feels uncomfortable. <a href="https://cryptomator.org">Cryptomator</a> solves that: it encrypts your files before they leave your device, so the cloud service only sees unreadable gibberish. You just work with a normal folder (a "vault"), and Cryptomator handles the encryption in the background.</p>
<p>The key stays with you, protected by a password you choose yourself; no one else — not even the cloud service — can get in. That fits precisely with professional confidentiality and the demands you place on data protection. Cryptomator is free and open source, which means its workings are verifiable and not dependent on the promises of a single company. It works on your Mac, but also on Windows, iPhone and Android, so you can open your vault anywhere. Setting it up takes minutes: create a vault, choose a password, put files in. For anyone who wants to use the cloud without giving up confidentiality, this is a reassuring, low-threshold solution.</p>`
  },

  {
    date: "2026-11-30",
    slug: "timing-billable-hours",
    topic: "uren",
    platform: "Mac",
    intro: "Tracking billable hours is a necessary evil: you're so absorbed in a case that you forget to start the timer, and reconstructing it afterwards becomes guesswork.",
    type: "tip",
    app: "Timing",
    icon: "/blog/icons/timing.png",
    link: "https://timingapp.com",
    title: "Timing: billable hours without timers you forget",
    body: `<p>Tracking billable hours is a necessary evil: you're so absorbed in a case that you forget to start the timer, and reconstructing it afterwards becomes guesswork. <a href="https://timingapp.com">Timing</a> turns that around. The app automatically records in the background what you spend your time on — which documents, apps and websites you use and for how long — without you having to start or stop a timer yourself.</p>
<p>At the end of the day or week you see a clear overview and drag those blocks onto the right case or client. Because the measurement is based on facts rather than your memory, you miss far fewer hours — and that adds up. You can set up projects and rates and export a tidy report for your administration. Everything stays locally on your Mac; Timing doesn't send your activity to an external server, which matters for confidential work. It's a paid app, but for anyone who works on an hourly basis, accurate time tracking quickly pays for itself. No more timers you forget — just work, and afterwards book what you actually did.</p>`
  },

  {
    date: "2026-11-23",
    slug: "hazel-downloads-folder",
    topic: "bestanden",
    platform: "Mac",
    intro: "Your Downloads folder is probably a mess: receipts, pleadings, scans and screenshots piling up until you can't find anything.",
    type: "tip",
    app: "Hazel",
    icon: "/blog/icons/hazel.png",
    link: "https://www.noodlesoft.com",
    title: "Hazel: a Downloads folder that cleans up after itself",
    body: `<p>Your Downloads folder is probably a mess: receipts, pleadings, scans and screenshots piling up until you can't find anything. <a href="https://www.noodlesoft.com">Hazel</a> tidies that up for you automatically. You set simple rules — "if a file is called 'invoice', move it to the Administration folder" or "if there's a case number in the name, put it in the right case folder" — and Hazel runs them in the background the moment a file arrives.</p>
<p>The nice part is that you need no programming knowledge at all: you build the rules with drop-down menus. You can have files renamed to a fixed pattern (for example date + description), sorted by type, old files archived, or the trash emptied periodically. For anyone who works with a fixed folder structure per case, that's worth gold: you download a document, and moments later it's sitting in the right place, neatly renamed. It saves you small actions every week that add up considerably. Hazel runs quietly in the background and needs almost no attention after setup — exactly what you want from a tidying helper.</p>`
  },

  {
    date: "2026-11-16",
    slug: "devonthink-case-documents",
    topic: "documenten",
    platform: "Mac",
    intro: "Anyone who practices law for years accumulates mountains of digital documents: pleadings, case law, correspondence, scans.",
    type: "tip",
    app: "DEVONthink",
    icon: "/blog/icons/devonthink.png",
    link: "https://www.devontechnologies.com/apps/devonthink",
    title: "DEVONthink: all your case documents in one searchable database",
    body: `<p>Anyone who practices law for years accumulates mountains of digital documents: pleadings, case law, correspondence, scans. <a href="https://www.devontechnologies.com/apps/devonthink">DEVONthink</a> is a powerful document database that keeps all of it in one place, makes it searchable and organises it intelligently. You drag files in — PDFs, emails, web pages, notes — and the app keeps everything tidy in folders and groups, with a lightning-fast search that also looks inside the text of your documents.</p>
<p>Two things are especially useful for legal work. First, the built-in OCR: scanned documents become searchable automatically, so later you can search for a name or case number instead of digging through folder after folder. Second, the smart groups, which bring related documents together — handy when a file consists of dozens of separate documents. Everything stays locally on your Mac (with optional encrypted syncing), which fits nicely with professional confidentiality. DEVONthink isn't the cheapest or the simplest app, and you need to take some time to set it up. But anyone who seriously manages a lot of documents gets a digital archive in return that grows with your practice.</p>`
  },

  {
    date: "2026-11-09",
    slug: "tasktab-to-do-list",
    topic: "bediening",
    platform: "Mac",
    intro: "A lawyer juggles loose to-dos all day long: a deadline that's running, a client who needs a call back, a document that still has to go out.",
    type: "tip",
    app: "TaskTab",
    icon: "/blog/icons/tasktab.png",
    link: "https://fiplab.com/apps/task-tab-for-mac",
    title: "TaskTab: your to-do list within reach in the menu bar",
    body: `<p>A lawyer juggles loose to-dos all day long: a deadline that's running, a client who needs a call back, a document that still has to go out. TaskTab keeps that list within reach from your menu bar — one click or a shortcut, and you add something or check it off, without opening a separate program or interrupting your work.</p>
<p>It's deliberately simple: add tasks, check them off, reorder them, and optionally a counter in the menu bar showing how many are still open. Your tasks sync via iCloud to your other Macs, so your list is the same everywhere. Not a complicated project system with folders and labels, but just enough to get through the day. For anyone who wants to keep the loose ends of a busy practice tidy without setting up a heavy task manager, this is a calming, lightweight solution that's always one glance away.</p>`
  },

  {
    date: "2026-11-02",
    slug: "alttab-switch-windows",
    topic: "bediening",
    platform: "Mac",
    intro: "Anyone who keeps lots of documents open at once — a writ of summons, the case file, a browser with case law — knows the annoyance of ⌘-Tab on the Mac: it switches between…",
    type: "tip",
    app: "AltTab",
    icon: "/blog/icons/alttab.png",
    link: "https://alt-tab-macos.netlify.app",
    title: "AltTab: switch between windows like on Windows",
    body: `<p>Anyone who keeps lots of documents open at once — a writ of summons, the case file, a browser with case law — knows the annoyance of ⌘-Tab on the Mac: it switches between apps, not between individual windows. If you have three Word documents open, ⌘-Tab won't get you to the right one directly.</p>
<p>AltTab solves that. With ⌥-Tab you get, just like on Windows, an overview with thumbnails of all your open windows and you jump straight to the right one. You see at a glance what's where, instead of guessing blindly. AltTab is free, open source and set up in a few taps; you can adjust the shortcut and the display yourself. Together with DockDoor (see that tip), it finally makes switching between documents on the Mac just as smooth as many are used to from Windows. For anyone who works between documents all day, it saves a surprising amount of time.</p>`
  },

  {
    date: "2026-10-26",
    slug: "why-a-mac",
    topic: "achtergrond",
    platform: "Mac",
    intro: "There is still a Mac mini from 2010 here. Next to it, a MacBook Air from 2013. And I still enjoy working on an iPad Pro from 2018.",
    type: "blog",
    icon: "/blog/icons/apple.png",
    title: "Why a Mac",
    body: `<p>There is still a Mac mini from 2010 here. Next to it, a MacBook Air from 2013. And I still enjoy working on an iPad Pro from 2018. The devices last longer than you can reasonably expect to use them.</p>
<p>A Mac stays fast for years and gets updates for a long time. And it freezes far less often at exactly the wrong moment – right before a deadline, or in court.</p>
<p>Then there is security. For a lawyer, that matters most.</p>
<p>Apps run isolated from each other. The disk is encrypted by default. And Apple makes its money from hardware, not from <em>your</em> data. If you take professional confidentiality seriously, that is where you start.</p>
<p>Just as important is how pleasant the system is to use. Apple pays enormous attention to detail and ease of use. Not as decoration. Steve Jobs put it more briefly: "design is how it works".</p>
<p>Features that simply fall into place save you small frustrations every day – and small frustrations, every day, are not small frustrations.</p>
<p>The devices work together seamlessly. Copy a paragraph on your iPhone and paste it on your Mac. The files on your Mac's desktop also open on your iPhone and your iPad. Etc.</p>
<p>Now there is something new. Many of the most interesting AI applications come to the Mac first these days, run on Apple's own chips and stay local on your device. <em>Local</em> is the word that matters. In some of my own tools I use Apple's local AI, and for confidential information that is a blessing: nothing goes to a third party's server.</p>
<p>The objection I hear most often from colleagues: many people use Windows, it is the standard. It is true that many people use Windows. But by now an enormous number of people use a Mac too. As an argument, "the standard" has not held up for years.</p>
<p>No system is perfect. For legal practice, this comes closest.</p>`
  },

  {
    date: "2026-10-19",
    slug: "apple-maps",
    topic: "achtergrond",
    platform: "beide",
    intro: "Looking up an address, or the travel time to a hearing: I once reached for Google Maps automatically. Not anymore. My default is Apple Maps.",
    type: "blog",
    icon: "/blog/icons/maps.png",
    title: "Why I use Apple Maps",
    body: `<p>Looking up an address, or the travel time to a hearing: I once reached for Google Maps automatically. Not anymore. My default is <a href="https://www.apple.com/maps/">Apple Maps</a>.</p>
<p>I have two reasons for that: privacy and the better interface.</p>
<p>Privacy first.</p>
<p>When you look up a route, you reveal where you are going. For a lawyer, that can be a client, a prison or an opposing party. Apple does not link those searches to your account, but to random codes that keep changing. The precise location you searched from is <a href="https://www.apple.com/privacy/features/">replaced by a less exact one within 24 hours</a>. So Apple has no profile of where you have been and what you searched for. For anyone who handles confidential matters professionally, that is how it should be.</p>
<p>Then the interface. In Apple Maps it is calmer and clearer. You see the map and the route, without a pile of unnecessary information around them. For something you use every day, that is no minor detail.</p>
<p>Google Maps is still better at extensive business information and reviews. If you are looking for a restaurant, that counts. If you are looking for a courthouse, it does not.</p>
<p>Beyond that, the difference has become small. Maps, routes and travel times are more than good enough for daily use, and everything works together seamlessly on the Mac and the iPhone. My own apps Afstanden and RitLog run on the same Apple mapping technology. That is no coincidence.</p>
<p>Professional confidentiality does not end with the case file. It extends to everything we do – including where we travel.</p>`
  },

  {
    date: "2026-10-12",
    slug: "goodnotes-handwritten-notes",
    topic: "documenten",
    platform: "beide",
    intro: "Anyone who likes taking notes by hand but wants to let go of paper will find GoodNotes a good fit — especially in combination with an iPad and an Apple Pencil.",
    type: "tip",
    app: "GoodNotes",
    icon: "/blog/icons/goodnotes.png",
    link: "https://www.goodnotes.com",
    title: "GoodNotes: handwrite notes on your case file",
    body: `<p>Anyone who likes taking notes by hand but wants to let go of paper will find GoodNotes a good fit — especially in combination with an iPad and an Apple Pencil. You import a PDF of a legal document or case file and write, highlight and draw over it by hand, just as if you were working on paper.</p>
<p>In court that's ideal: you have your entire case file with you digitally, searchable, and your handwritten notes sit right next to the relevant document. Written text is moreover searchable, and everything syncs to your other devices. For lawyers who like to write but want to get rid of stacks of paper, it's the most natural move to working digitally — without losing the feeling a pen gives you.</p>`
  },

  {
    date: "2026-10-05",
    slug: "text-replacement-macos",
    topic: "typen",
    platform: "Mac",
    builtin: true,
    intro: "Before you install an app: macOS has a handy text replacement feature of its own on board.",
    type: "tip",
    app: "macOS Text Replacement",
    nodisc: true,
    icon: "/blog/icons/tekstvervanging.png",
    link: "https://support.apple.com/guide/mac-help/replace-text-punctuation-documents-mac-mh35735/mac",
    title: "Free and built in: Text Replacement in macOS",
    body: `<p>Before you install an app: macOS has a handy text replacement feature of its own on board. Via System Settings → Keyboard → Text Replacements you set up abbreviations that are automatically written out. Type <em>br</em> and your Mac turns it into 'Kind regards'; <em>tel</em> becomes your phone number.</p>
<p>It works in most Apple programs and syncs via iCloud to your iPhone and iPad, so your abbreviations are the same everywhere. For anyone just getting started this is the easiest way to save time on standard text, without extra software. If you run into its limits — formatting, longer snippets, more logic — then an app like aText is the next step (see that tip). But be amazed at how far you get with this free feature that's already on your Mac.</p>`
  },

  {
    date: "2026-09-28",
    slug: "swish-arrange-windows",
    topic: "bediening",
    platform: "Mac",
    intro: "Swish lets you manage windows with simple swipe gestures on your trackpad.",
    type: "tip",
    app: "Swish",
    icon: "/blog/icons/swish-tegel.png",
    link: "https://highlyopinionated.co/swish/",
    title: "Swish: arrange windows with trackpad gestures",
    body: `<p>Swish lets you manage windows with simple swipe gestures on your trackpad. Swipe two fingers across a window's title bar to the left, and it neatly takes the left half of your screen; up for full screen; down to minimize. You no longer have to hunt for buttons.</p>
<p>For legal work, splitting your screen is worth gold: the case file on the left, your draft document on the right, and you no longer have to switch endlessly. Once it's in your fingers it goes faster than any button or shortcut. Swish is a one-time purchase, and it noticeably changes how smoothly you work with several documents at once — which for lawyers is more the rule than the exception.</p>`
  },

  {
    date: "2026-09-21",
    slug: "onlyoffice",
    topic: "documenten",
    platform: "Mac",
    intro: "OnlyOffice is a free office suite that stands out for one thing that really matters to legal professionals: it handles Word files (.docx) well and keeps the formatting neatly…",
    type: "tip",
    app: "OnlyOffice",
    icon: "/blog/icons/onlyoffice.png",
    link: "https://www.onlyoffice.com",
    title: "OnlyOffice: a free suite that handles Word files",
    body: `<p>OnlyOffice is a free office suite that stands out for one thing that really matters to legal professionals: it handles Word files (.docx) well and keeps the formatting neatly intact. Precisely with legal documents full of headings, numbering and footnotes, that's crucial.</p>
<p>You have text, spreadsheets and presentations in one program, with a familiar layout. For anyone who occasionally opens or drafts a document it's a perfectly full-fledged alternative; if you work in a large firm with a fixed Office environment, falling in line with that makes more sense. But as a sole practitioner or small firm it saves a recurring subscription cost, without giving up compatibility with the rest of the legal world.</p>
<p>There's also a more principled side. We talk more and more about digital sovereignty, but in practice most of us reach automatically for Microsoft. Digital autonomy starts with yourself: by deliberately choosing an alternative, even when it takes some getting used to. OnlyOffice is a low-threshold way to take that step without putting your work at risk.</p>`
  },

  {
    date: "2026-09-14",
    slug: "new-file-menu",
    topic: "bestanden",
    platform: "Mac",
    intro: "On the Mac, something simple is surprisingly cumbersome: quickly creating an empty text file or Word document in the folder you're already in.",
    type: "tip",
    app: "New File Menu",
    icon: "/blog/icons/newfilemenu.png",
    link: "https://apps.apple.com/nl/app/new-file-menu/id1064959555?mt=12",
    title: "New File Menu: create a new file with a right-click",
    body: `<p>On the Mac, something simple is surprisingly cumbersome: quickly creating an empty text file or Word document in the folder you're already in. You first have to open the program, then save, then find the right folder. New File Menu adds an option to the right-click menu in Finder to create a new file directly — an empty text file, Word, Excel, a new folder from your selection, and more.</p>
<p>Small, but you immediately notice how often you needed it. Especially when you want to quickly create a note or working file per case in exactly the right place, it saves a handful of clicks every time. A typical example of a tool that removes one annoyance and then just quietly does its work.</p>`
  },

  {
    date: "2026-09-07",
    slug: "iina-media-player",
    topic: "documenten",
    platform: "Mac",
    intro: "More and more cases involve visual material: camera footage, an audio recording, a clip from a phone.",
    type: "tip",
    app: "IINA",
    icon: "/blog/icons/iina.png",
    link: "https://iina.io",
    title: "IINA: the media player for all your case videos",
    body: `<p>More and more cases involve visual material: camera footage, an audio recording, a clip from a phone. The Mac's standard QuickTime player can't play many formats, leaving you stuck on exactly the file you need. IINA plays virtually everything, is free and open source and feels like a genuine Mac app.</p>
<p>For legal work the details are especially handy: you can step through a clip frame by frame, slow down the speed, jump precisely to a moment and take a screenshot of a specific instant. That way you can refer to the right timestamp in a legal document without hassle. If you regularly work with video material from case files, IINA is indispensable.</p>`
  },

  {
    date: "2026-08-31",
    slug: "folder-quick-look",
    topic: "bestanden",
    platform: "Mac",
    intro: "The Mac's space-bar preview (Quick Look) is wonderful: select a file in Finder, press the space bar and you instantly see a large preview — without opening the program.",
    type: "tip",
    app: "Folder Quick Look",
    icon: "/blog/icons/folderquicklook.png",
    link: "https://apps.apple.com/nl/app/folder-quick-look/id6753110395?mt=12",
    title: "Folder Quick Look: see a folder's contents with the space bar",
    body: `<p>The Mac's space-bar preview (Quick Look) is wonderful: select a file in Finder, press the space bar and you instantly see a large preview — without opening the program. One thing Quick Look couldn't do on its own: show a folder's contents. Folder Quick Look solves that.</p>
<p>With this free app you can also press the space bar on a folder (or a zip file) and immediately see what's inside: a neat list of the files, which you can sort and browse through. For anyone working with case folders full of loose PDFs, that saves a lot of clicking to open — you check at a glance whether you've got the right folder. Small, free and exactly the kind of tool that removes an old Mac annoyance.</p>`
  },

  {
    date: "2026-08-24",
    slug: "folder-peek",
    topic: "bestanden",
    platform: "Mac",
    intro: "Some folders you open all day long: 'Active cases', your folder with templates and standard letters, or the download folder where incoming documents land.",
    type: "tip",
    app: "Folder Peek",
    icon: "/blog/icons/folderpeek.png",
    link: "https://sindresorhus.com/folder-peek",
    title: "Folder Peek: your most important folders in the menu bar",
    body: `<p>Some folders you open all day long: 'Active cases', your folder with templates and standard letters, or the download folder where incoming documents land. Folder Peek puts such folders in your menu bar, so you view the contents with one click and open a file without first hunting for a Finder window.</p>
<p>You decide yourself which folders you add. For anyone working with a fixed folder structure per case, it's a pleasant shortcut that makes your work just that bit smoother.</p>`
  },

  {
    date: "2026-08-17",
    slug: "dockdoor-windows",
    topic: "bediening",
    platform: "Mac",
    intro: "On Windows you see thumbnails of open windows when you hover the mouse over a program in the taskbar.",
    type: "tip",
    app: "DockDoor",
    icon: "/blog/icons/dockdoor.png",
    link: "https://dockdoor.net",
    title: "DockDoor: preview windows from the Dock, just like on Windows",
    body: `<p>On Windows you see thumbnails of open windows when you hover the mouse over a program in the taskbar. On the Mac that's missing. DockDoor adds it: move your cursor over an icon in the Dock, and you see previews of all that app's open windows, after which you jump straight to the right one.</p>
<p>Anyone working in several documents of the same program at once — three Word files, four PDFs — finds the right window back much faster this way, without first having to click everything open. DockDoor is free and open source. Together with AltTab (see that tip), it finally makes switching between windows on the Mac just as smooth as many people are used to from Windows.</p>`
  },

  {
    date: "2026-08-10",
    slug: "daisydisk-disk-space",
    topic: "bestanden",
    platform: "Mac",
    intro: "At some point your disk is full, and macOS doesn't clearly tell you what's causing it.",
    type: "tip",
    app: "DaisyDisk",
    icon: "/blog/icons/daisydisk.png",
    link: "https://daisydiskapp.com",
    title: "DaisyDisk: see at a glance what's filling up your disk",
    body: `<p>At some point your disk is full, and macOS doesn't clearly tell you what's causing it. DaisyDisk scans your disk and shows the result as a colorful ring chart: you immediately see which folders and files take up the most space and can clean up straight from the overview.</p>
<p>For legal professionals those big space-hogs often build up from case files full of scanned PDFs, photos and — above all — video files from criminal case files, which quickly take up many gigabytes. Instead of searching blindly you see exactly where the space is. Do be careful with what you throw away: only delete copies, never the original case file. DaisyDisk is paid, but it saves you the frustration of a sluggish, full Mac.</p>`
  },

  {
    date: "2026-08-03",
    slug: "cotypist-text-suggestions",
    topic: "typen",
    platform: "Mac",
    intro: "Anyone used to word prediction on their phone sometimes misses it on the Mac.",
    type: "tip",
    app: "Cotypist",
    icon: "/blog/icons/cotypist.png",
    link: "https://cotypist.app",
    title: "Cotypist: text suggestions as you type — on your Mac",
    body: `<p>Anyone used to word prediction on their phone sometimes misses it on the Mac. Cotypist brings that to your desktop: as you type, a gray suggestion appears for the rest of your sentence, which you accept with the Tab key. It works in most programs where you enter text.</p>
<p>For long letters and legal documents that can really speed up the pace, especially with recurring phrasings. Important for lawyers: Cotypist runs locally on your Mac and uses no cloud, so your text stays on your own device. It takes some getting used to — the suggestions aren't always spot on — but you quickly learn when to accept them and when to just keep typing. A recommendation for anyone who writes a lot and wants to grab that last bit of speed.</p>`
  },

  {
    date: "2026-07-27",
    slug: "macwhisper-transcribe-audio",
    topic: "documenten",
    platform: "Mac",
    intro: "MacWhisper converts audio into text with OpenAI's Whisper model — but entirely on your own Mac.",
    type: "tip",
    app: "MacWhisper",
    icon: "/blog/icons/macwhisper.png",
    link: "https://goodsnooze.gumroad.com/l/macwhisper",
    title: "MacWhisper: transcribe audio locally, without the cloud",
    body: `<p>MacWhisper converts audio into text with OpenAI's Whisper model — but entirely on your own Mac. You drag an audio file in and get a transcription back: handy for a spoken memo, a recording of a (your own) meeting or an audio clip from a case file.</p>
<p>The big advantage for lawyers is that the processing happens locally: the audio doesn't have to leave your device, which makes a real difference with an eye to professional confidentiality compared to online transcription services. What's more, impressively the app can recognize different voices and match the right text to the right speaker in the transcription — so you see at a glance who said what. For quickly making long audio searchable, it's a surprisingly powerful tool.</p>`
  },

  {
    date: "2026-07-13",
    slug: "pdf-expert",
    topic: "documenten",
    platform: "Mac",
    intro: "Half of legal work takes place in PDF files, and the standard Preview in macOS often falls short there.",
    type: "tip",
    app: "PDF Expert",
    icon: "/blog/icons/pdfexpert.png",
    link: "https://pdfexpert.com",
    title: "PDF Expert: edit PDFs the way it should be",
    body: `<p>Half of legal work takes place in PDF files, and the standard Preview in macOS often falls short there. PDF Expert is faster and more complete: you merge pages or split them, fill in forms, add a signature, highlight passages and put notes in the margin. Editing text in an existing PDF or blacking it out (redacting) also goes smoothly.</p>
<p>That redacting in particular is important for lawyers: data you really want to remove has to be gone, not merely visually covered up. So always check whether the underlying text has actually disappeared. PDF Expert is paid, but if you work with case files daily it quickly pays for itself in time and annoyance. A good PDF app is perhaps the single most important piece of tooling on your Mac.</p>`
  },

  {
    date: "2026-07-06",
    slug: "owlocr-text-from-scans",
    topic: "documenten",
    platform: "Mac",
    intro: "Many documents come in as a scan or photo: a scanned police report, a screenshot, a photographed letter.",
    type: "tip",
    app: "OwlOCR",
    icon: "/blog/icons/owlocr.png",
    link: "https://owlocr.com",
    title: "OwlOCR: extract text from scans and photos",
    body: `<p>Many documents come in as a scan or photo: a scanned police report, a screenshot, a photographed letter. You can't select or search the text in them. OwlOCR recognizes that text (OCR) and turns it into selectable, copyable text — often with a single shortcut over part of your screen.</p>
<p>Handy for quickly taking a passage from a scan into a legal document, or for making a non-searchable case file searchable after all. And nice for lawyers: OwlOCR recognizes the text locally on your Mac — via Apple's built-in text recognition — so your documents don't leave the device. With an eye to professional confidentiality, that's an important difference from online OCR services that send your documents to a server. macOS can incidentally also lift text out of images itself (the 'Live Text' feature), but a dedicated OCR app is faster and more accurate with larger documents.</p>`
  },

  {
    date: "2026-06-29",
    slug: "atext-standard-text",
    topic: "typen",
    platform: "Mac",
    intro: "As a lawyer you type the same sentences over and over: your address details, a fixed closing formula, the salutation to a court, your account number with a reference to the…",
    type: "tip",
    app: "aText",
    icon: "/blog/icons/atext.png",
    link: "https://www.trankynam.com/atext/",
    title: "aText: type standard text with a few letters",
    body: `<p>As a lawyer you type the same sentences over and over: your address details, a fixed closing formula, the salutation to a court, your account number with a reference to the case number. aText lets you set up short abbreviations for those. Type <em>;close</em>, for example, and your full signature appears instantly.</p>
<p>It works in virtually every program — your word processor, your mail, your billing system — and you can organize snippets by category. For anyone producing a lot of correspondence, that saves dozens of actions daily and prevents sloppy mistakes in standard text. macOS has a built-in variant for this too (see the tip about Text Replacement), but aText is more extensive: it supports formatting, images and capitalization logic. Note: don't store passwords or sensitive client data in snippets like these.</p>
<p>Prefer something else? Well-known alternatives are <a href="https://textexpander.com/">TextExpander</a> (powerful, subscription-based), <a href="https://ergonis.com/en/typinator/">Typinator</a> (one-time purchase) and the free, open-source <a href="https://espanso.org/">espanso</a>. At their core they do the same thing — pick what suits your way of working and your budget.</p>`
  },

  {
    date: "2026-06-22",
    slug: "ice-menu-bar",
    topic: "bediening",
    platform: "Mac",
    intro: "The more apps you use, the more crowded the menu bar at the top of your screen gets — with the result that you can no longer find the icons you really need.",
    type: "tip",
    app: "Ice",
    icon: "/blog/icons/ice.png",
    link: "https://icemenubar.app",
    title: "Ice (and Vanilla): calm in your menu bar",
    body: `<p>The more apps you use, the more crowded the menu bar at the top of your screen gets — with the result that you can no longer find the icons you really need. Ice brings calm to that. You hide icons you rarely use behind a divider and bring them back with one click. What always has to stay visible — your calendar or Verhinderdata, for example — you keep up front.</p>
<p>Ice is free and open source and set up in a few minutes. The better-known predecessor Vanilla does essentially the same thing, but Ice is actively maintained and now offers more possibilities. A small intervention, but you work more pleasantly because of it every day — especially on a laptop, where menu-bar space is limited.</p>`
  },

  {
    date: "2026-06-19",
    slug: "welcome",
    topic: "achtergrond",
    intro: "On this page I share news about my own apps as well as tips about other apps that can be useful in legal practice.",
    type: "blog",
    title: "Welcome",
    body: `<p>On this page I share news about my own apps as well as tips about other apps that can be useful in legal practice.</p>
<p>Do you have a tip for an app I should look at? Let me know via <a href="mailto:support@appsvooradvocaten.nl">support@appsvooradvocaten.nl</a>.</p>`
  }

];
