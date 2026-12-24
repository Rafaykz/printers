const printEminiTopics = {
  "guides--printer-offline-on-wifi": [
    "Why Is My Printer Connected to Wi-Fi but Not Printing?",
    [
      [
        "Quick Answer",
        [
          "Ensure your devices share an accessible local network; a guest network may isolate printers.",
          "Print a Network Configuration Page on the printer to read its current IP address.",
          "Restart the affected devices only as needed, then try adding a supported printer by its current IP address if discovery fails."
        ]
      ],
      [
        "Why This Happens",
        [
          "Even when a printer shows connected to Wi-Fi, printing fails if your computer is on a guest network or VPN, if AP Isolation is enabled on the router, or if your computer is pointing to an old IP address."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Some network configurations limit local discovery. Confirm that the printer and computer can communicate on the main network, and ask the administrator about approved access if a managed VPN is involved.",
          "Print a Network Status / Configuration Page from the printer menu. Confirm the network name matches yours and write down the IPv4 address (like 192.168.1.45).",
          "If all devices are affected, restart the printer using its normal controls. Restart a router only if you manage it and can safely interrupt other users. Allow both devices to reconnect.",
          "If the printer is reachable but automatic discovery fails, add a supported printer using its verified IP address and the correct driver or protocol."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print one page from your computer and one from your phone to confirm both reach the printer over Wi-Fi."
        ]
      ]
    ]
  ],
  "guides--epson-ecotank-printing-blank-or-streaky-pages": [
    "Why Is My Epson EcoTank Printing Blank, Faded or Streaky Pages?",
    [
      [
        "Quick Answer",
        [
          "Look at the physical ink windows on the front of the printer to confirm all 4 tanks have ink.",
          "Run a Nozzle Check from the printer Maintenance menu first.",
          "Use normal Head Cleaning or Power Cleaning only in the sequence prescribed for the exact model."
        ]
      ],
      [
        "Why This Happens",
        [
          "Blank or streaky pages on an Epson EcoTank happen when ink dries in the printhead nozzles after sitting unused, when air enters the ink tubes, or when an ink tank runs empty."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Look through the clear windows on the front of your EcoTank. Check each level against the minimum mark and refill as instructed for your specific model with the matching Epson ink bottle; never exceed the top fill line.",
          "On the printer screen or Epson printer utility, select Maintenance > Nozzle Check. Look at the printed grid for Black, Cyan, Magenta, and Yellow—missing dashes show which nozzles are clogged.",
          "If the grid has gaps, run Head Cleaning once, wait for it to finish, and print another Nozzle Check. If gaps remain, follow the exact model's cleaning limit and waiting period.",
          "If the pattern stays blank after the normal maintenance procedure, consult the model manual for any Power Cleaning requirements: tank levels, maintenance-box capacity and the prescribed waiting time."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm every line in the Nozzle Check pattern is solid, then print a colorful document to verify crisp output."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-multiple-pages-one-pdf": [
    "How Do I Scan Multiple Pages Into One PDF on My Canon PIXMA?",
    [
      [
        "Quick Answer",
        [
          "In Canon IJ Scan Utility, click Document or Custom and set Data Format to PDF (Multiple Pages).",
          "For flatbed glass scans, place page 2 on the glass and click Scan when prompted before clicking Exit.",
          "On iPhone or Android, use the Canon PRINT app and tap Add before saving as PDF."
        ]
      ],
      [
        "Why This Happens",
        [
          "By default, some scan shortcuts save each page as a separate image or separate PDF unless you choose a multi-page PDF format and click Scan next page before finishing."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open the Canon scanning utility available for your model and OS, and open Settings. Select Document Scan, then change Data Format to PDF (Multiple Pages). Click OK.",
          "Put page 1 face-down on the glass and click Document. If the selected scan mode supports continuing from the glass, a prompt offers to scan the next page. Swap page 1 for page 2 on the glass and click Scan.",
          "Repeat for all pages. When the last page finishes, click Exit (not Scan) so Canon IJ Scan Utility saves all pages into one PDF file.",
          "If your Canon has an ADF, load compatible pages in the orientation specified by its manual, choose the feeder as the source and select the multi-page format before scanning."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open the saved PDF and scroll through to confirm all pages are inside one file in the right order."
        ]
      ]
    ]
  ],
  "guides--brother-printer-offline": [
    "Why Is My Brother Printer Offline on Windows or Mac?",
    [
      [
        "Quick answer",
        [
          "Wake the Brother and print its Network Configuration report.",
          "Compare the IP address on the report with the port Windows is using.",
          "Use a compatible port if the existing one is out of date. For recurring address changes, ask your router administrator about an address reservation."
        ]
      ],
      [
        "Why Brother printers go offline",
        [
          "On Brother laser printers such as the HL-L2350DW, HL-L2395DW, MFC-L2710DW and DCP-L2550DW, an offline message can arise from a connection failure, a changed network address or an old printer entry. Sleep itself is normal; check whether the printer wakes and whether it displays an error."
        ]
      ],
      [
        "Step 1: Print the Network Configuration report",
        [
          "Press a button to wake the printer, then print the Network Configuration report from the control panel. On many models it is under Menu > Print Reports; check your model's online manual for the exact path. Note the IP address and the SSID (network name).",
          "If the SSID is not your home network or the IP address is 0.0.0.0 or starts with 169.254, the printer is not connected. Reconnect it using the wireless setup on the control panel or Brother's setup software."
        ]
      ],
      [
        "Step 2: Fix the port on Windows 11 and Windows 10",
        [
          "Open Settings > Bluetooth & devices > Printers & scanners, select the Brother and open Printer properties.",
          "On the Ports tab, see which port is ticked. A Windows port may no longer identify the correct device after a networking change. A WSD port is not automatically faulty.",
          "If the current network port is incorrect and your model supports a direct TCP/IP connection, choose Add Port > Standard TCP/IP Port, enter the verified IP address and finish the wizard. Note the old port first so you can restore it if needed.",
          "Open the print queue and check for stuck jobs. On Windows 10, uncheck Use Printer Offline if it is selected; Windows 11 has a different queue interface. Print a test page."
        ]
      ]
    ]
  ],
  "guides--brother-wifi-setup": [
    "How Do I Connect My Brother Printer to Wi-Fi?",
    [
      [
        "Quick answer",
        [
          "Use the WLAN Setup Wizard on the printer's control panel.",
          "Use WPS if supported and permitted, or choose the wireless installer for your model.",
          "Print the Network Configuration report to confirm the connection."
        ]
      ],
      [
        "Before you start",
        [
          "Have your Wi-Fi name and password ready. Many Brother laser printers, including the HL-L2350DW, connect only to 2.4 GHz networks.",
          "Unplug any USB or Ethernet cable during wireless setup.",
          "Keep the printer near the router."
        ]
      ],
      [
        "Method 1: Setup Wizard on the control panel",
        [
          "On the HL-L2350DW, use the arrows and OK to select Network > WLAN > Setup Wizard.",
          "Enable WLAN if asked, then choose your network name.",
          "Enter the password using the arrow keys and confirm. The display shows Connected when it works."
        ]
      ],
      [
        "Method 2: WPS",
        [
          "If your router has a WPS button, choose WPS (sometimes WPS/Push Button) in the WLAN menu, then press the router's WPS button within about two minutes."
        ]
      ]
    ]
  ],
  "guides--brother-scanner-not-working": [
    "Why Won’t My Brother Scanner Work on Windows or Mac?",
    [
      [
        "Quick answer",
        [
          "Try a copy from the printer itself to check the scanning hardware and paper path.",
          "Open the scanning application and select your actual Brother model and connection.",
          "If computer scans work but Scan to PC fails, check the model’s supported push-scan setup."
        ]
      ],
      [
        "Is the scanner itself working?",
        [
          "When a Brother multifunction printer can print but cannot scan, the problem is not automatically a bad printer driver. Printing and scanning are separate functions, and a message about a scanner not being detected usually requires a different test from an offline printing error. Begin by making a copy without the computer.",
          "Place one clean sheet of ordinary paper on the flatbed glass following the position marks in your model's manual. Use the Copy function on the panel. If your machine has an automatic document feeder, try a second one-page copy through the feeder. Check the output. If the flatbed copy works but the feeder copy fails, concentrate on feeder loading, paper guides, and any displayed document-jam message. If both copies work, the scanner can capture an image and you can investigate the connection and software."
        ]
      ],
      [
        "Try scanning from the computer first",
        [
          "Open the supported Brother scanner software for your model. On compatible models, Brother iPrint&Scan lets you choose a machine and start a scan from the computer. Select your actual printer rather than an old entry left over after changing routers or moving between USB and Wi-Fi.",
          "Choose a simple scan from the flatbed, a modest resolution, and a format such as PDF when available. Save the file to a local folder where you have permission to write, such as Documents. Open the result before trying more complicated multi-page scanning. If the scanner is listed but a file does not appear, the issue may be the save location, file format, or permissions rather than the scanner connection."
        ]
      ],
      [
        "Fix a scanner that is not detected on Windows",
        [
          "Check the installed software against the exact Brother model and your Windows version. The manufacturer may offer a full printer and scanner package, a separate scanner driver, or a model-specific scanning utility. A printer installed by Windows automatic discovery may have basic printing functionality without all the scanning features that the Brother application expects.",
          "Confirm that the printer is powered on and that it is not displaying a hardware warning.",
          "For a USB setup, verify the connection directly to the computer as your manual recommends. For a wireless setup, check that the device and computer share the correct local network.",
          "Download the appropriate scanning software or driver from the official Brother support page. Follow the model-specific installation directions and restart the computer if instructed."
        ]
      ]
    ]
  ],
  "guides--brother-unable-to-print-46-48-4f": [
    "What Do Brother Printer Errors 46, 48 and 4F Mean?",
    [
      [
        "Quick Answer",
        [
          "Write down the exact message and model. Check the Brother support entry before opening any cover or interrupting power.",
          "For 48 and 4F, follow the exact Brother model's instructions; avoid touching the thin encoder strip.",
          "On applicable Brother inkjets, error 46 indicates a waste ink absorber condition requiring service."
        ]
      ],
      [
        "Why This Happens",
        [
          "On some Brother inkjets, error 46 points to ink absorber capacity. Codes 48 and 4F require model-specific checks. The number alone cannot identify a failed cable, sensor or printhead."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "If Brother directs you to look for obstructions, follow its shutdown instructions and inspect only the areas shown in the manual.",
          "If the display identifies a specific cartridge, follow its installation instructions. Leave cartridges in place when there is no corresponding warning.",
          "If Brother recommends restarting, follow the power sequence and waiting period for your model. Stop if the message returns.",
          "On models that use this definition, error 46 warns that the ink absorber is reaching its service limit. Keep the printer level so ink does not spill, and contact Brother support or a repair technician for pad replacement."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm the Ready screen returns with no Unable to Print code and print one test page."
        ]
      ]
    ]
  ],
  "guides--brother-printing-faded": [
    "Why Does My Brother Laser Printer Print Faded Text?",
    [
      [
        "Quick answer",
        [
          "Turn off Toner Save mode in the driver or on the control panel.",
          "Clean the corona wire on the drum unit with its green tab.",
          "Gently rock the toner cartridge, then print a test page."
        ]
      ],
      [
        "Turn off Toner Save",
        [
          "Toner Save prints lighter on purpose. Turn it off in the driver's Printing Preferences (Advanced tab) and in the printer's general settings menu if your model has one."
        ]
      ],
      [
        "Adjust print density",
        [
          "In the driver, increase Print Density a step, or adjust density in the printer's menu. Print the same page to compare."
        ]
      ],
      [
        "Check the toner",
        [
          "Check the toner status in the printer's status monitor or on the display. Following your model’s manual and cooling instructions, remove the drum and toner assembly, separate the cartridge and gently rock it as directed to distribute toner. Reinstall it and print again."
        ]
      ]
    ]
  ],
  "guides--brother-scan-to-network-folder-not-working": [
    "Why Won’t My Brother Printer Scan to a Network Folder?",
    [
      [
        "What to check first",
        [
          "Test scanning locally",
          "Confirm the correct shared destination",
          "Check access with a test file"
        ]
      ],
      [
        "Test scanning locally",
        [
          "Use the model's supported Brother scanning application and save a harmless one-page test on your computer. If this fails, fix scanner communication first. If a local scan works, the remaining problem may be the network destination. Check the Brother manual to confirm whether Scan to Network or SMB folder delivery is supported."
        ]
      ],
      [
        "Confirm the correct shared destination",
        [
          "On the computer hosting the folder, make sure the folder exists and that you know its authorized share name. A local path on a computer is not necessarily the network path accepted by the printer. Use the official model instructions to enter the correct destination format and confirm the host is awake and reachable."
        ]
      ],
      [
        "Check access with a test file",
        [
          "From an authorized device, confirm a suitable account can create a small file in the shared folder. Use a dedicated limited-permission account when your administrator recommends one. A read-only account can see a folder but cannot save scans. Enter credentials privately in the supported setup interface; never provide them to an independent helper."
        ]
      ]
    ]
  ],
  "guides--brother-paper-jam": [
    "How Do I Clear a Paper Jam in My Brother Laser Printer?",
    [
      [
        "Quick answer",
        [
          "Read the exact jam message: it tells you where to look.",
          "Follow the exact model’s cooling procedure before opening covers. The fuser gets very hot.",
          "Clear paper with both hands, then reload fresh paper correctly."
        ]
      ],
      [
        "Jam Tray",
        [
          "Pull the paper tray out completely. Slowly pull out the jammed paper, check the paper is below the maximum mark and the guides fit the paper, then push the tray back in."
        ]
      ],
      [
        "Jam Inside",
        [
          "Follow the cooling and jam-removal procedure in the exact model manual before opening the indicated cover. Keep clear of the hot fuser area.",
          "Remove the drum unit and toner cartridge assembly.",
          "Pull out any jammed paper slowly.",
          "Reinstall the drum and toner assembly and close the front cover."
        ]
      ],
      [
        "Jam Rear",
        [
          "After the specified cooling period, follow the Jam Rear diagram for your model. Use only the release tabs shown there. Slowly remove the sheet as directed, restore the tabs and close the cover. Keep clear of the fuser."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2350dw-unexpected-draft-watermark": [
    "How Do I Remove the DRAFT Watermark on My Brother HL-L2350DW?",
    [
      [
        "Quick answer",
        [
          "Print a new one-page document containing only a short sentence. Check whether the same word appears across that page.",
          "In the Brother Windows driver, open the Advanced tab and inspect Use Watermark. Clear it for a clean test print.",
          "Compare the original file on screen, a saved PDF preview and the physical page. The first place the word appears tells you which settings to examine."
        ]
      ],
      [
        "Compare a fresh file with the document that shows the mark",
        [
          "Create a blank document and type one line with today's date. Avoid your usual letterhead or office template for this test. Select the same Brother printer and print one copy. Examine the physical sheet. If the watermark appears in the same position on this unrelated page, check the print settings shared by both jobs. If the fresh sheet is clean, return to the original document.",
          "Open the original file in its normal application and inspect print preview. When the word is already visible there, look at the page background, header or template used to create it. Ask the document owner for an approved clean version when a label identifies a controlled draft. For your own file, save an editable copy before changing its layout so the original stays available for comparison."
        ]
      ],
      [
        "Remove a watermark added by the Brother Windows driver",
        [
          "With your test document open, select Print, choose the HL-L2350DW and open Printer Properties or Preferences. In the Brother driver, go to Advanced and look for Use Watermark. This model’s driver can use a preset or a custom image. Clear the option for the current job, confirm the settings and print the same test document on one fresh sheet.",
          "If the word disappears, reopen the print dialog from the application and see whether the option stayed cleared. A stored print profile can restore it when selected again. Compare the profile name used for the marked job with the one used for the clean job. Keep a clean profile for ordinary documents and retain a labeled profile if you regularly produce review copies.",
          "If the control is missing, look at the exact queue name and the driver window you opened. A general Windows print dialog or a different queue may show only basic options. If the setting is locked on a managed computer, ask the person who administers that queue to check its policy. Include the application name and one nonconfidential test page rather than changing settings for other users."
        ]
      ],
      [
        "On a Mac, separate the saved document from the print preset",
        [
          "Open a document you created yourself in Preview and choose Print. Check which printer and preset are selected. Look for a watermark option if your version of the print dialog offers one. Return to the default preset for one test, inspect the preview and send one copy. The Advanced tab instructions for the Brother Windows driver do not describe every Mac print dialog.",
          "If a PDF already shows DRAFT when opened outside the print dialog, changing a printer preset cannot remove the word from the underlying file. For a document you control, correct the source and export it again. Give the new PDF a distinct name. Open it before sending it to the printer, especially if your Downloads folder contains several versions with similar names."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2350dw-wps-ts07-ts08": [
    "How Do I Fix Wi-Fi Error TS-07 or TS-08 on My Brother HL-L2350DW?",
    [
      [
        "Quick answer",
        [
          "Read the code on the latest WLAN report. TS-07 means the printer could not detect a router offering WPS. TS-08 means it detected more than one.",
          "Use one router’s WPS pairing control for one setup attempt. Check its instructions first, particularly if the button also serves another purpose.",
          "If WPS is unavailable, use the printer’s wireless setup wizard with your network name and password. Keep the report until you verify a print from the computer."
        ]
      ],
      [
        "TS-07 means the pairing opportunity was missing",
        [
          "Confirm you are standing at the device that provides your wireless network. In a home with a separate modem and router, the box connected to the cable line may not be the one broadcasting Wi-Fi. Use the router maker’s instructions to identify its WPS control. A Wi-Fi light by itself shows wireless activity and does not establish that the router is accepting a new device through WPS.",
          "Start the wireless WPS setup on the Brother panel. When it prompts you to operate the router, use the documented pairing action there and finish the confirmation on the printer. Keep both devices within convenient reach for this test. Avoid pressing and holding an unfamiliar button. Some routers combine functions, and a reset would disrupt devices already using the network. Watch for the connection result before starting another attempt."
        ]
      ],
      [
        "TS-08 means more than one pairing device answered",
        [
          "A second pairing session changes the diagnosis. For example, someone may be adding an extender at the same time you are setting up the printer. Ask anyone using the network to finish that setup first. Let the pairing windows close. Start a fresh attempt at the intended access point and operate only its pairing control. Leave other access points and mesh nodes alone during the test.",
          "If TS-08 returns in a shared building, you may have little control over nearby equipment. Use the network-name method below. Picking your own network explicitly removes the ambiguity of two routers offering push-button setup at once. There is no need to switch off a neighbor’s network, change your household password or disconnect equipment that is already working."
        ]
      ],
      [
        "Connect by network name when WPS is unavailable",
        [
          "Have the exact network name and current Wi-Fi password ready. On the printer, use the arrows and OK button to open Network, then WLAN, then Setup Wizard. Enable wireless if the printer asks. Select your intended network from the displayed names. Take care with similar entries for a guest network or extender. Enter the wireless network password, observing uppercase letters, lowercase letters and punctuation.",
          "Wait for a connection result. If the wizard reports a different code, use that new code for the next diagnosis. Repeating the WPS sequence cannot correct a misspelled password entered in the wizard. Print a fresh WLAN report from the printer’s Print Reports menu if you need to compare attempts. Keep the successful report separate from yesterday’s failed sheet so you know which result describes the current setup."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2350dw-booklet-pages-wrong-order": [
    "Why Are Booklet Pages Out of Order on My Brother HL-L2350DW?",
    [
      [
        "Quick answer",
        [
          "Start with a PDF whose pages are in reading order. Use one booklet layout setting, either in the application or in the Brother driver.",
          "On Windows, open the Brother printing preferences, choose Booklet on the Basic tab and check the binding direction in 2-sided Settings.",
          "Fold an eight-page test before judging the order. The first flat sheet should show the back cover beside the front cover."
        ]
      ],
      [
        "Make an eight-page test you can fold",
        [
          "Create eight ordinary portrait pages with a large number near the top of each. Save or export them as a PDF in numerical order. Open the PDF and scroll from one through eight. Each page should have one number. If the first PDF page already shows eight next to one, the file already contains a booklet layout. Applying another booklet setting would shrink and rearrange it a second time.",
          "Load regular, flat Letter paper for this US or Canadian printer and close the rear cover. Use one copy. Eight document pages should fit on two physical sheets when printed on both sides with two page images per face. A single four-page test can check rotation, but the extra sheet in an eight-page test also exposes nesting or sheet-order problems."
        ]
      ],
      [
        "Set up automatic booklet printing on Windows 11 or 10",
        [
          "Open the document’s print dialog and select the HL-L2350DW. Open Printer Properties or Preferences for that printer. On the Basic tab, find 2-sided / Booklet and choose Booklet. Set the page orientation to match the document. If the application has its own pages-per-sheet control, leave it at one while the Brother driver handles the booklet arrangement.",
          "Open 2-sided Settings. For an ordinary portrait booklet that opens like an English-language book, choose left binding. Brother also offers right binding for portrait pages and top or bottom binding for landscape pages. Pick All Pages at Once for the eight-page test. Confirm the settings, return to the application and print. Leave any separate Booklet option in the application turned off for this run.",
          "If the Basic tab is missing, check which queue the application selected. A generic queue may expose ordinary double-sided printing without Brother’s booklet controls. Check Brother’s model-specific downloads for your Windows version if you need those settings. Alternatively, open the PDF in an application that can arrange a booklet itself, and give that application sole control over page placement."
        ]
      ],
      [
        "Print the same test from macOS",
        [
          "On a Mac, the print dialog depends on the application and installed queue. Open the original PDF in an application that provides booklet printing, such as Adobe Acrobat Reader. Select the HL-L2350DW, choose Booklet for page sizing and select both sides if automatic duplex is available. Use left binding for this test. Check the preview for the first and last page together before printing.",
          "If the only visible choice is Pages per Sheet, check the application's own print window for Booklet. Choosing two pages per sheet alone usually places consecutive pages next to each other. That works for a handout but gives the wrong pairs after folding. If your app lacks a booklet option, use the Windows procedure or a PDF application with booklet support."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2395dw-envelope-creases": [
    "Why Does My Brother HL-L2395DW Wrinkle Envelopes?",
    [
      [
        "Quick answer",
        [
          "If ordinary pages are fine but envelopes crease, use compatible envelopes, manual feed, the rear face-up output path and both green envelope levers as documented by Brother. Reset the levers afterward."
        ]
      ],
      [
        "Make sure the envelope is suitable",
        [
          "Use ordinary, printer-compatible envelopes in a size supported by the HL-L2395DW. Do not use envelopes with metal fasteners, strings, damaged edges or unsuitable coatings. Avoid forcing thick, rigid or already creased envelopes into the printer. If the envelope came from a pack that has been bent or damp, test one clean, flat envelope from another pack.",
          "Gently flatten the corners and edges before feeding. Do not press so hard that you create a crease yourself."
        ]
      ],
      [
        "Prepare the printer's envelope path",
        [
          "Brother's HL-L2395DW documentation identifies two adjustable green levers near the rear output area. These are specifically relevant to envelope creasing.",
          "Allow the printer to finish any previous job and cool as directed by Brother's safety guidance. Laser printers contain hot components. Do not touch the fuser or internal hot surfaces.",
          "Open the rear cover, which acts as the face-up output path.",
          "Identify the two green envelope-position levers using Brother's illustrated manual. Move both into the envelope position exactly as shown. Do not force a lever that does not move normally."
        ]
      ],
      [
        "Match the software settings to the envelope",
        [
          "Create a basic envelope address layout in your preferred document application. Choose the Brother HL-L2395DW printer and open its printing preferences.",
          "Choose the actual envelope size.",
          "Choose Envelopes or the appropriate envelope-specific media type shown by the driver.",
          "Ensure the address orientation is correct in the print preview."
        ]
      ]
    ]
  ],
  "guides--brother-printer-connected-not-printing": [
    "Why Is My Brother Printer Connected but Not Printing?",
    [
      [
        "What to check first",
        [
          "Run a printer-side test",
          "Check the intended queue",
          "Diagnose waiting, paused or disappearing jobs"
        ]
      ],
      [
        "Run a printer-side test",
        [
          "Print a settings or configuration report using the controls your model provides. If it is a multifunction printer, make a direct copy of a page with text. If this fails, address the actual panel message, such as No Paper, Cover Open or a consumable warning. A successful report means the basic print mechanism works."
        ]
      ],
      [
        "Check the intended queue",
        [
          "Open the print dialog for a short document. Select the currently installed Brother model, not a previous printer with a similar name. Windows users can check Settings > Bluetooth & devices > Printers & scanners. Mac users can inspect System Settings > Printers & Scanners. Open the queue and watch the one-page test arrive."
        ]
      ],
      [
        "Diagnose waiting, paused or disappearing jobs",
        [
          "If the queue is paused, resume it. Cancel unsuccessful jobs that no longer need to print. If a job stays in place, look for a status message about the printer or port. If the job leaves the queue but no page appears, confirm the connection points to the correct physical printer. Another Brother printer may have a similar queue name."
        ]
      ]
    ]
  ],
  "guides--brother-printer-no-toner-message": [
    "Why Does My Brother Printer Say “No Toner” With a New Cartridge?",
    [
      [
        "What to check first",
        [
          "Confirm the exact model and message",
          "Follow the approved replacement procedure",
          "Inspect and reseat the toner unit"
        ]
      ],
      [
        "Confirm the exact model and message",
        [
          "Write down the printer model and read the complete display. If the message names a particular color on a color printer, note it. Check the official manual for No Toner on that model, and confirm the toner cartridge and drum arrangement. Some models use separate toner and drum units; others differ."
        ]
      ],
      [
        "Follow the approved replacement procedure",
        [
          "Turn off or open the device only as instructed for your model and let any hot area cool. Pull the toner/drum assembly out using the grip shown in the manual. Keep it on a clean disposable surface and avoid touching the drum or dispersing loose toner."
        ]
      ],
      [
        "Inspect and reseat the toner unit",
        [
          "Check the listed cartridge number and remove only the packaging items the genuine installation guide specifies. On separate-drum models, release and seat the toner cartridge in the drum until it locks properly. The unit should fit without pressure. If the cartridge does not sit level or the latch does not engage, stop and recheck the part."
        ]
      ]
    ]
  ],
  "guides--brother-printer-printing-blank-pages": [
    "Why Is My Brother Printer Printing Blank Pages?",
    [
      [
        "What to check first",
        [
          "Compare internal output with your file",
          "Laser: inspect the supported toner unit",
          "Inkjet: inspect print quality and supplies"
        ]
      ],
      [
        "Compare internal output with your file",
        [
          "Print the settings report or print quality test provided by your model. On a multifunction machine, copying a sheet with dark text also helps. If the local output contains marks but a computer document does not, inspect the app and print queue. If the local output is blank too, continue with the device-specific supply checks."
        ]
      ],
      [
        "Laser: inspect the supported toner unit",
        [
          "Check the printer's toner message and whether a cartridge was recently fitted. Follow the model's instructions for removing shipping protections and seating the toner/drum assembly. Allow hot areas to cool, and do not touch the drum surface. A wrongly seated unit can prevent intended output. If the report is blank after correct installation, seek the next approved diagnostic."
        ]
      ],
      [
        "Inkjet: inspect print quality and supplies",
        [
          "Check what the printer reports about each cartridge. If available, print the model's print quality check pattern. Only use the supported print-head cleaning stages when that pattern shows absent lines or blocks. Do not repeatedly deep clean or introduce liquid into the head."
        ]
      ]
    ]
  ],
  "guides--brother-printer-black-vertical-lines": [
    "Why Does My Brother Printer Leave Black Lines Down the Page?",
    [
      [
        "What to check first",
        [
          "Make three comparison pages",
          "A line only on feeder copies",
          "A line on internal print reports"
        ]
      ],
      [
        "Make three comparison pages",
        [
          "Print an internal settings report. If the printer is an all-in-one, place an original on the flatbed and make a copy, then copy the same sheet through the automatic document feeder if available. Label each page on the back so you know which path it used. Compare the line positions."
        ]
      ],
      [
        "A line only on feeder copies",
        [
          "A small mark on the narrow scanner glass can produce a continuous streak as a sheet passes over it. Consult the model's glass cleaning instructions. Turn off the device when required and clean only the described scanning surfaces with approved materials. Avoid spraying fluid directly into the machine. Retest using the same original."
        ]
      ],
      [
        "A line on internal print reports",
        [
          "If the streak appears without using the scanner, focus on the printing process. For a laser printer, note whether the line is always in the same place. Follow the model's supported drum and corona-wire maintenance checks where available. Avoid touching the drum surface or forcing internal parts. Color laser devices may have several units; use the manual's fault chart."
        ]
      ]
    ]
  ],
  "guides--brother-color-printer-not-printing-color": [
    "Why Won’t My Brother Printer Print in Color?",
    [
      [
        "What to check first",
        [
          "Print a model-supported color test",
          "Check the computer's color preference",
          "Identify a missing color on an inkjet"
        ]
      ],
      [
        "Print a model-supported color test",
        [
          "Look for a print quality or color test in the printer menu or utility. Keep its page and inspect whether each expected color is present. If the internal output looks correct, the hardware can produce color. If a color block is missing, check the supply and the relevant manufacturing technology."
        ]
      ],
      [
        "Check the computer's color preference",
        [
          "Open a simple PDF with colored shapes. In the print dialog, confirm the selected Brother queue is the color model, and inspect its color or monochrome setting. Clear a saved grayscale or toner-saving preset for the test. On Mac, expand the print options. On Windows, inspect Printing preferences for the actual queue."
        ]
      ],
      [
        "Identify a missing color on an inkjet",
        [
          "If the internal quality pattern has missing lines, check the indicated ink cartridge and its status. Use the model's supported normal cleaning procedure and compare the next pattern. Do not run repeated cleaning if the machine has a cartridge recognition error or another warning that stops maintenance."
        ]
      ]
    ]
  ],
  "guides--brother-printer-wifi-ts02-error": [
    "How Do I Fix Wi-Fi Error TS-02 on My Brother Printer?",
    [
      [
        "What to check first",
        [
          "Read the WLAN report carefully",
          "Check the router and signal",
          "Review supported radio and security settings"
        ]
      ],
      [
        "Read the WLAN report carefully",
        [
          "Print the WLAN report using your exact model's controls and save it for reference. Verify TS-02 rather than another code such as a security mismatch. The instructions for a different TS number may require a completely different action. Do not post a report publicly if it contains private network details."
        ]
      ],
      [
        "Check the router and signal",
        [
          "Confirm the router is on and other devices can see your intended wireless network. Move the printer temporarily nearer the router if practical, without leaving it on an unsafe surface. Run network setup again using the model's supported method. A far-away or obstructed router may be undiscoverable."
        ]
      ],
      [
        "Review supported radio and security settings",
        [
          "Look up the Brother model's supported frequency bands and security modes. If your router uses separate bands or a newly updated setup, choose a compatible network that maintains secure encryption. Do not turn off the network password. If the router uses an approved-device list, ask the administrator to allow the printer as prescribed."
        ]
      ]
    ]
  ],
  "guides--brother-printer-usb-not-detected": [
    "Why Can’t My Computer Find My Brother Printer Over USB?",
    [
      [
        "What to check first",
        [
          "Confirm the correct USB connection",
          "Test with the simplest setup",
          "Install compatible Brother software"
        ]
      ],
      [
        "Confirm the correct USB connection",
        [
          "Use the directly connected computer port described in your printer manual. Some printers have a separate USB port for flash drives or accessories; that is not the computer connection. Use an appropriate data cable and make sure the printer has power and no immediate panel error."
        ]
      ],
      [
        "Test with the simplest setup",
        [
          "Remove docks or USB extensions for the first test. Connect the cable to a known working port and observe the computer's device or printer notification. If there is no response, try a different suitable data cable or port. A cable that physically fits but only charges another device may not provide data."
        ]
      ],
      [
        "Install compatible Brother software",
        [
          "Check your exact printer model and OS version on Brother's official support site. On Windows, download the supported driver package if necessary and connect the USB cable when the setup program asks. On a Mac, some models use the supported built-in printing route instead of a separate Brother driver. Follow the listed model requirements."
        ]
      ]
    ]
  ],
  "guides--brother-printer-duplex-paper-jam": [
    "Why Does My Brother Printer Jam When Printing on Both Sides?",
    [
      [
        "What to check first",
        [
          "Stop and identify the message",
          "Use only the documented duplex access",
          "Check paper suitability"
        ]
      ],
      [
        "Stop and identify the message",
        [
          "Cancel the double-sided job and record whether the printer reports Jam 2-sided, rear jam or another warning. The display label and model determine which access opening to use. Laser printers contain hot parts, so follow the manual's instructions for turning off the printer and allowing hot areas to cool."
        ]
      ],
      [
        "Use only the documented duplex access",
        [
          "Locate the rear cover or removable two-sided tray if your exact model has one. Remove accessible paper carefully, following the illustrated procedure. Use both hands so a narrow strip is less likely to tear. Do not pull on hidden components or reach into a hot area. If the sheet cannot move without force, stop."
        ]
      ],
      [
        "Check paper suitability",
        [
          "Flat, dry plain paper is ideal for the first test. Check the model's supported weights and sizes for automatic duplex printing. Media that works when fed one way may be unsuitable for return through the duplex path. Check for curled corners or damage from an earlier attempt before reloading a small stack."
        ]
      ]
    ]
  ],
  "guides--brother-ink-cartridge-cannot-detect": [
    "Why Can’t My Brother MFC-J1010DW Detect a New Ink Cartridge?",
    [
      [
        "Quick answer",
        [
          "Read the printer display and note the color it names. Match the replacement to the complete printer model and the slot before reopening the cover.",
          "For Cannot Detect on the MFC-J1010DW, Brother directs you to reinstall the new cartridge slowly and firmly until it locks into place.",
          "After the message clears, make a small standalone copy before testing a computer print job. This separates cartridge recognition from queue problems."
        ]
      ],
      [
        "Match the replacement to the printer before opening another package",
        [
          "Find the complete model name on the printer itself. Compare it with the compatibility information for the cartridge you purchased in your country. A similar-looking cartridge or a listing that says only “Brother inkjet” is insufficient to identify the right part. Compare the color on the box with the cartridge label and the color the panel is asking about.",
          "Keep the box and the old cartridge nearby until the replacement is recognized. If the printer worked immediately before the swap, the labels give you a quick comparison without opening a second new supply. Do not assume that the old cartridge was full or that installing it again will restore printing. You are using its part number and color as clues."
        ]
      ],
      [
        "Reinstall the indicated cartridge once with care",
        [
          "Follow the model's ink-door instructions and use the release for the indicated color. Keep the cartridge upright while you inspect it. Look for protective packing that the replacement's own instructions tell you to remove. Leave the ink outlet, labels and other parts alone. If something looks damaged or ink is leaking, set the cartridge aside and contact the supplier before putting it back.",
          "Line up the replacement with the matching color position and insert it in the indicated direction. Push slowly and firmly until it locks into place. If it meets unexpected resistance, withdraw it and check the part and orientation rather than forcing it farther. Close the cover normally and allow the printer to process the supply. Read the next message on the printer itself."
        ]
      ],
      [
        "Use the next message to choose your next step",
        [
          "If Cannot Detect clears and a different warning appears, write down the new wording. A low-ink estimate is a different condition from a newly installed cartridge the printer cannot identify. If the same color still reads Cannot Detect, confirm that its part number is listed for this model. Avoid removing all the other cartridges to troubleshoot a message that identifies just one.",
          "If the part matches and one careful reinstall gives the same result, keep a picture of the message and the replacement label. Ask Brother or the supplier about the next step with that specific cartridge. Repeatedly pulling it out, cleaning print nozzles or trying to manipulate its contacts adds variables without demonstrating that the printer ever recognized it."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-l2710dw-legal-scan-cut-off": [
    "Why Does My Brother MFC-L2710DW Cut Off Legal-Size Scans?",
    [
      [
        "Quick answer",
        [
          "For an intact, loose 8½ by 14 inch original, use the automatic document feeder. The MFC-L2710DW flatbed cannot capture a legal-length sheet in one pass.",
          "Select the feeder and Legal as the input document size in the scanning software. A Letter-size scan can discard the bottom three inches even when the whole sheet feeds through.",
          "Open the saved PDF before printing it. A complete file with an incomplete paper copy points to print sizing, a different problem from a cropped scan."
        ]
      ],
      [
        "Find out where the last lines disappear",
        [
          "Lay the original beside a normal Letter sheet. Their widths match, but the Legal page extends three inches farther. A signature line or page number in that last section is an excellent reference. For a trial run, use a spare legal sheet with small pencil marks near the top and bottom, comfortably inside the edges. You can troubleshoot without repeatedly feeding a signed original.",
          "Open the actual scan file, not just the small thumbnail in a list of documents. Scroll to the last line and look at the page dimensions if your PDF viewer shows them. If both pencil marks are there, scanning succeeded. If the file is Letter size and consistently ends at the same line, investigate source size or cropping. A torn or folded lower corner calls for checking the original before sending it through again."
        ]
      ],
      [
        "Use the feeder on this Brother model",
        [
          "The MFC-L2710DW supports documents up to 14 inches long through the automatic document feeder, or ADF. Its glass is shorter. Sliding the first part of a legal sheet along the glass cannot make the scanner travel another three inches. Changing the paper size in the printer tray won't extend the glass either. The input document and the sheet used to print a copy have separate size settings.",
          "Remove clips, staples, and sticky notes. For the first feed, use one flat, dry sheet. Unfold the feeder support and load the page face up, top edge first. Move the side guides against the sheet without bending it. Leave room for the document to come out and collect it separately from printed pages. If the document is brittle, attached to a binding, or torn across the leading edge, use equipment with a legal-size flatbed instead."
        ]
      ],
      [
        "Set up a legal-size scan in Windows",
        [
          "Start the scan from an application that lets you choose the Brother scanner, document source, and page size. Select the MFC-L2710DW and choose the document feeder if a source menu is available. Look for a setting labeled Document Size, Scan Size, or Paper Size inside the scan settings. Choose Legal, or 8.5 by 14 inches when the dimensions are displayed instead of the name.",
          "For this test, turn off automatic cropping if the application offers it and save a single page as a new PDF. Give it a different name from the first scan so the two files are easy to compare. If Legal is missing, check the source again. A list intended for the flatbed may only offer sizes that fit its glass. Try the Brother scan software available for your system if your current application hides the necessary settings."
        ]
      ]
    ]
  ],
  "guides--brother-replace-toner-or-drum-reset": [
    "How Do I Clear Toner and Drum Warnings on My Brother Printer?",
    [
      [
        "Quick Answer",
        [
          "Check whether the message says Replace Toner (the ink powder) or Replace Drum (the roller frame).",
          "Remove the toner + drum assembly, gently rock it, and confirm the new toner clicked firmly into the drum.",
          "Follow Brother’s troubleshooting instructions for your exact model if a new cartridge still triggers Replace Toner."
        ]
      ],
      [
        "Why This Happens",
        [
          "Brother laser printers use two separate parts: a Toner Cartridge (powder) and a Drum Unit (green roller). If a new cartridge goes unrecognized, the printer can continue asking for toner. A drum counter reset cannot correct a cartridge installation problem."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "The Toner Cartridge is the smaller black box that snaps inside the larger Drum Unit. Always check which one the screen is asking for.",
          "Pull out the drum and toner assembly. If your model has a corona wire cleaning tab, slide it as documented and return it to the marked home position.",
          "Press the green lock lever to lift the toner out, gently rock it side to side, and press it back into the drum unit until it clicks.",
          "On many Brother models, you can open the Menu > General Setup > Replace Toner and switch from Stop to Continue so you can finish using the remaining toner."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a Printer Settings page and confirm text is dark and the warning message is gone."
        ]
      ]
    ]
  ],
  "guides--brother-replace-drum-message": [
    "Why Does My Brother Printer Say “Replace Drum”?",
    [
      [
        "Quick Answer",
        [
          "Look up the exact drum message. Cleaning and replacement are different procedures.",
          "For Replace Drum, identify the correct drum for your model and follow its replacement instructions.",
          "Only reset a drum counter when the specified new drum has been fitted and the manual calls for it."
        ]
      ],
      [
        "Why This Happens",
        [
          "The Replace Drum message concerns the printer’s estimated drum life, not the toner cartridge. Replacing only the toner will NOT clear a Replace Drum warning."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Drum Error or Drum! may call for cleaning or installation checks. Replace Drum indicates the machine estimates the drum needs replacement.",
          "If your message calls for corona-wire cleaning, follow the model's cooling and handling precautions. On units with a sliding tab, return it to its marked starting position after cleaning.",
          "Print a test page. If there are no repeating black dots, gray streaks, or smudges, the drum still prints cleanly while you get a replacement.",
          "Transfer your current toner cartridge into the brand-new Brother DR drum unit until it clicks, then slide the assembly back into the printer."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm the Drum warning clears from the display and print a clean test page."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2350dw-deep-sleep-wont-wake": [
    "Why Won’t My Brother HL-L2350DW Wake Up From Deep Sleep?",
    [
      [
        "Quick Answer",
        [
          "Press Go once to check whether the HL-L2350DW wakes.",
          "Check whether the active queue reaches the printer at its current address.",
          "Use the documented Sleep Time setting if you want to adjust when the printer first enters Sleep."
        ]
      ],
      [
        "Why This Happens",
        [
          "Deep Sleep saves energy after a period of inactivity. A print job that never reaches the machine can leave it asleep while the computer shows the job waiting."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Press Go once. Check whether the printer returns to Ready and whether your waiting job starts. Note both results.",
          "If Printer properties shows a Ports tab, inspect the selected destination. A WSD label alone does not prove a fault. Compare any fixed address with the active printer address.",
          "Use the arrows to select General Setup, Ecology and Sleep Time, pressing OK at each step. Choose the idle interval using the arrows and follow the menu prompts to finish; Brother's model instructions specify Go to exit. This adjusts how soon Sleep begins.",
          "Send a small page from another connected device after the display shows Deep Sleep. Note whether the page arrives."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Send a print job while the screen says Sleep and verify the HL-L2350DW wakes up and completes the job without a manual wake."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2395dw-gray-background-prints": [
    "Why Does My Brother HL-L2395DW Print a Gray Background?",
    [
      [
        "Quick Answer",
        [
          "Print a Printer Settings page from the HL-L2395DW menu to see if the gray background is on internal pages too.",
          "Follow the corona-wire cleaning procedure and return the tab to its starting point.",
          "Test with a fresh pack of dry plain paper and check Paper Type settings."
        ]
      ],
      [
        "Why This Happens",
        [
          "A gray haze across white areas of a Brother laser print can be related to paper, humidity, the corona wire, toner or the drum."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "On the HL-L2395DW, open Settings, All Settings, Print Reports and Printer Settings. A gray report points toward paper or the printing process.",
          "Observe Brother's cooling and handling precautions. Remove the assembly as shown in the manual, gently move the green tab back and forth several times and align it with its home mark.",
          "Paper stored in a humid room can absorb moisture, and high humidity can contribute to background shading. Load 10 sheets from a newly opened dry pack of plain paper.",
          "Check Settings, All Settings, Machine Info., Parts Life for drum life information. A worn drum or problematic cartridge is one possibility, but confirm the print defect and follow the model-specific quality guidance before replacing either."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a white page with a few lines of black text and confirm the white background is crisp and bright."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-l2710dw-toner-rubs-off-paper": [
    "Why Does Toner Rub Off the Page on My Brother MFC-L2710DW?",
    [
      [
        "Quick Answer",
        [
          "Match the media setting to a supported paper type. Try Improve Toner Fixing if the driver offers it.",
          "Once the printer has cooled as directed, check that both green envelope levers are up for ordinary paper.",
          "Compare a standalone machine report with a computer print to check whether the fault depends on the print settings."
        ]
      ],
      [
        "Why This Happens",
        [
          "Laser toner can rub off when it does not bond properly to the sheet. Check the paper type, media setting and rear lever positions before considering a machine fault."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "In Windows Printing Preferences or Mac Print Settings, check Media Type. Choose Plain Paper for ordinary office paper, or an appropriate thick setting for compatible heavier stock.",
          "Follow the cooling and cover instructions in the Brother manual before checking the green envelope levers. Both should be up for ordinary sheets. Keep clear of hot parts.",
          "In Windows Printing Preferences > Advanced > Other Print Options, choose Improve Print Output and select Improve Toner Fixing if offered.",
          "If toner rubs off even on thin plain paper during a standalone Printer Settings report, the fuser unit may be wearing out."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "After cooling, text should remain intact when you handle the page normally."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-l2710dw-copy-double-sided-original": [
    "How Do I Copy Both Sides of a Page on My Brother MFC-L2710DW?",
    [
      [
        "Quick Answer",
        [
          "Place your original on the scanner glass, press Copy and open the 2-sided setting.",
          "Select your preferred binding edge and choose 2sided to 2sided to reproduce both faces of one sheet.",
          "Scan side 1 on the scanner glass, flip the sheet when prompted, and scan side 2."
        ]
      ],
      [
        "Why This Happens",
        [
          "The Brother MFC-L2710DW prints two-sided automatically, but its top feeder (ADF) only scans one side per pass—so copying a two-sided original takes using the 2-sided Copy menu."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Write '1 Front' on one side and '2 Back' on the other side of a sample sheet so you can easily verify binding and page order.",
          "Press Copy, set the number of copies and press 2-sided. If you use Options, select 2-sided with the arrow keys and press OK.",
          "Choose Layout Long or Layout Short and confirm the flip direction with OK. Select 2sided to 2sided and press OK. For two separate sheets, make an ordinary one-sided copy of each face instead.",
          "Place the front face down on the glass and press Start. After the scan, turn the original over and use the indicated key to scan the second side. Choose No when the display asks about additional pages and both sides have been captured."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Verify your test sheet copied both '1 Front' and '2 Back' cleanly in the right orientation."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-j1010dw-white-lines-print-quality-check": [
    "Why Does My Brother MFC-J1010DW Print White Lines?",
    [
      [
        "Quick Answer",
        [
          "Use the Ink button on the MFC-J1010DW to print a quality check sheet.",
          "Look at the 4 color grids (Black, Yellow, Cyan, Magenta) to see which color has missing dashes.",
          "Rate each printed block when prompted and run the recommended cleaning if needed."
        ]
      ],
      [
        "Why This Happens",
        [
          "Horizontal white stripes across text or color blocks on a Brother MFC-J1010DW can appear when some print head nozzles are clogged."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Press Ink. Select Impr. PrintQuality with the arrow keys and press OK. Choose Impr. PrintQuality again, confirm with OK and use the indicated key to print the sheet.",
          "Compare the printed blocks with the guide on screen. Missing segments are a reason to use the printer’s guided quality-check procedure.",
          "If asked whether any lines are missing, choose Yes only if you see gaps. Match each color to the closest pattern numbered 1 through 4, then press OK. Start the cleaning if prompted.",
          "When the cleaning finishes, accept the prompt to check again. Compare the new sheet with the first one before considering more maintenance."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a normal color page and check that solid areas and text have zero white stripes."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-document-feeder-jams": [
    "Why Does My Brother MFC Document Feeder Keep Jamming?",
    [
      [
        "Quick Answer",
        [
          "Remove all staples, clips, and bent corners before loading the top feeder.",
          "Match the document jam location to the illustrated procedure for your model.",
          "Use only the feeder cleaning method approved for your model."
        ]
      ],
      [
        "Why This Happens",
        [
          "Brother ADF jams happen when pages have staples, curls, or sticky notes, when the stack exceeds the ADF limit, or when dust builds up on the rubber separation pad and feed rollers."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Remove unjammed sheets first. Follow the Brother diagram for the exact jam location and removal direction. If the original resists, stop before it tears.",
          "Test with one flat, undamaged sheet of plain paper before loading a full stack. Adjust the gray ADF width guides snugly against both edges.",
          "If Brother lists user cleaning for the feed rollers or separation pad, follow the model's power precautions, approved materials and drying instructions. Do not spray cleaner into the feeder.",
          "Fan multi-page documents so sheets do not stick together, and never load higher than the max fill line on the ADF guide."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Feed a 5-page plain paper stack through the ADF and confirm every page scans smoothly with zero jams."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-scan-saves-as-jpeg": [
    "How Do I Save Multiple Scans as One PDF on My Brother MFC?",
    [
      [
        "Quick Answer",
        [
          "In Brother iPrint&Scan or ControlCenter4, change File Type from JPEG to PDF (*.pdf).",
          "Choose the multi-page option if your version lists separate PDF formats.",
          "When scanning from the Brother printer screen, choose Scan to File or Scan to Email and set File Type to PDF."
        ]
      ],
      [
        "Why This Happens",
        [
          "Brother's default Image scan shortcut or ControlCenter / iPrint&Scan preset is often set to JPEG (*.jpg), which saves each page as a separate picture file."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "In Brother iPrint&Scan, scan your document. In the save options choose PDF and make sure the pages stay together. The exact labels depend on your version.",
          "Open the settings for the File scan button in your ControlCenter4 mode. Select PDF and check for any setting that splits pages into separate files.",
          "If your panel offers Scan to PC and File, open the available options and select PDF. If the machine uses computer settings, update that scan profile on the receiving computer.",
          "If using the flatbed glass, scan page 1, choose Add Page (or Continue) when prompted, and click Save when all pages are scanned."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Scan a 2-page document and confirm it creates one single PDF file containing both pages."
        ]
      ]
    ]
  ],
  "guides--brother-manual-feed-message-full-tray": [
    "Why Does My Brother Printer Say “Manual Feed” With a Full Tray?",
    [
      [
        "Quick Answer",
        [
          "Cancel the waiting job, then change Paper Source from Manual Feed to Tray 1 or Auto Select.",
          "Make sure the paper size in your document (Letter or A4) matches Tray 1 on the Brother screen.",
          "Check that Tray 1 is pushed all the way in until it clicks."
        ]
      ],
      [
        "Why This Happens",
        [
          "Brother displays 'Manual Feed' when a job requests the manual feed slot and the printer is waiting for paper there. A paper-size mismatch is a separate setting to check if normal tray printing still fails."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Cancel the job using the control specified for your Brother model, then clear that same job from the computer’s queue so it stops waiting for the manual slot.",
          "In Windows Printing Preferences, change Paper Source from Manual to Auto Select or Tray 1. On macOS, look for the source choice in the expanded print dialog when your driver exposes one.",
          "On the Brother menu, open Paper > Paper Size and confirm Tray 1 is set to Letter or A4—matching your real paper and your document.",
          "Pull Tray 1 out and push it firmly back in. Make sure the blue/green paper guides inside the tray are set to the right size mark."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Send a print job and confirm the Brother pulls paper straight from Tray 1 without pausing for Manual Feed."
        ]
      ]
    ]
  ],
  "guides--brother-labels-print-out-of-position": [
    "Why Don’t My Labels Line Up on My Brother Printer?",
    [
      [
        "Quick Answer",
        [
          "Always print label sheets at 100% / Actual Size (never Fit to Page or Shrink to Fit).",
          "Test on a sheet of plain paper first and hold it behind a blank label sheet against a window to check alignment.",
          "Use the feed path and media setting Brother specifies for labels on your printer."
        ]
      ],
      [
        "Why This Happens",
        [
          "When labels print slightly too high, too low, or shifted off the stickers, the PDF viewer or browser is usually scaling the page ('Fit to Page' instead of '100% Actual Size'), or Letter vs. A4 is mismatched."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Never waste expensive label sheets while testing. Print your label file onto plain Letter or A4 paper, then hold it directly behind an unused label sheet up to a bright window.",
          "In Adobe Reader, Chrome, or Word, turn OFF Fit to Page and set Scale to 100% or Actual Size. Even a 95% shrink shifts the bottom row of labels off the stickers.",
          "Confirm your label template (such as Avery Letter 8.5 x 11 vs. A4) matches both your printer driver Paper Size and the real sheet size.",
          "If the manual specifies the manual feed slot, load one complete sheet as illustrated, adjust the side guides and select Labels. If labels are unsupported on your model, use a compatible printer instead."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Hold your new plain-paper test sheet behind an unused label sheet—every box should line up inside the sticker borders."
        ]
      ]
    ]
  ],
  "guides--brother-prints-extra-copies": [
    "Why Does My Brother Printer Keep Printing Extra Copies?",
    [
      [
        "Quick Answer",
        [
          "Open the queue and cancel only your own unwanted duplicates.",
          "Check Copies = 1 in both your app print window and Brother Printing Preferences.",
          "Check for a second source sending the same document."
        ]
      ],
      [
        "Why This Happens",
        [
          "Extra copies happen when the Copies number was left higher than 1 in Printer Preferences, when someone clicked Print twice while the printer was waking up, or when a stuck job keeps retrying over Wi-Fi."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open the print queue on Windows or Mac. Three separate entries mean you should check the owner, time and application that submitted each job.",
          "Open Settings > Printers & scanners > your Brother printer > Printing preferences. Set Copies to 1, then confirm the application does not override that choice.",
          "In Word, Chrome, or Adobe Reader, verify the Copies box says 1 before pressing Print.",
          "Cancel your own pending duplicates and wait for the queue to settle. Leave other users’ work alone."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Send a single 1-page test document and confirm only one copy prints."
        ]
      ]
    ]
  ],
  "guides--brother-prints-to-old-printer": [
    "Why Does Windows Keep Printing to My Old Brother Printer?",
    [
      [
        "Quick Answer",
        [
          "Open Settings > Bluetooth & devices > Printers & scanners and find which Brother entry actually prints.",
          "Keep useful queues. Remove an obsolete entry only after identifying its replacement.",
          "Turn off 'Let Windows manage my default printer' and set your working Brother as Default."
        ]
      ],
      [
        "Why This Happens",
        [
          "When you reconnect a Brother printer on a new router or reinstall drivers, Windows often creates a second entry like 'Brother HL-L2350DW (Copy 1)' and keeps sending jobs to the old disconnected one."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open Settings > Bluetooth & devices > Printers & scanners. Click each Brother entry, open Printer properties, and click Print Test Page to see which one prints.",
          "Check for pending work and USB or shared connections before selecting Remove. Leave an offline entry alone if you still use it or someone else manages it.",
          "Open Printer properties on the working Brother and give it a clear name (like 'Brother Desk Working') so you recognize it in every app.",
          "In Printers & scanners, scroll down and turn OFF 'Let Windows manage my default printer'. Then click your working Brother and click Set as default."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open Notepad or Word, press Print without changing the printer dropdown, and confirm it goes straight to your working Brother."
        ]
      ]
    ]
  ],
  "guides--brother-slow-printing-large-pdf": [
    "Why Does My Brother Laser Printer Print Large PDFs So Slowly?",
    [
      [
        "Quick Answer",
        [
          "Test a one-page plain text document first to see whether the delay occurs outside the PDF.",
          "In Adobe Acrobat Reader, click Advanced > Print as Image to process complex PDFs on your computer.",
          "If available, compare normal quality with your current setting on one page."
        ]
      ],
      [
        "Why This Happens",
        [
          "Complex PDFs with layers, high-resolution scans, or embedded fonts take a long time for a printer to process page by page, especially over weak Wi-Fi or with High Quality settings."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print a 1-page plain Notepad file. If the page prints promptly, compare it with a graphics-heavy page from the PDF.",
          "Open the PDF in Adobe Acrobat Reader, click Print > Advanced, and check Print as Image. This sends a rendered image of the page rather than relying on certain PDF elements during printing. Test one page; it is not necessarily faster.",
          "If your driver offers 600 dpi, try it on one page. Check small text and fine lines before choosing it for the rest of the document.",
          "If the model supports Quiet Mode, check the manual for its location. Try turning it off temporarily if noise is acceptable."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print the first 3 pages of your large PDF and confirm they print continuously with minimal pause."
        ]
      ]
    ]
  ],
  "guides--brother-hl-l2350dw-repeating-dots-94mm": [
    "Why Does My Brother HL-L2350DW Print Dots Every 3.7 Inches?",
    [
      [
        "Quick answer",
        [
          "Measure from the center of one mark to the center of the next in the direction the paper travels.",
          "If the spacing is about 94 mm, print a Drum Dot Check Sheet from the Brother control panel.",
          "Match the marks to a numbered column on the sheet before inspecting the drum. Use the model guide's handling instructions."
        ]
      ],
      [
        "Measure an actual sheet",
        [
          "Set a marked page on the desk with its top edge clearly identified. Find two similar spots in the same vertical track. Measure between matching points on the spots, such as their centers, instead of measuring the white space between their edges. If there is a third spot, check the second gap too. Use the ruler on the paper itself. A scan resized on a phone screen can make almost any interval look plausible.",
          "The pattern can also appear as small white gaps within a broad printed area. Look for the same shape at regular distances down the page. Random toner dust, a continuous stripe, and an image that repeats only once in the exact same paragraph all give different evidence. Keep the original sheet. A measured pattern gives you a reason to check the drum, but the measurement alone does not prove the drum needs replacing."
        ]
      ],
      [
        "Print the model's own check sheet",
        [
          "Load clean plain paper and wait for the HL-L2350DW to show Ready. Use the arrow buttons to find Print Reports, then press OK. Select Drum Dot Print and press Go. Let the machine finish. Take the check sheet to a well-lit desk. Since this report was generated inside the printer, a matching defect on it rules out a mark embedded in your original document.",
          "Look across the numbered columns to see which column contains the repeating mark. Circle the column number on the paper and keep the sheet oriented as shown in Brother's illustrated instructions. That number helps locate the corresponding area on the drum assembly. You do not need a solid black page from the internet, and you do not need to print several dozen pages to find the same spot."
        ]
      ],
      [
        "Inspect only the area the report identifies",
        [
          "Follow Brother's drum-dot cleaning instructions for this model, linked below. Turn the printer off as directed and allow hot internal parts to cool. Open the front cover and remove the toner-and-drum assembly by its handle. Work on a clean, level surface with disposable paper underneath. Release the toner cartridge using the locking lever. Keep the drum out of direct sunlight and avoid touching its light-sensitive surface with your fingers.",
          "Use the numbered guide and gear orientation in Brother's drawing to find the correct band. Turn the drum by the gear as instructed and look for a small deposit at that position. If you find it, gently lift the deposit with a dry cotton swab. Avoid liquid, sharp tools, and scrubbing the entire roller. A scratch can make a permanent repeating line. If you cannot identify removable debris, leave the surface alone.",
          "Seat the toner cartridge back in the drum until it locks. Reinstall the assembly, close the cover, and power up. Print another check sheet on the same paper, marking it as the second sample. Compare the suspect column side by side. A mark that persists in precisely the same place after the documented cleaning is a good reason to show Brother the two samples before buying a replacement part."
        ]
      ]
    ]
  ],
  "guides--brother-mfc-l2710dw-answers-voice-calls": [
    "Why Does My Brother MFC-L2710DW Answer My Phone Calls?",
    [
      [
        "Quick answer",
        [
          "Call the number from a cell phone and listen. Fax tones, a double ring from the Brother, and a voicemail greeting tell you which device answered.",
          "Check Receive Mode at the MFC-L2710DW control panel. Fax Only is for a dedicated fax number. Manual suits a shared line where someone will answer incoming faxes.",
          "If a physical answering machine takes messages, check the External TAD setup. A voicemail service supplied by your phone company works differently."
        ]
      ],
      [
        "Identify who is picking up",
        [
          "A caller says your office number squeals, but the desk phone sounds normal when you make a call. Try an incoming call while someone stands near the Brother. Let it ring without touching either device. Have the observer note how many ordinary rings they hear, what the Brother display does, and whether a second, faster ring starts at the printer. Ask the caller what they heard at that moment.",
          "If the caller hears the phone company’s recorded greeting, the carrier has already answered. If the caller hears fax tones and the Brother indicates reception, the machine has taken the line. A fast double ring in the room after normal ringing is another clue. In Fax/Tel mode the Brother can answer first, recognize a voice call, and make its own sound to summon you."
        ]
      ],
      [
        "Match the mode to the actual line",
        [
          "For a number used exclusively for fax, Fax Only generally makes sense. Every incoming call is treated as a fax. On a personal or office number printed on business cards, that same choice can greet customers with a modem tone. Increasing the number of rings buys time to reach the handset, but an unattended voice call will still be answered as a fax.",
          "Choose Manual if people should pick up ordinary calls and can also handle incoming faxes. The tradeoff is that an unattended fax may go unanswered. Fax/Tel is useful when automatic fax reception matters and someone is within hearing distance of the Brother. It can summon a person to take a voice call, but that second ring is generated at the machine. The other extensions do not all start ringing again.",
          "If you want voice callers to leave a message on a physical answering machine, Brother describes External TAD mode. TAD means telephone answering device. Compare the phone-cord connections with the diagram in the model’s manual before selecting it. In the usual North American setup the incoming line goes to LINE and the external answering machine connects to EXT. Check first if a telephone installer supplied a special arrangement."
        ]
      ],
      [
        "Change Receive Mode on the two-line display",
        [
          "Write down the current mode and ring delay so you can restore them. On the MFC-L2710DW, press Fax and then Menu. Use the arrows to find Fax and press OK. Go into Setup Receive, select Receive Mode, and confirm the mode that matches your line. Press Stop/Exit to return to the normal display. A touchscreen sequence for a different Brother model can send you looking for controls this machine does not have.",
          "If the choice is unavailable, check whether Distinctive Ring was intentionally set up. Some lines use a second number with a different ring pattern to separate voice from fax. Find out whether the phone company still supplies that service before changing its registration. Losing a working ring pattern can turn a voice-call problem into a missed-fax problem."
        ]
      ]
    ]
  ],
  "guides--printer-offline-windows-11-windows-10": [
    "Why Is My Printer Offline in Windows 10 or 11?",
    [
      [
        "Quick Answer",
        [
          "Make sure the printer is powered on, has no blinking error lights, and is on the same Wi-Fi.",
          "Open the print queue in Windows Settings, cancel stuck jobs, and clear Use Printer Offline when available.",
          "Restart the Windows Print Spooler service if jobs remain stalled; restart the router only if the network itself is failing."
        ]
      ],
      [
        "Why This Happens",
        [
          "Windows marks a printer Offline when it loses contact with the printer over Wi-Fi or USB, when Use Printer Offline is checked, or when the Print Spooler service stalls."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Confirm the printer is awake, has no paper jam or empty ink message blocking it, and has a solid Wi-Fi light (or a firmly plugged-in USB cable).",
          "In Windows 11, open Settings, then Bluetooth & devices and Printers & scanners. On Windows 10, use Devices. Open the printer queue. If the Printer menu appears, clear Use Printer Offline and Pause Printing when selected. Cancel only your own stalled jobs.",
          "Press Windows + R, type services.msc, and press Enter. Find Print Spooler, right-click it, and click Restart.",
          "In Printer properties > Ports, check whether the Standard TCP/IP port points to the address shown on the printer's status report. If the address is correct but the status is inaccurate, consult your IT administrator or the manufacturer's driver guidance before altering network monitoring settings."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Click Print Test Page in Printer properties and confirm it prints smoothly."
        ]
      ]
    ]
  ],
  "guides--windows-11-print-spooler-keeps-stopping": [
    "Why Does the Print Spooler Keep Stopping in Windows 11?",
    [
      [
        "Quick Answer",
        [
          "Save your work. Try canceling the stalled job in its queue and restarting Print Spooler first.",
          "Check whether the service stops again with an empty queue.",
          "Check the affected printer driver before changing unrelated printers."
        ]
      ],
      [
        "Why This Happens",
        [
          "The Windows 11 Print Spooler keeps stopping when a corrupted print file is trapped in the spool folder, or when a broken or outdated printer driver crashes the service."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Press Windows + R, type services.msc, and press Enter. Right-click Print Spooler and click Stop. Open C:\\Windows\\System32\\spool\\PRINTERS in File Explorer and remove only the queued print-job files inside after checking that everyone affected agrees. Go back to services.msc and click Start.",
          "In services.msc, double-click Print Spooler and check whether the service stays running. Leave managed settings unchanged and ask IT about unexpected changes to startup or recovery settings.",
          "Open Printers & scanners and check whether one specific queue triggers the problem. Find the supported driver for that model and keep unrelated drivers in place.",
          "If the problem persists and you have administrator approval, follow Microsoft’s DISM and System File Checker steps below."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open services.msc after printing 2 test pages and confirm Print Spooler stays Running."
        ]
      ]
    ]
  ],
  "guides--printer-printing-blank-pages": [
    "Why Is My Printer Printing Blank Pages?",
    [
      [
        "Quick Answer",
        [
          "Print a test report directly from the printer buttons to see if the problem is the printer or your computer.",
          "Check ink or toner levels and make sure protective plastic/orange tape was removed from new cartridges.",
          "On an inkjet, check the nozzle pattern before using the cleaning function."
        ]
      ],
      [
        "Why This Happens",
        [
          "A printer feeds blank sheets when ink or toner is empty, protective tape is still on a new cartridge, printhead nozzles are clogged, or the document itself has blank pages."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print a status report or make a copy on the scanner glass. If the report is readable but the copy is blank, check the original’s position and the scan source.",
          "Open your printer app or look at the ink tanks/cartridges. Replace depleted cartridges or refill ink tanks according to the minimum level and refill instructions for that model.",
          "If a new cartridge is involved, follow the model’s replacement directions and check that only the specified shipping protection was removed.",
          "On an inkjet that supports it, run a Nozzle Check from the printer menu. If lines are missing or blank, run Printhead Cleaning once or twice (within the limits in the exact model manual)."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print both an internal printer status page and a 1-page text file from your computer to confirm sharp output."
        ]
      ]
    ]
  ],
  "guides--printer-not-connecting-to-wifi": [
    "Why Won’t My Printer Connect to Wi-Fi?",
    [
      [
        "Quick answer",
        [
          "Make sure the printer supports your router's band; many printers need 2.4 GHz.",
          "Re-enter the Wi-Fi password exactly; it is case-sensitive.",
          "Print a wireless test report to see the exact reason the connection failed."
        ]
      ],
      [
        "1. Print a wireless test report",
        [
          "Most HP, Canon, Epson and Brother printers can print a wireless or network test report from the control panel. It often states the reason a connection failed, such as a wrong password or a signal that is too weak. Check your model's manual for the button sequence."
        ]
      ],
      [
        "2. Check the Wi-Fi band",
        [
          "Many home printers only connect to 2.4 GHz networks. A mesh router can use a single name for both 2.4 GHz and 5 GHz. Ask the network owner to confirm that a compatible band is available before changing any settings or trying to rename a network."
        ]
      ],
      [
        "3. Re-enter the password carefully",
        [
          "Wi-Fi passwords are case-sensitive. On printers with small screens it is easy to pick a wrong character. If you changed your router or password recently, the printer still has the old details and must be set up again."
        ]
      ]
    ]
  ],
  "guides--printer-not-connecting-to-mac": [
    "Why Won’t My Printer Connect to My Mac?",
    [
      [
        "Quick answer",
        [
          "Put the Mac and printer on the same Wi-Fi network, not a guest network.",
          "Add the printer in System Settings > Printers & Scanners using AirPrint.",
          "If it is missing, try adding it by IP address. Reset the printing system only as a last resort."
        ]
      ],
      [
        "Step 1: Check the network",
        [
          "Your Mac and printer must be on the same network. Guest networks and some mesh settings stop devices from seeing each other. If you use a VPN, check whether its approved settings allow local printer access.",
          "Print the printer's network or Wi-Fi report and note its network name and IP address."
        ]
      ],
      [
        "Step 2: Add the printer with AirPrint",
        [
          "Open System Settings > Printers & Scanners.",
          "Click Add Printer, Scanner or Fax.",
          "Select your printer in the list. In the Use menu choose AirPrint (or the manufacturer's driver if you installed one), then click Add.",
          "Print a test page from any app."
        ]
      ],
      [
        "Step 3: Add it by IP address",
        [
          "If the printer does not appear, click the IP tab (globe icon) in the Add Printer window. Enter the IP address from the printer's report, choose AirPrint or IPP if your printer supports it, and click Add."
        ]
      ]
    ]
  ],
  "guides--printer-paper-jam-no-paper": [
    "Why Does My Printer Say “Paper Jam” When There Isn’t One?",
    [
      [
        "Quick answer",
        [
          "Read the specific jam instructions before opening the printer.",
          "Check the rear access door, duplex unit and output area for small torn scraps.",
          "Keep your hands clear of hot or moving parts."
        ]
      ],
      [
        "Why a jam message appears with no visible paper",
        [
          "Printers detect jams with small sensors and flags along the paper path. A tiny torn corner, a label, a paper clip or a sensor that didn't reset can keep the jam message on even when the tray looks empty."
        ]
      ],
      [
        "Step 1: Power off safely",
        [
          "Use the shutdown and cooling procedure for your model. Some laser printers need the fan running first to cool hot parts. Stay clear of the fuser."
        ]
      ],
      [
        "Step 2: Look everywhere paper travels",
        [
          "If the manual permits it, remove the paper tray and inspect the accessible opening with a flashlight.",
          "Open the rear access door or removable duplex unit only if the instructions for the reported jam location direct you there.",
          "Check the output slot and, on all-in-ones, the document feeder.",
          "Use the direction and hand position shown in the model manual to remove accessible paper gently. Do not use sharp tools or force stuck scraps."
        ]
      ]
    ]
  ],
  "guides--printer-printing-slowly": [
    "Why Is My Printer Printing So Slowly?",
    [
      [
        "Quick answer",
        [
          "Switch print quality from Best to Normal or Draft for everyday pages.",
          "Turn off Quiet Mode, which slows printing on many inkjets.",
          "Test a short text page to tell a slow printer from a slow file."
        ]
      ],
      [
        "1. Compare a simple page",
        [
          "Print a one-page text document. If it prints quickly, the original file or its print settings are likely contributing to the delay. Test a page of the slow job before concluding that everything else is working correctly."
        ]
      ],
      [
        "2. Lower the print quality",
        [
          "In the print dialog, change quality from Best or High to Normal or Draft for everyday documents."
        ]
      ],
      [
        "3. Turn off Quiet Mode",
        [
          "Many HP, Canon and Epson inkjets have a Quiet Mode that prints more slowly to reduce noise. Turn it off in the printer's settings or app."
        ]
      ]
    ]
  ],
  "guides--printer-not-printing-from-android": [
    "Why Can’t I Print From My Android Phone?",
    [
      [
        "Quick answer",
        [
          "Put the phone and printer on the same Wi-Fi network.",
          "Turn on the Default Print Service or your printer's print plug-in in Settings.",
          "Try the manufacturer's app if the printer still isn't listed."
        ]
      ],
      [
        "Turn on a print service",
        [
          "Open Settings and search for Printing (often under Connected devices > Connection preferences).",
          "Turn on Default Print Service, or install and turn on your printer's plug-in: HP Print Service Plugin, Canon Print Service, Epson Print Enabler or Brother Print Service Plugin.",
          "Open a document or photo, tap Share or the menu, then Print, and choose your printer."
        ]
      ],
      [
        "Check the network",
        [
          "The phone and printer must be on the same Wi-Fi network, not a guest network.",
          "If you use a VPN, check whether approved settings permit local network access.",
          "Print the printer's network report to confirm it is connected."
        ]
      ],
      [
        "Use the manufacturer's app",
        [
          "HP’s printer app, Canon PRINT, Epson Smart Panel and Brother Mobile Connect provide printing or scanning functions on supported printers. Allow the app to find devices on your network when asked."
        ]
      ]
    ]
  ],
  "drivers--brother-hl-l2395dw": [
    "Brother HL-L2395DW Driver & Setup Guide",
    [
      [
        "Official Brother driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USABrother Support & Downloads (US) — HL-L2395DWOfficial model pagesupport.brother.com",
          "CanadaBrother Support & Downloads (Canada) — search “HL-L2395DW”Official search portalsupport.brother.com",
          "United KingdomBrother United Kingdom — search for Brother HL-L2395DWOfficial search portalsupport.brother.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Choose your OS on Brother’s download page and install the recommended driver package, then Brother iPrint&Scan if the package did not include a scan tool."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Open Brother’s HL-L2395DW download page and choose Windows and your version.",
          "Before installing over USB on Windows 11, open Settings > Bluetooth & devices > Printers & scanners. Under Printer preferences, turn off Default install printers using Windows Ready Print if that option is shown. Brother lists this step for this model; skip it if the option is not there.",
          "Download and run the recommended package. Choose wireless or USB.",
          "Connect USB only at the installer’s prompt. If the installer cannot find the printer at the product selection screen, restart Windows and run the installer again."
        ]
      ]
    ]
  ],
  "drivers--brother-hl-l2350dw": [
    "Brother HL-L2350DW Driver & Setup Guide",
    [
      [
        "Official Brother driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USABrother Support & Downloads (US) — HL-L2350DWOfficial model pagesupport.brother.com",
          "CanadaBrother Support & Downloads (Canada, English) — HL-L2350DWOfficial model pagesupport.brother.com",
          "United KingdomBrother United Kingdom — search for Brother HL-L2350DWOfficial search portalsupport.brother.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Choose your OS family and version on Brother’s download page, then pick the driver package listed for it. Brother’s quick setup guide for US and Canadian units points Windows users to Brother’s full driver package; check the list for your version because package names change."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Open Brother’s HL-L2350DW download page and choose Windows and your version.",
          "Download the recommended driver package and run it.",
          "Choose wireless or USB when asked. For USB, connect the cable at the installer’s prompt.",
          "Print a test page from Printers & scanners and check that only one HL-L2350DW entry exists."
        ]
      ]
    ]
  ],
  "guides--printer-cost-per-page-calculator": [
    "Printer cost per page calculator",
    [
      [
        "Your printing costs",
        [
          "The defaults are hypothetical examples, not real model prices. All amounts must use the same currency.",
          "CurrencyUSD — US dollarCAD — Canadian dollarGBP — British poundAUD — Australian dollar Printed sides per month",
          "Primary supply priceExpected primary yield (sides) Additional supply price (optional)Additional supply yield (sides)",
          "For a second supply or color set, enter its price and effective yield for the same workload. Leave the price at zero if not applicable."
        ]
      ],
      [
        "Estimated printing budget",
        [
          "Consumables and paper per printed sideUSD 0.0450Estimated monthly costUSD 11.25Estimated annual costUSD 135.00Ink or toner per sideUSD 0.0300Paper per sideUSD 0.0150Other annual consumablesUSD 0.00",
          "Print or save as PDF",
          "Planning estimate only. No purchase or personal information needed. The calculator runs locally in your browser."
        ]
      ],
      [
        "How printer cost per page is calculated",
        [
          "Ink or toner per printed side = primary price ÷ expected yield + additional supply price ÷ its expected yield.",
          "Paper per printed side = pack price ÷ sheets per pack ÷ average printed sides per sheet.",
          "Monthly cost = (ink or toner per side + paper per side) × monthly printed sides + annual other consumables ÷ 12.",
          "Annual cost = monthly cost × 12. The per-side headline excludes the separate annual consumables allowance."
        ]
      ],
      [
        "Use realistic yields, not just box estimates",
        [
          "Look up the precise replacement supply for your printer model. Manufacturer yields are useful starting points, but your results can differ by document coverage, cleaning cycles, photos, standby use and other factors. If possible, divide the number of sides counted between replacements by the supplies consumed for your particular workload. Keep paper and supply prices inclusive of the same applicable taxes and fees.",
          "For separately replaced color supplies with different yields, calculate each price divided by its effective yield and add the per-side costs; you can combine them into an additional supply equivalent using a yield of 1. Do not simply add unrelated advertised yields. The currency selector labels your inputs; it does not convert exchange rates.",
          "The estimate excludes electricity, purchase price, service contracts, time, depreciation and unexpected repairs. If you use a subscription, meter-based contract or mixed color/monochrome fleet, calculate that separately using its actual terms. Compare printers using the same workload and assumptions."
        ]
      ]
    ]
  ],
  "guides--printer-troubleshooting-decision-tree": [
    "Printer troubleshooting decision tree",
    [
      [
        "Follow the problem, not the guesswork",
        [
          "Use the same short, non-confidential document for each computer test. Follow the first branch that matches what happens.",
          "Use the printer's maintenance or report menu, following its model manual. For an all-in-one, a copy is a useful alternative.",
          "The print mechanism can produce a page. Go to step 2.",
          "Start with paper, supplies, covers, and the exact panel error. Consult the model manual. Do not reinstall a computer driver for a printer-side failure."
        ]
      ],
      [
        "Open the print queue on your computer",
        [
          "Open Settings, then Bluetooth & devices → Printers & scanners.",
          "Select the intended printer. Open its print queue and check for errors or paused jobs.",
          "Open Printer properties and use Print Test Page. If it fails, the Windows Get Help printer troubleshooter can assist.",
          "Open System Settings → Printers & Scanners and choose the intended printer."
        ]
      ],
      [
        "Printable printer diagnosis worksheet",
        [
          "Record your checks in order. Print or save as PDF from your browser; the entries are not submitted by this tool."
        ]
      ],
      [
        "More detailed help if you need it",
        [
          "Printer shows offline in Windows",
          "Printer won't connect to Wi-Fi",
          "Printer won't connect to Mac",
          "Find model-specific manufacturer driver links"
        ]
      ]
    ]
  ],
  "drivers--brother-hl-l2370dw": [
    "Brother HL-L2370DW Driver & Setup Guide",
    [
      [
        "Official Brother driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USABrother official USA model download pageOfficial model pagesupport.brother.com",
          "CanadaBrother official Canada driver search — enter Brother HL-L2370DWOfficial search portalsupport.brother.com",
          "United KingdomBrother official United Kingdom driver search — enter Brother HL-L2370DWOfficial search portalsupport.brother.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Select your exact OS version on the manufacturer's page. If the Brother HL-L2370DW is not listed in your region, use the model printed on the product label; don't install a driver for a similar name."
        ]
      ],
      [
        "Which software to install",
        [
          "Use the model's official Brother downloads page and choose the OS family and version. Windows users can choose the complete driver/software package where offered or a printer-only driver if that suits the task. Mac users should check the actual supported options on Brother's page and use AirPrint where available."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Load ordinary Letter or A4 paper and confirm the machine reaches its ready state. Choose the connection you want to keep: USB, Wi-Fi or wired Ethernet.",
          "Open Brother's download page, select the HL-L2370DW or HL-L2370DW(XL) listing and choose your Windows version.",
          "Follow Brother's installation instructions. Select one connection type in the installer. For Ethernet, connect the printer to the local router or switch and confirm the computer is on the same network.",
          "In Printers & scanners, check the queue's name and preferences. If an old Wi-Fi queue exists after switching to Ethernet, test the new queue before removing the old one."
        ]
      ]
    ]
  ],
  "drivers--brother-mfc-l2710dw": [
    "Brother MFC-L2710DW Driver & Setup Guide",
    [
      [
        "Official Brother driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USABrother Support & Downloads (US) — MFC-L2710DWOfficial model pagesupport.brother.com",
          "CanadaBrother Support & Downloads (Canada, English) — MFC-L2710DWOfficial model pagesupport.brother.com",
          "United KingdomBrother MFC-L2710DW — official United Kingdom driversOfficial model pagesupport.brother.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Brother’s download page lists the drivers for your OS plus Brother iPrint&Scan for scanning. On Linux, Brother publishes separate printer, scanner key and PC-FAX packages."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Choose how the printer connects: Wi-Fi, Ethernet or USB.",
          "Open Brother’s MFC-L2710DW download page, select Windows and your version and download the recommended package.",
          "Run the installer and select the same connection type. Connect USB only when prompted.",
          "Install Brother iPrint&Scan if the package did not include a scan tool."
        ]
      ]
    ]
  ],
  "drivers--brother-mfc-j1010dw": [
    "Brother MFC-J1010DW Driver & Setup Guide",
    [
      [
        "Official Brother driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USABrother Support & Downloads (US) — MFC-J1010DWOfficial model pagesupport.brother.com",
          "CanadaBrother Support & Downloads (Canada, English) — MFC-J1010DWOfficial model pagesupport.brother.com",
          "United KingdomBrother MFC-J1010DW — official United Kingdom driversOfficial model pagesupport.brother.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "On Windows, install Brother’s Full Driver & Software Package; on Mac, install what Brother lists for your macOS version plus Brother iPrint&Scan for scanning."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Open Brother’s MFC-J1010DW download page and choose Windows and your version.",
          "Download the Full Driver & Software Package and run it.",
          "Choose wireless or USB. Connect USB only at the prompt.",
          "Print a test page and run a Print Quality Check from the machine if colors look wrong."
        ]
      ]
    ]
  ],
  "guides--canon-printer-offline-windows-mac": [
    "Why Is My Canon Printer Offline on Windows or Mac?",
    [
      [
        "Quick Answer",
        [
          "Check the Canon network report for the correct Wi-Fi network and a usable local network address.",
          "Uncheck Use Printer Offline and clear stuck jobs in Windows.",
          "Restart your router, Canon printer, and computer, then print a test page."
        ]
      ],
      [
        "Why This Happens",
        [
          "A Canon printer goes offline when your computer and printer lose Wi-Fi contact, when Use Printer Offline is checked in Windows, or when your router gives the Canon printer a new IP address."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Check the network icon or wireless status using your specific Canon model’s control panel. Print its network configuration report to confirm which network it has joined and its IP address.",
          "Open Printers & scanners, choose your Canon and open its queue. Cancel only your own stalled jobs. If the Printer menu appears, clear Use Printer Offline and Pause Printing when selected.",
          "If you see names like Canon TS3500 series (Copy 1), test the queues to identify the working one. Cancel your own unwanted jobs; remove an old duplicate only after verifying that it is no longer needed.",
          "Open System Settings > Printers & Scanners, click your Canon printer, and open the queue to cancel stuck jobs and click Resume. If it stays offline, try adding a working entry with AirPrint if supported or the Canon driver. Remove the old entry only after checking that the replacement works."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Send a 1-page document from your computer and confirm the Canon printer wakes up and prints immediately."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-ts3522-tr4720-wifi-scan": [
    "Why Won’t My Canon TS3522 or TR4720 Connect to Wi-Fi or Scan?",
    [
      [
        "Quick Answer",
        [
          "Connect your Canon printer to a 2.4 GHz Wi-Fi network (not 5 GHz only).",
          "Use Easy Wireless Connect only if the PIXMA needs to join the router.",
          "Install the supported Canon scan utility for your computer, or Canon PRINT on your phone, and check local network access."
        ]
      ],
      [
        "Why This Happens",
        [
          "These PIXMA models require compatible 2.4 GHz wireless service. A VPN or local network restriction can also interfere with scanner discovery even after the printer has joined the router."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Hold the Wireless connect button on the TS3522 and release it when the Direct symbol flashes. Compare the display with the TS3500 series setup guide.",
          "On the TR4720, hold Menu/Wireless connect for about three seconds. Check the message on the display and continue in the setup app.",
          "Open the Canon PRINT app on your phone (with the setup permissions the app requests) or run the Canon setup installer on Windows/Mac. Select your 2.4 GHz Wi-Fi network and enter the password.",
          "If printing works but scanning fails, open Canon IJ Scan Utility, click Settings, and make sure your Canon printer with its network name is selected under Product Name—not an old USB entry."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Place a document on the scanner glass and run a test scan to PDF in Canon IJ Scan Utility or Canon PRINT."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-wireless-setup": [
    "How Do I Connect My Canon PIXMA to Wi-Fi?",
    [
      [
        "Quick answer",
        [
          "Start from Canon's official setup site and choose your exact PIXMA model.",
          "Use the Canon PRINT app or the computer setup to join your 2.4 GHz network.",
          "Print the network settings page to confirm the printer joined the right Wi-Fi."
        ]
      ],
      [
        "Before you start",
        [
          "Find the full model name on the front or top of the printer, for example PIXMA TS3522, TS6420a, TR4720 or G3260.",
          "Know your Wi-Fi name and password. Many PIXMA printers connect only to 2.4 GHz networks.",
          "Keep the printer near the router during setup."
        ]
      ],
      [
        "Method 1: Canon's setup site on a computer",
        [
          "On your computer, open Canon's official setup site (ij.start.canon), enter your model and download the setup file.",
          "Run it and choose Wireless LAN Connection when asked for the connection method.",
          "Follow the prompts. The software tells you which button to press on the printer for your model.",
          "When setup finishes, print a test page."
        ]
      ],
      [
        "Method 2: The Canon PRINT app on a phone",
        [
          "Install Canon PRINT from the App Store or Google Play, open it and choose to add a printer. The app finds PIXMA printers in setup mode and sends your Wi-Fi details to them. Allow only the device discovery permissions required by the official app on your device."
        ]
      ]
    ]
  ],
  "guides--canon-error-codes-b200-5100-5b00-e03-6000": [
    "What Do Canon Errors B200, 5100, 5B00, E03 and 6000 Mean?",
    [
      [
        "Quick Answer",
        [
          "Match the support code to the manual for the printer in front of you before opening any cover.",
          "For 5100, E03 or 6000, follow the specific cover, paper or carriage instructions shown for that model.",
          "For B200 or 5B00, stop printing and consult Canon’s service instructions."
        ]
      ],
      [
        "Why This Happens",
        [
          "A brief code on a small display can stand for more than one problem. The detailed number on a connected computer can tell you whether to check a cover, locate paper, inspect a cartridge carriage or contact Canon for service."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "For an open cover, close it normally. If paper is jammed, follow the model manual for the correct access point and direction. Avoid pulling from both ends. For 6000, follow the prescribed restart if applicable and request service if the error remains.",
          "Cancel the job and turn the printer off as the model instructions direct. Check the indicated access area for protective material, loose paper or an incorrectly secured ink supply. Do not touch the transparent strip behind the carriage; use Canon's model-specific instructions if contamination is suspected.",
          "When Canon identifies B200 as a service error, follow the shutdown and unplugging directions in the manual and contact Canon. Leave the cartridges and printhead in place.",
          "Error 5B00 means the internal sponge pad that catches cleaning ink has reached its safety limit. Do not tip the printer sideways, as ink can leak. Contact Canon support or a service center for pad replacement and counter reset."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "For a user-correctable error, wait for Ready and try a single test page. Do not test a service fault."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-ts6420a-photos-print-pink": [
    "Why Do Photos Look Pink on My Canon TS6420a?",
    [
      [
        "Quick Answer",
        [
          "Print a Nozzle Check pattern from the TS6420a Maintenance menu first.",
          "Check the combined color cartridge. The TS6420a has no individual cyan tank.",
          "If ink is sufficient but the pattern has gaps, follow Canon’s cleaning sequence and check the result after each stage."
        ]
      ],
      [
        "Why This Happens",
        [
          "When cyan is missing, magenta and yellow can leave a pink or reddish cast. Photo settings and the source image can also affect color, even with a complete nozzle check."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Put a sheet of plain Letter or A4 paper in the cassette. Press OK, select Maintenance, then Nozzle Check. Choose Yes and press OK to print the pattern.",
          "If cyan is missing or streaky while yellow and magenta look even, investigate cyan delivery before making color corrections.",
          "Check the indicated ink level. If the cartridge is new, follow Canon’s replacement instructions to verify that the shipping tape is off and the cartridge is secure. Leave the label, contacts and nozzles alone.",
          "Run regular Cleaning and check the pattern. If there is no improvement, repeat regular Cleaning and check again before considering Deep Cleaning. Follow the waiting period below."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a Nozzle Check to confirm solid Cyan, Magenta, and Yellow bars, then print a small 4 x 6 test photo."
        ]
      ]
    ]
  ],
  "guides--canon-scanner-not-working": [
    "Why Won’t My Canon PIXMA Scan on Windows or Mac?",
    [
      [
        "Quick answer",
        [
          "Make a copy from the printer panel to confirm the scanner works.",
          "In IJ Scan Utility, select your exact Canon model and network scanner.",
          "Reinstall the Canon scanner driver if the utility can't find the printer."
        ]
      ],
      [
        "Test the scanner first",
        [
          "Place a page on the glass and make a copy. If the copy is clear, the flatbed can read a page; focus next on the computer connection or scanning software."
        ]
      ],
      [
        "Select the scanner in IJ Scan Utility",
        [
          "Open IJ Scan Utility (Windows) or IJ Scan Utility Lite (Mac). Choose your model in the product list. On Windows, open Settings and use the network scanner selection to pick the Canon on your network; if it isn't listed, the computer can't see the printer."
        ]
      ],
      [
        "Check the network",
        [
          "Keep the computer and printer on the same Wi-Fi network, not a guest network.",
          "Print the printer's network settings page and note its IP address.",
          "If a VPN or firewall is in use, consult the software instructions or your network administrator about allowing trusted local scanner discovery."
        ]
      ]
    ]
  ],
  "guides--canon-printer-error-1300-paper-jam": [
    "How to Clear a Canon Paper Jam (Error 1300)",
    [
      [
        "What to check first",
        [
          "Stop the print job",
          "Follow the correct access opening",
          "Look for a remaining corner"
        ]
      ],
      [
        "Stop the print job",
        [
          "Cancel the job at the printer or in your computer queue. Remove loose paper from the feed tray. Turn off and disconnect the printer before reaching into approved access areas, unless the model's official jam procedure specifically instructs otherwise. Never put a hand into the path while the mechanism is moving."
        ]
      ],
      [
        "Follow the correct access opening",
        [
          "The easiest visible corner is not always the correct place to pull. Canon's exact-model manual shows the route for a sheet visible in the rear tray, output slot or inside the printer. If the instructions permit removal, hold the sheet with both hands and pull gently and evenly. Stop if resistance increases; avoid tearing paper around the rollers."
        ]
      ],
      [
        "Look for a remaining corner",
        [
          "Compare the removed sheet with a full sheet of the same size. Check accessible areas for torn paper or a folded edge. Do not force the print head carriage or touch the thin clear encoder strip. If something is stuck where the approved access doors do not reach, do not dismantle the machine."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-copy-wrong-size": [
    "Why Is My Canon PIXMA TR4720 Copying at the Wrong Size?",
    [
      [
        "Quick answer",
        [
          "Press COPY and read the ratio on the LCD. For a same-size copy, start at 100%.",
          "Use the Menu/Wireless connect button in Copy mode to check Enlarge/Reduce, Page size and Media type.",
          "For a document placed on the scanner glass, align its printed side down with the alignment mark. Remove any other sheets from the feeder.",
          "Test with a ruler mark on plain Letter paper. If direct copying is correct but a computer print is the wrong size, troubleshoot the application's page scaling instead."
        ]
      ],
      [
        "Which printers does this apply to?",
        [
          "These controls are documented in Canon's TR4700-series manual and apply to the North American PIXMA TR4720. Owners of another TR4700-series model such as the TR4722 should confirm their regional manual. Do not assume a TS3522 has the same menu: its panel and available copying features differ."
        ]
      ],
      [
        "1. Make a test copy before changing anything else",
        [
          "Take a piece of ordinary US Letter paper, 8.5 by 11 inches. Draw a straight four-inch horizontal line several inches away from the edge, and write the word TEST beside it. Load a second sheet of Letter paper in the printer. This homemade test avoids the uncertainty of copying a receipt whose original dimensions you do not know.",
          "Turn on the machine and press COPY. Lift the document cover and place your marked paper face down, lined up with the corner reference mark. Close the cover gently. Check the Copy standby display for the page size and percentage. Set one copy and choose Black. Wait until the copy has finished before moving the original.",
          "Put the two sheets side by side. If the original line is four inches but the copy is two inches, the image has been reduced by roughly half. If the length matches yet part of the lettering is missing, it is more likely a placement, scanning-area or page-boundary issue. If the entire sheet is skewed, examine how the paper is being fed rather than adjusting the ratio."
        ]
      ],
      [
        "2. Put magnification back to normal",
        [
          "The TR4720 allows several ways to set copy size. From Copy mode, press Menu/Wireless connect, use the left or right arrow to find Enlarge/Reduce, and confirm with OK. Use the arrows to choose the method.",
          "Choose Magnification when you want to specify the percentage yourself. For a normal duplicate, select 100 and confirm with OK. Canon permits a range from 25% to 400%. A 75% setting should turn that four-inch test line into a three-inch line; a 125% setting should make it about five inches, as long as there is enough room on the receiving sheet. If you want a quick restart from an accidental enlargement, pressing COPY resets the magnification to 100%.",
          "A preset ratio is useful for converting between standard paper sizes, but it is not the same as maintaining the physical size of the original. Fit to page calculates a ratio automatically and requires the original to be on the glass. Canon notes that automatic detection can misjudge some originals. For a small coupon or an irregularly shaped document, try a specific percentage instead."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-book-copy-dark-spine-frame-erase": [
    "How to Remove Dark Edges From Book Copies on a Canon TR4720",
    [
      [
        "Quick answer",
        [
          "Put the book on the scanner glass. Choose Special copy and then Frame erase copy from the TR4720 Copy menu.",
          "Check a single test copy for shadow near the spine and for missing print close to the edges.",
          "Compare with a loose, flat original if a dark mark persists. A defect in the same place on ordinary copies needs a different check."
        ]
      ],
      [
        "Identify which dark area you want to remove",
        [
          "Open the book to a typical page and look for a useful reference near each edge. It might be a page number at the bottom, a note in the outer margin or the first letters of a line near the binding. Those details help you judge the result. A copy that looks cleaner but drops the first word of each line is a poor trade.",
          "Use plain Letter paper for the sample if that is the size you normally copy onto. Make one ordinary copy if you do not already have an example. Keep the page and the printer settings the same for the frame-erase test. Comparing a different chapter, paper size or enlargement can make a change in the layout look like an improvement in shadow removal."
        ]
      ],
      [
        "Select Frame erase copy at the printer",
        [
          "Set the book face down on the platen, which is Canon's term for the flatbed glass. Position the page you want to capture within the scanning area. Support the weight of the book beside the printer if necessary. Let the binding open naturally. Forcing a stiff spine flat or pushing down on the scanner lid can damage the book or the equipment.",
          "Press COPY and then Menu/Wireless connect. Use the arrows to select Special copy and press OK. Select Frame erase copy and confirm with OK. Set the number of copies to one. Review the paper and other copy settings, then use Black or Color for the kind of copy you need. Canon specifies the glass for this mode. Leave the document feeder empty for the test."
        ]
      ],
      [
        "What to change if a faint frame remains",
        [
          "Compare the result with the ordinary sample under the same light. If the thick band is gone but a thin dark border remains, check whether bright light is falling across the open platen. Canon notes that working near a bright window or using a thin book can leave a faint frame. Shade the work area from direct daylight and make one more sample.",
          "A dark illustration, printed border or shaded footnote presents a harder case. The printer can interpret that content as shadow and trim part of it. Compare the references you picked before copying. If a map legend or margin note disappears, use an ordinary copy for that page. Choose the mode page by page when a book alternates between plain text and dark artwork."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-collate-multiple-copy-sets": [
    "How Do I Copy Pages in the Right Order on My Canon TR4720?",
    [
      [
        "Quick answer",
        [
          "For several copies of a paper packet, place the originals in the document feeder and enable Collate in the printer’s Copy menu.",
          "Test with three numbered originals and two copies. Each finished set should contain pages one, two and three.",
          "If the source is a PDF on your computer, select collated copies in the application that sends the print job."
        ]
      ],
      [
        "Make a small test packet before copying the whole stack",
        [
          "Take three sheets of plain paper and write a large number at the top of each one. Keep the originals single-sided for this test. Place them in reading order with the first page ready to feed first. Take staples, clips and sticky notes off the packet. Check that the edges separate freely. Two sheets traveling together can leave a page missing from every copy regardless of the sort setting.",
          "Load plain Letter paper for the output. Place your three originals face up in the automatic document feeder, then bring the feeder guides lightly against them. Canon specifies the feeder for collated copying on the TR4700 series. It lets the printer read a sequence of originals as one job. Placing pages on the glass and starting three separate copy jobs gives the printer three separate sets of instructions."
        ]
      ],
      [
        "Turn on Collate at the TR4720 control panel",
        [
          "Press COPY. Press Menu/Wireless connect to reach the copy settings. Use the left or right arrow to find Collate and press OK. Select ON and confirm with OK. Set the copy count to two. Use Black or Color to begin the job. Leave the originals in place until the feeder finishes and give the machine time to produce both sets.",
          "Separate the finished sheets into two packets of three. Orient each packet as you would hand it to a reader, then turn the pages. A complete packet contains all three numbers in sequence. Seeing the last page on top of a face-up or reversed stack can be confusing. Look through the set before changing the order of the original pages."
        ]
      ],
      [
        "If one page is missing or both sets are backward",
        [
          "Compare the first packet with the second. If both skip the same number, make just one copy of the originals and watch the feeder. A page still in the feeder or two originals stuck together point to a feeding issue. Flatten creases and try fresh paper for the numbered test. Handle delicate originals separately if they are unsuitable for a document feeder.",
          "If every number appears but each packet runs backward when read, look at which original entered first. Reassemble the originals in the intended reading order and repeat the two-copy test. If you get three sets instead of two, inspect the copy count before pressing Start. Collate changes how a given number of copies are grouped and does not set that number for you."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-2-on-1-copy-second-page-blank": [
    "How to Copy Two Pages Onto One Sheet on a Canon TR4720",
    [
      [
        "Quick answer",
        [
          "Choose 2-on-1 copy in the Special copy menu to fit two originals on the same face of a sheet.",
          "When using the glass, replace the first original with the second and press OK at the prompt. Starting the print too early leaves the second position empty.",
          "With two loose, single-sided originals, use the feeder and let the printer scan both sheets in sequence."
        ]
      ],
      [
        "Set up a copy you can read at a glance",
        [
          "Use two ordinary sheets for the first attempt. Mark one with a large A and an arrow pointing to the top. Mark the other with B and the same arrow. Load plain Letter paper for the output. These marks answer three questions in one pass. You can tell whether both pages were captured, whether you fed them in the intended order and whether either page was upside down.",
          "Press COPY on the printer, then press Menu/Wireless connect. Choose Special copy, press OK, choose 2-on-1 copy and press OK again. If the screen asks for a page size or media type, select a supported combination matching the paper you loaded. Set the number of copies to one for this test. Setting it to two asks for a second copy of the finished layout."
        ]
      ],
      [
        "Use the glass for a bound page or a two-sided original",
        [
          "Place the first page face down against the platen alignment mark. Lower the lid gently and press Black or Color to start. Wait until the panel asks about another original. Lift the lid, remove the first page and place the second page at the same mark. If you are copying both sides of a single original, turn it over now and check the position of its top edge.",
          "Press OK when the second side is in position. Canon assigns a different action to the Black and Color buttons at the next-page prompt. They tell the machine to begin printing with what it has already scanned. That distinction explains a common result: one reduced page and a blank half, even though the second sheet was sitting on the glass when the paper came out."
        ]
      ],
      [
        "Use the document feeder for two separate sheets",
        [
          "Remove anything left on the glass. Put the two single-sided originals in the feeder with the reading faces up and adjust the guides until they touch the edges lightly. Use clean sheets without staples or attached notes. Start the 2-on-1 job. The TR4720 advances to the next feeder sheet automatically, so you can leave the stack in place while it scans.",
          "Check the letters on the finished sheet. If only A appears and sheet B is still in the feeder, check whether the guides trapped it or the sheets stuck together. Separate them and try the same pair once. If both passed through but the second image is blank, inspect the back of B. A sheet loaded face down can travel normally while the scanner reads its blank side."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-fax-wont-send-busy-no-signal": [
    "Why Won’t My Canon TR4720 Send a Fax?",
    [
      [
        "Quick answer",
        [
          "For a busy or no-dial-tone error, confirm the phone line is connected to the designated fax jack, the line is free, and the receiving number is correct. Test with one nonconfidential page before changing fax settings."
        ]
      ],
      [
        "Read the message before changing settings",
        [
          "Printer messageMost useful next checkLine is busyCheck whether an attached phone is in useNo tone detectedCheck the fax line connection and telephone serviceBusy/no signalVerify the destination number and availability of the receiving faxFax saved in memoryCheck what is held in memory and whether a transmission is waiting",
          "Write down the precise message. It is more helpful than repeatedly pressing Send."
        ]
      ],
      [
        "1. Check the telephone connection",
        [
          "Locate the printer's telephone-line jack, which is different from the jack intended for an external telephone. Compare it with Canon's connection diagram for the TR4700 series. Reconnect the telephone cord to the designated telephone-line jack and the working telephone wall jack or supported telephone adapter.",
          "If the printer shares a telephone line, ensure another handset or device is not using it. If the fax previously worked and stopped after changing from traditional telephone service to a cable or fiber modem, ask the service provider whether its telephone adapter supports fax transmission. Wi-Fi-only internet access does not automatically supply an analog fax line.",
          "Avoid opening the printer or modifying telephone wiring."
        ]
      ],
      [
        "2. Confirm the recipient can receive faxes",
        [
          "Check every digit of the number against the recipient's published fax number. Ask the recipient to confirm that its fax is on, ready and available. If the number is busy, wait before retrying. Don't repeatedly resend a sensitive document without knowing whether the earlier transmission succeeded.",
          "Some office telephone systems require a dialing prefix or pause. Use the recipient or telephone service provider's confirmed instructions, not guessed access codes. For international faxing, confirm the dialing format first."
        ]
      ]
    ]
  ],
  "guides--canon-printer-error-5200": [
    "What Should I Do if My Canon Printer Shows Error 5200?",
    [
      [
        "What to check first",
        [
          "Identify the model and error context",
          "Inspect the ink supply appropriately",
          "Restart only as the model directs"
        ]
      ],
      [
        "Identify the model and error context",
        [
          "Write down the model printed on the front or label, and whether the error arrived after refilling, a long print job, or startup. Check Canon's error table for that model. If the warning says 5200, do not confuse it with 5100, which is a separate code, or 5B00."
        ]
      ],
      [
        "Inspect the ink supply appropriately",
        [
          "For MegaTank models with visible levels, compare every tank with the minimum mark before attempting any maintenance. If one is low, refill only with the bottle and method specified for your model. For cartridge-based PIXMA models, check the actual cartridge status and installation. Do not open a sealed head assembly or force an ink supply."
        ]
      ],
      [
        "Restart only as the model directs",
        [
          "When the printer is no longer working on an update or maintenance cycle, cancel the queued job and switch it off. Check Canon's instructions for 5200 before disconnecting and reconnecting power or using a maintenance function. Some models have additional steps involving ink levels; those are not universal reset instructions."
        ]
      ]
    ]
  ],
  "guides--canon-printer-error-1700-ink-absorber": [
    "What Does Canon Ink Absorber Error 1700 or 1701 Mean?",
    [
      [
        "What to check first",
        [
          "Understand why the warning exists",
          "Confirm whether printing can continue",
          "Check if the model has a user-replaceable part"
        ]
      ],
      [
        "Understand why the warning exists",
        [
          "Inkjet maintenance sends small amounts of ink into a waste-ink collection system. The absorber or supported maintenance container has a finite capacity. The warning is about that collection system; it does not mean that the cartridges are necessarily empty or that your current document is corrupt."
        ]
      ],
      [
        "Confirm whether printing can continue",
        [
          "Note the complete code and message. On a model whose instructions explicitly allow temporary printing with a near-full warning, follow the panel's supported acknowledgement procedure. Do not override a message that specifies end of service life or says printing has stopped. Plan for maintenance before an important deadline."
        ]
      ],
      [
        "Check if the model has a user-replaceable part",
        [
          "Some printers have maintenance cartridges that the owner can replace; other PIXMA models require service to handle the internal absorber. They may look similar from the outside. Search Canon's manual by model number and look for the exact part and replacement procedure, rather than purchasing a generic absorber or service reset utility."
        ]
      ]
    ]
  ],
  "guides--canon-printer-printing-blank-pages": [
    "Why Is My Canon Printer Printing Blank Pages?",
    [
      [
        "What to check first",
        [
          "Print a nozzle check from maintenance",
          "Inspect the cartridge or tank correctly",
          "Use maintenance carefully"
        ]
      ],
      [
        "Print a nozzle check from maintenance",
        [
          "Use the exact model's maintenance controls to print a nozzle check. On an all-in-one, make a copy of a sheet with large dark text as well. If the nozzle pattern and copy are blank, concentrate on the ink and print head path. If the pattern is complete, move to the file and printer settings."
        ]
      ],
      [
        "Inspect the cartridge or tank correctly",
        [
          "For a FINE cartridge model, check the correct cartridge code and whether a recently installed cartridge has its designated shipping tape removed. For a MegaTank model, confirm all visible ink levels are above the indicated minimum and ink was filled according to instructions. Do not take apart the head or use a syringe."
        ]
      ],
      [
        "Use maintenance carefully",
        [
          "If the nozzle pattern has gaps, follow your model's ordinary cleaning function and print a new pattern afterward. A completely blank result may need a different model-specific action, especially after first filling ink tanks. Deep cleaning consumes significantly more ink; use it only when the manual recommends it and required ink levels are satisfied."
        ]
      ]
    ]
  ],
  "guides--canon-printer-nozzle-check-missing-lines": [
    "Why Are Lines Missing From My Canon PIXMA Nozzle Check?",
    [
      [
        "What to check first",
        [
          "Print and keep the first pattern",
          "Distinguish missing ink from misalignment",
          "Check the ink before cleaning"
        ]
      ],
      [
        "Print and keep the first pattern",
        [
          "Load supported plain paper and select Nozzle Check under your Canon model's maintenance controls. Some models use the installed Canon utility. Keep the paper, write the date on the back, and compare all black and color sections with the example in the model's manual. Look for gaps, missing groups, or a completely absent color."
        ]
      ],
      [
        "Distinguish missing ink from misalignment",
        [
          "A nozzle problem often leaves gaps in a repeated pattern or an absent block. If all lines are present but straight lines appear doubled or stepped, print head alignment or paper feed may be more appropriate. Do not use a cleaning cycle to fix an alignment issue without evidence of missing nozzles."
        ]
      ],
      [
        "Check the ink before cleaning",
        [
          "Confirm cartridges or tanks have usable ink. On a tank printer, judge the visible levels according to the minimum mark. If the printer was stored for a long time, use the manufacturer maintenance routine. Do not introduce liquids into the print head or soak cartridges based on unofficial videos."
        ]
      ]
    ]
  ],
  "guides--canon-printer-error-1000-out-of-paper": [
    "Why Does My Canon Printer Show Error 1000 With a Full Tray?",
    [
      [
        "What to check first",
        [
          "Check which tray the job expects",
          "Prepare a small stack",
          "Make the paper settings agree"
        ]
      ],
      [
        "Check which tray the job expects",
        [
          "Read the panel message and open the print dialog. Confirm the selected paper source matches the tray you loaded. A PIXMA with a cassette and rear tray may reserve certain paper types or sizes for one source. Avoid choosing automatic feed if you are testing which tray is failing."
        ]
      ],
      [
        "Prepare a small stack",
        [
          "Remove the stack and select five clean sheets of a supported plain-paper size. Check for curled corners, humidity or pages stuck together. Tap the edges on a flat surface to square them. Load them precisely as illustrated in the manual, and keep below the tray limit mark."
        ]
      ],
      [
        "Make the paper settings agree",
        [
          "Use the same size and media type in the printer's paper registration and computer dialog where the model requires both. US Letter and A4 look similar but are not identical. A printer may stop while waiting for a size different from the one you intended. Confirm the settings before retrying."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-cartridge-error-1401-168a": [
    "How Do I Fix Canon PIXMA Cartridge Error 1401 or 168A?",
    [
      [
        "What to check first",
        [
          "Locate the printer's exact cartridge requirement",
          "Use the approved access position",
          "Inspect the new cartridge"
        ]
      ],
      [
        "Locate the printer's exact cartridge requirement",
        [
          "Find the model and cartridge number in the setup instructions, including any regional distinction. The cartridge must be physically and electronically suitable for the printer. A package marked compatible with a similar family does not automatically fit a different region or model."
        ]
      ],
      [
        "Use the approved access position",
        [
          "Turn on the printer if the model's replacement procedure requires it, open the cartridge access cover and wait for the holder to stop. Never push the holder manually. Remove the cartridge using the latch or lever shown in the guide. If it does not release, check the instructions before applying pressure."
        ]
      ],
      [
        "Inspect the new cartridge",
        [
          "Confirm that the designated protective shipping tape was removed and nothing covers the contact points or ink outlet. Avoid touching the contacts or print nozzles. Compare the cartridge label to the slot markings, then place it in the correct slot and close the latch as instructed. Verify that both required cartridges are installed where the model needs them."
        ]
      ]
    ]
  ],
  "guides--canon-printer-driver-not-installing": [
    "Why Won’t My Canon Printer Driver Install on Windows or Mac?",
    [
      [
        "What to check first",
        [
          "Confirm the exact printer and operating system",
          "Start with the connection the installer expects",
          "Remove only the failed queue if necessary"
        ]
      ],
      [
        "Confirm the exact printer and operating system",
        [
          "Write down the full model and your Windows or macOS version. On Windows, check system architecture when a software package asks for it. For macOS, determine whether the model uses AirPrint or a supported manufacturer driver. Download only from Canon's official country support site or the model's official setup portal."
        ]
      ],
      [
        "Start with the connection the installer expects",
        [
          "If using USB, follow the installer instructions on when to connect the cable. Some packages require you to wait for a prompt. Use a known working data cable and a direct computer port if possible. For Wi-Fi setup, make sure the printer and computer can communicate over the intended local network before expecting automatic discovery."
        ]
      ],
      [
        "Remove only the failed queue if necessary",
        [
          "Open the system printer list and note whether the installer created a partial or duplicate entry. If a working queue already exists, do not delete it. Remove the clearly failed entry when appropriate and restart the computer after saving your work. Run the official installer again with the matching model and operating system."
        ]
      ]
    ]
  ],
  "guides--canon-printer-not-printing-from-phone": [
    "Why Can’t I Print From My Phone to My Canon Printer?",
    [
      [
        "What to check first",
        [
          "Check whether the phone can reach the printer",
          "Choose a supported mobile printing method",
          "Check permissions and visibility"
        ]
      ],
      [
        "Check whether the phone can reach the printer",
        [
          "Confirm that the printer is on its intended Wi-Fi network and the phone is connected to the same accessible network. A guest network or isolated office network can prevent two devices from discovering each other. If you are using the printer's direct wireless feature, the phone needs to join that connection instead, using its current instructions."
        ]
      ],
      [
        "Choose a supported mobile printing method",
        [
          "Canon offers mobile printing functions for compatible devices, and some models also support native iPhone or Android print services. Check your exact model before installing an app. Use the official app store and Canon's own model support information rather than generic download sites."
        ]
      ],
      [
        "Check permissions and visibility",
        [
          "If the printing app cannot see the printer, review its relevant local-network or nearby-device permission in the phone settings, where available. Enable access only for the trusted printing app as necessary. Close and reopen the app, and look for the actual Canon model. If there are similar printer names, choose the intended one."
        ]
      ]
    ]
  ],
  "guides--canon-printer-horizontal-lines-banding": [
    "Why Is My Canon PIXMA Printing Horizontal Lines?",
    [
      [
        "What to check first",
        [
          "Compare a photo and nozzle pattern",
          "Check the direction and type of lines",
          "Select the correct media and quality"
        ]
      ],
      [
        "Compare a photo and nozzle pattern",
        [
          "Print the model's nozzle check on suitable plain paper. If rows or color groups are missing, follow the model's normal print head cleaning sequence and retest. If the pattern is complete, do not keep cleaning to solve a problem that may be related to alignment or media settings."
        ]
      ],
      [
        "Check the direction and type of lines",
        [
          "Lay the sheet in the direction it fed through the machine. Note whether the bands are pale, dark, regularly spaced, or only present in one color. If text edges are doubled or straight lines have a staircase effect, the print head may need alignment rather than cleaning. If bands appear at regular intervals, look at paper feed and media choice too."
        ]
      ],
      [
        "Select the correct media and quality",
        [
          "In the print dialog, select the actual paper type and feed source. A plain-paper setting on glossy photo paper, or the reverse, can cause undesirable ink placement. Use fresh, supported media, load the correct printable side, and choose the standard or higher-quality preset appropriate for the test."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-id-card-copy-both-sides": [
    "How to Copy Both Sides of an ID Card on a Canon TR4720",
    [
      [
        "Quick answer",
        [
          "Choose ID card copy from the TR4720's Special copy menu. The printer needs two separate scans before it can place both faces on one sheet.",
          "Use the flatbed and leave at least 2 mm between the card and the indicated glass edges. Keep a rigid card out of the automatic document feeder.",
          "Wait for the second prompt before flipping the card. Confirm with OK after each placement, then collect both the original and the finished sheet."
        ]
      ],
      [
        "Decide which result you need",
        [
          "For a paper copy with the front and back next to each other on one side of a sheet, use the copier controls. Ordinary copying captures the side that's against the glass when you press Start. Automatic two-sided printing is a different operation: it can put information on the reverse of a sheet, which is inconvenient when a form asks for both faces on the same page.",
          "Practice with a blank membership card or another unimportant card of similar size. Mark the front and back of a paper mock-up if you prefer. Use that to confirm placement before putting personal information through a shared printer. A successful test should give you one sheet with two different, readable images and a clear gap between them. Counting sheets alone won't catch an accidental second scan of the front."
        ]
      ],
      [
        "Select ID card copy on the TR4720",
        [
          "Turn on the PIXMA and load fresh plain paper in the size you'll actually use. Letter is a convenient choice for a North American form. Press COPY, then the Menu/Wireless connect button to open the copy menu. Use the arrows to find Special copy, press OK, choose ID card copy, and confirm. Look for those words on the display before you put the card down.",
          "If the printer asks you to choose paper size or media type, select a supported combination that matches the tray contents. That prompt can appear when settings from a previous job are incompatible with this copy mode. Set the number of copies to one for the first attempt. Press Black or Color according to the copy you need, then follow the placement prompt."
        ]
      ],
      [
        "Scan the two faces without losing the first",
        [
          "Lay the card front down on the glass in the area pictured in Canon's instructions. Leave the small clearance shown in the diagram instead of pushing the plastic hard against the corner. Lower the cover gently and press OK. Let the first scan finish. Keep the paper in the tray and watch the printer display; an empty output tray at this stage is normal.",
          "When the screen calls for the other face, lift the cover and turn the card over. Keep the back face down and the same clearance from the edges. Check the orientation of any writing before you close the cover. Press OK to capture the second face. The printer can now produce the combined sheet. Pick up the original before walking away, especially when using a printer in a shared office."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-ts3522-usb-setup-windows-11": [
    "How to Set Up a Canon TS3522 With a USB Cable on Windows 11",
    [
      [
        "Quick Answer",
        [
          "Unplug the USB cable before starting the Canon driver installer.",
          "Use a standard USB-A to USB-B printer cable plugged straight into the back of the TS3522 and your PC.",
          "Plug the cable in only when the Canon installer asks for it."
        ]
      ],
      [
        "Why This Happens",
        [
          "Canon USB setup on Windows 11 often stalls at 'Printer Connection' if you plug the USB cable in before running Canon's installer, or if you use a loose USB hub instead of a direct port."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "If you already plugged in the USB cable, unplug it from your Windows 11 PC. Open Settings > Bluetooth & devices > Printers & scanners and remove only an incomplete entry from this failed setup, keeping any working wireless printer.",
          "Look at the rear of the Canon TS3522 for the square USB-B port. Make sure you have a proper USB-A to USB-B printer cable (usually not included in the box).",
          "Go to Canon's official support page for PIXMA TS3522 and download the Master Setup or MP Drivers for Windows 11.",
          "Start the installer, choose USB Connection, and wait until the screen says Connect the printer. Now turn on the printer and plug the USB cable directly into a PC USB port (avoid hubs)."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a Windows Test Page from Printer Properties and run a 1-page test scan in Canon IJ Scan Utility."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-ts3522-paper-size-error-after-photo": [
    "How to Fix a Paper Size Error on a Canon TS3522 After Photo Printing",
    [
      [
        "Quick Answer",
        [
          "Reload Letter or A4 plain paper in the rear tray and adjust the paper guide.",
          "Change the paper size setting on the TS3522 control panel back to Letter or A4.",
          "Set your computer or phone print screen back to Plain Paper and Letter or A4."
        ]
      ],
      [
        "Why This Happens",
        [
          "The rear tray can still be registered for 4 by 6 photo paper when you load ordinary sheets. The app may also remember the previous photo size. A mismatch can interrupt the next job."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Remove any remaining 4 x 6 photo sheets. Load flat Letter (8.5 x 11 in) or A4 plain paper in the rear tray and slide the paper guide against the edge.",
          "With any incorrect job canceled, press Paper Select until the screen shows LTR for Letter or A4 for the corresponding stack. Press OK to register the size.",
          "If a mismatch appears, press Stop to cancel the incorrect request. Check the print queue for any remaining copies before you send a corrected document.",
          "In your computer or phone print window, change Paper Size from 4 x 6 back to Letter or A4, and change Media Type from Glossy Photo Paper to Plain Paper."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print one Letter or A4 page and confirm the TS3522 feeds it smoothly without blinking."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-printhead-error": [
    "What Does Canon PIXMA Printhead Error 1401 or 1403 Mean?",
    [
      [
        "Quick Answer",
        [
          "Check the exact support code on your printer or computer (such as 1401, 1403, or 1687).",
          "Look up that code in the manual for your exact PIXMA series before opening the printer.",
          "Follow the installation or service instructions for that model. Leave electrical contacts and nozzles untouched."
        ]
      ],
      [
        "Why This Happens",
        [
          "The printer can report an installation problem when a required cartridge is missing or incorrectly seated. Some print head codes indicate possible damage and need service."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "The TS3522 and TS6420a each use two FINE cartridges with integrated print heads. A MegaTank printer such as the G3260 uses a different ink supply system. Check which design your printer has.",
          "Use the illustrated procedure for your exact model. If directed to install a cartridge, wait until the holder is still in the replacement position and use the specified slot and lock.",
          "Handle a FINE cartridge by its plastic sides. Avoid wiping or touching the electrical contacts, nozzles or the inside of the carriage. Leave a damaged part for professional inspection.",
          "If Canon specifies a restart, use the power button as directed. If the code calls for service, stop here and arrange help."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm the error clears and the Nozzle Check pattern prints cleanly."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-ts6420a-auto-duplex-unavailable": [
    "Why Can’t I Select Two-Sided Printing on My Canon TS6420a?",
    [
      [
        "Quick answer",
        [
          "Load plain Letter paper and select Letter and Plain Paper in the print dialog. A photo preset can keep duplex unavailable even after you reload the tray.",
          "On Windows, choose a normal page layout, then enable both Duplex Printing and Automatic in Canon’s Page Setup tab.",
          "On a Mac, check the selected printer, paper size and media type before turning on Two-Sided. Test with two different pages in the same document."
        ]
      ],
      [
        "Prepare a two-page test on plain Letter paper",
        [
          "Load ordinary plain Letter paper. If the printer asks you to register the paper, match the size and type to what is in the tray. Open a document containing two pages and put a different word at the top of each. Check that print preview actually shows two pages. Asking for two copies of a one-page file can produce two separate sheets and makes a poor duplex test.",
          "For this model, Canon lists Letter, A5, A4 and B5 for automatic two-sided printing. Legal and small photo sizes fall outside that list. If your original document was created for Legal paper, changing only the stack in the printer leaves a mismatch. Make a separate Letter-size test document first. You can decide how to resize the original after you have established that the duplex mechanism works."
        ]
      ],
      [
        "Windows 11 and 10: clear the photo settings that disable duplex",
        [
          "From the application, open Print, select the TS6420a and open Printer Properties or Preferences. In the Canon driver, look on the Main tab for Media Type and choose Plain Paper. This setting describes the paper actually loaded. Choosing Plain Paper while feeding glossy stock would give the printer misleading instructions, so switch the paper as well for this test.",
          "Open Page Setup and choose Letter for Page Size. Check Page Layout. Borderless, Tiling/Poster and Booklet each disable the normal Duplex Printing control on this driver. Choose a normal layout, then select Duplex Printing and enable Automatic. For a portrait document that opens like a book, choose the stapling side along the left edge. Confirm the settings and return to the application.",
          "If the driver window looks different, check the printer name at the top. Two queues with similar names can present different controls. Make sure the selected queue points to the Canon you are testing. If duplex works from a PDF reader but disappears in one other program, compare that program’s paper preset and layout before changing any system-wide defaults."
        ]
      ],
      [
        "macOS: check the printer and the saved preset",
        [
          "Open the two-page document in Preview and choose Print. Select the TS6420a, expand the print options if needed and choose US Letter. Review Media & Quality for the paper type when the queue exposes that control. Set it for plain paper and enable Two-Sided or Double-Sided. The wording and position can vary with the macOS version and the application.",
          "If selecting a favorite preset makes two-sided printing disappear again, switch back to the default settings. Reapply Letter, plain paper and duplex in that order. Print the test before saving a new preset. Give the working preset a recognizable name, such as Letter reports, so it is easy to distinguish from the settings you use for borderless photos."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-g3260-rear-tray-not-feeding": [
    "Why Won’t My Canon G3260 Feed Paper From the Rear Tray?",
    [
      [
        "Quick Answer",
        [
          "Load 15 to 20 flat sheets of plain paper and slide the paper guides snug against the stack.",
          "Run the built-in Roller Cleaning routine from the G3260 Maintenance menu.",
          "Turn the printer off and unplug it before any manual cleaning or inspection."
        ]
      ],
      [
        "Why This Happens",
        [
          "The Canon G3260 rear tray fails to feed paper when the paper stack is curled or too thick, when the paper guide is loose, or when dust builds up on the rear feed rollers."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Remove old paper, fan 15 flat sheets of Letter or A4 plain paper, and load them into the rear tray with the print side facing you. Slide the left and right guides to touch the edges.",
          "On the G3260 screen, press the Setup button, go to Maintenance > Roller Cleaning, and press OK. Follow the prompt to clean the rollers without paper first, then with three sheets of Letter or A4 plain paper after the rollers stop.",
          "Turn off and unplug the printer. Shine a flashlight down into the rear tray slot to make sure a pen cap, paper clip, or torn paper corner did not fall inside.",
          "If cleaning fails, turn off the printer and unplug it. Consult the G3060 series manual diagram for the G3260. Using a water-moistened cloth wrung out thoroughly, wipe the indicated rollers through more than two full rotations. Keep fingers off the roller surfaces. If unsure, skip this step and contact Canon. Once dry, reconnect the printer and repeat the built-in cleaning cycle."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a 3-page plain document and confirm each sheet feeds smoothly without clicking or skipping."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-tr4720-scan-photo-flatbed-or-feeder": [
    "Should I Use the Glass or Feeder to Scan on My Canon TR4720?",
    [
      [
        "Quick Answer",
        [
          "Use the Flatbed Glass for photos, thick paper, receipts, IDs, and book pages.",
          "Use the top feeder for suitable plain Letter, A4 or Legal sheets of the same size and weight. Remove all staples and clips.",
          "Load ADF pages face-up with the top edge going in first; load flatbed pages face-down."
        ]
      ],
      [
        "Why This Happens",
        [
          "Using the wrong scanner area or loading pages face-down in the top feeder causes blank scans, jammed photos, or pages saved in the wrong order."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Place delicate originals face-down on the platen. Follow the placement diagram for your scan mode, since automatic photo detection can require space around the edges.",
          "Use the top feeder for multi-page reports or forms on standard plain paper. Always remove staples and paper clips first so they do not scratch the scanner.",
          "Place your stack of plain pages face-up in the top feeder tray, with the top of page 1 facing up and sliding in first. Adjust the side guides snug against the paper.",
          "Choose the correct physical source in the scanning software if the setting is available. Platen means the glass and ADF means the top document feeder."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open the saved PDF to verify all pages are right-side up, sharp, and in the correct order."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-prints-from-wrong-tray": [
    "Why Does My Canon PIXMA Use the Wrong Paper Tray?",
    [
      [
        "Quick Answer",
        [
          "Select a paper source that supports your sheet size and material in the print dialog.",
          "Choose the media type that matches the package, including the correct finish for photo paper.",
          "Confirm the paper size registered on the printer screen matches each tray."
        ]
      ],
      [
        "Why This Happens",
        [
          "Two-tray Canon PIXMA printers choose between the Rear Tray and Front Cassette based on the Paper Source and Media Type settings in your print job."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Check the supported papers for each tray in your manual. On many two-tray PIXMA printers, the cassette takes ordinary plain paper and the rear tray supports additional sizes and finishes.",
          "Look for Paper Source or Paper Feed in the print settings. If your driver offers a choice, select the intended source for this job.",
          "A photo file can be printed on different kinds of paper. Choose the media type for the actual sheet so the printer can offer compatible sources.",
          "If your model registers paper by tray, check each entry against the stack actually loaded in that tray."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Watch the printer pull the paper from your chosen tray and print cleanly."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-borderless-photo-cuts-off-edges": [
    "Why Does My Canon PIXMA Cut Off the Edges of Borderless Photos?",
    [
      [
        "Quick Answer",
        [
          "If your Canon driver offers an Amount of Extension setting, reduce it slightly and check a proof.",
          "Match your photo's shape (aspect ratio) to the paper size (for example, 4:6 for 4 x 6 paper).",
          "Turn off Borderless Printing if keeping every edge detail matters more than edge-to-edge ink."
        ]
      ],
      [
        "Why This Happens",
        [
          "Borderless printing slightly zooms the image past the edges of the paper so no white border remains. If faces or text are near the edge of your photo, that zoom crops them off."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "To print ink all the way to the paper edge without white lines, the printer enlarges the photo slightly past the sheet borders.",
          "In a compatible Canon Windows driver, look under Page Setup for Borderless Printing. If Amount of Extension is available, move the slider a little toward the minimum.",
          "Phone photos are often tall (16:9 or 4:3), which does not match 4 x 6 paper. Use your phone or computer photo editor to crop to 4:6 before printing so you control what stays in frame.",
          "When important detail reaches the edge, turn off borderless printing and choose a setting that fits the entire image inside the printable area."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Check the printed photo to confirm faces and edges are complete and well-framed."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-copy-too-dark": [
    "Why Are Copies So Dark on My Canon PIXMA?",
    [
      [
        "Quick Answer",
        [
          "Compare a computer print with a copy to see where the extra darkness appears.",
          "Lower the Copy Intensity / Density setting on the Canon control panel.",
          "Clean the scanner glass and white underside of the lid with a soft lint-free cloth."
        ]
      ],
      [
        "Why This Happens",
        [
          "The original paper, copy intensity, scanner glass and shadows around a thick document can all affect a copy even when normal prints look good."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print a familiar page from your computer. If it looks normal, try the same original on the scanner glass before changing the ink supplies.",
          "If your PIXMA offers an intensity control, note the current value and move one step toward a lighter copy. The available settings depend on the model.",
          "Follow the shutdown instructions in the model’s cleaning guide. Gently wipe the glass and white backing using a clean, soft, dry lint-free cloth. Keep household glass cleaners away from the machine.",
          "A raised book spine can cast a dark shadow. Reposition the book within the supported limits and let the cover rest naturally. Never force the lid or press the book into the glass."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Compare the new copy side-by-side with the original document to confirm clear contrast and bright white areas."
        ]
      ]
    ]
  ],
  "guides--canon-printer-prints-photo-on-wrong-side": [
    "Which Side of Photo Paper Faces Up in My Canon Printer?",
    [
      [
        "Quick Answer",
        [
          "On models such as the PIXMA TS6420a, load supported photo paper with the printable side facing up in the rear tray.",
          "Do not load photo paper in a front cassette unless the exact model supports it. The TS6420a cassette accepts specified plain-paper sizes only.",
          "Test the chosen feed path with a pencil mark on ordinary paper first."
        ]
      ],
      [
        "Why This Happens",
        [
          "Most single-sided glossy inkjet paper takes ink on the coated face. If loaded upside down, the ink sits wet on the dull back side and smears immediately."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Draw a small X on one side of a sheet of plain paper. Load it in the same supported tray you intend to use, noting which way the X faces, and print one line of text.",
          "Look at where the text landed. That demonstrates the print face for that particular tray and feed setting.",
          "Hold your glossy photo paper by the edges. Place the printable coated side on the face identified by the model manual and your proof. Use the rear tray if that is the specified source.",
          "In your print dialog, select Glossy Photo Paper so the printer lays down the right amount of ink and feeds slowly."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print one 4 x 6 photo and check that the image is sharp, dry, and on the glossy side."
        ]
      ]
    ]
  ],
  "guides--canon-scan-file-too-large-email": [
    "How Do I Make a Canon PDF Scan Small Enough to Email?",
    [
      [
        "Quick Answer",
        [
          "Try 150 or 200 dpi for ordinary large text when the recipient allows it. Check a preview for fine details.",
          "Switch Color Mode from Color to Grayscale or Black and White for forms without color photos.",
          "Compare PDF compression settings in Canon IJ Scan Utility if your version offers them."
        ]
      ],
      [
        "Why This Happens",
        [
          "A high-resolution color scan can preserve more detail than a basic text form needs. Page count, photographs and compression all affect the final attachment size."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "In Canon IJ Scan Utility, open Settings and choose Document Scan. Try an available lower resolution on a sample page, then inspect the smallest characters and any faint writing.",
          "If your form has only black text and signatures, change Color Mode to Grayscale. This may reduce file size without sacrificing readable text.",
          "If your version offers a PDF compression level, try High on a copy of the document and compare it with the standard setting.",
          "Check the size of the finished file in File Explorer on Windows or Finder on a Mac. Compare it with the recipient’s limit and the limit for your own email service."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Check that the file fits the allowed size and that the smallest required text remains readable after compression."
        ]
      ]
    ]
  ],
  "guides--canon-scanner-lines-on-copies": [
    "Why Are There Lines on My Canon Copies and Scans?",
    [
      [
        "Quick Answer",
        [
          "Compare a scan from the Flatbed Glass with a scan from the Top Feeder (ADF).",
          "If only feeder scans have a line, check the feeder glass shown in your model manual.",
          "If computer prints show the line too, check print quality before cleaning."
        ]
      ],
      [
        "Why This Happens",
        [
          "A straight vertical line that appears only in feeder scans is often caused by a speck of ink, dried correction fluid, or dust on the feeder glass. A line on ordinary computer prints may have another cause."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print a normal text document from your computer first. A clean computer print gives you a reason to check how the original is being scanned.",
          "Make one copy from the main Flatbed Glass and one copy through the Top Feeder (ADF). If only the ADF copy has a vertical streak, inspect the narrow feeder glass.",
          "Follow the manual’s shutdown and unplugging directions first. On a fax model, protect any stored faxes before unplugging. Locate the feeder glass using the manual diagram and gently wipe it with a clean, dry, lint-free cloth.",
          "Check the glass from an angle without touching it. A tiny dot of dried white-out or sticker glue from a paper edge can cause a full-page line."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Run a blank white sheet or a clean document through the ADF and confirm the vertical line is completely gone."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-received-fax-in-memory": [
    "How to Print a Fax Stored in Memory on a Canon TR4720",
    [
      [
        "Quick answer",
        [
          "Keep the printer powered on while you locate the received document.",
          "Check the screen for an ink, paper, or output problem. Fixing it may release a stored fax automatically.",
          "From the fax menu, open Memory reference. Match the transaction before printing or deleting anything."
        ]
      ],
      [
        "Start at the printer, even if you normally print from a laptop",
        [
          "This procedure is for a Canon PIXMA TR4720 receiving a fax through its fax connection. A PDF delivered by an online fax service to your email is a different case. For a fax received by the printer, walk over to the control panel and read the entire message. Have plain paper ready, clear the output area, and stay by the printer if the document contains personal information.",
          "Check whether the indicated paper has run out or a cartridge needs attention. Load the correct plain paper and confirm the prompt, or replace the depleted cartridge as appropriate. Watch the tray before pressing more buttons. If automatic printing was enabled, fixing the condition may start the waiting job. Count the sheets as they arrive. A single cover page does not establish that the rest of the transmission was received."
        ]
      ],
      [
        "Find one fax without printing everything",
        [
          "Press FAX to reach fax standby. Press Menu/Wireless connect, choose Memory reference, and confirm with OK. When several people use the machine, start with Print memory list. This produces a transaction list that lets you identify the item without printing everyone's incoming documents. Keep that list with the machine until you have matched the transmission, since it can include telephone numbers.",
          "Look at the transaction number, time, and direction. In this series, a number from 5001 through 9999 identifies a received document. Lower numbers from 0001 through 4999 refer to outgoing transactions. Compare the time with the sender's confirmation and allow for a difference between the clocks. If two faxes came from the same office minutes apart, the sender's name alone is a poor way to choose between them.",
          "Return to Memory reference and choose Print specified doc. Select the transaction you identified. The next question asks whether to print only the first page. Choose Yes for a cover-page check. Choose No when you want the complete stored document. That wording is easy to misread if you think the printer is asking whether to start printing. When offered deletion after a full print, keep the stored copy until you have checked the result."
        ]
      ],
      [
        "Decide how future faxes should arrive",
        [
          "Under Fax settings, examine Auto print settings and the Received documents choice. Print makes sense when someone can collect incoming pages. Do not print can be intentional in a shared office where confidential material should stay off the output tray. Ask the person who manages incoming faxes before changing a shared preference. A machine deliberately set to hold documents is doing exactly what its operator requested.",
          "Avoid forcing output with exhausted ink just to clear the message. A faint or blank page is a poor substitute for the stored original. Canon explains that forcing a fax to print without adequate ink can leave part of the document unreadable and the contents unsaved. A fresh supply and a readable test page are worth more than an empty memory indicator."
        ]
      ]
    ]
  ],
  "guides--canon-tr4720-ink-smudges-back-of-paper": [
    "Why Does My Canon TR4720 Leave Ink on the Back of the Paper?",
    [
      [
        "Quick answer",
        [
          "Print one single-sided text page on fresh plain paper. Lift it straight from the output tray and inspect the unprinted side before it touches another sheet.",
          "If fresh sheets pick up ink inside the TR4720, run Btm Plate Cleaning from the printer’s Maintenance menu using one correctly folded sheet.",
          "Check the creases when the sheet comes out. If they picked up ink, repeat with a newly folded sheet, then test a normal single-sided page."
        ]
      ],
      [
        "Find out where the mark appears",
        [
          "A gray streak on the back of an invoice is easy to miss until you turn the page over to sign it. Empty the output tray, load clean Letter paper, and print a short line near the top of one sheet. Pick it up by the edges. Keep track of which edge came out first. A mark already visible on the back points toward contact during feeding or delivery. If the back stays clean until sheets sit together, look at the wet printed face of the page underneath.",
          "Check a second sheet from a different part of the pack. A bent corner, a stain on the input stack, or a heavily printed reverse side can confuse the test. Hold the page against a dark background as well. Text showing through thin paper follows the letters on the front. Ink transferred onto the reverse surface usually has its own shape."
        ]
      ],
      [
        "Make the cleaning sheet for the TR4720",
        [
          "Turn on the printer and take the ordinary stack out of its front tray. Use one unused sheet of plain Letter or A4 paper. Bring the two short ends together, crease across the width, and open it flat. Bring just one short end back to the center crease, make a second crease, and unfold again. You should now see two ridges across the sheet, with one half still free of any extra fold.",
          "Place this single sheet in the front tray with both ridges upward. The short edge on the half without the extra crease goes toward the back of the tray. Canon’s illustrated instructions below show which end goes in first. When the printer asks what you loaded, register the actual size and Plain paper. Open the output tray, pull out the support, and unfold the extension."
        ]
      ],
      [
        "Run the cleaning cycle and read the result",
        [
          "Press Setup on the TR4720. Use the arrow buttons to find Maintenance, confirm with OK, then find Btm Plate Cleaning and confirm again. Let the machine feed the sheet on its own. Look at the two raised folds after the page exits. Their job was to contact the surfaces inside, so ink collected there is useful evidence. Keep this sheet separate from unused paper.",
          "If the folds are stained, repeat the cleaning cycle with a fresh sheet prepared the same way. Reload the regular stack and print the original one-line test. If marks persist after the repeat, consult the part of Canon’s instructions that identifies the internal protrusions. This model can hold faxes in memory. Before any step that requires unplugging it, finish sending or printing stored faxes you need. Unplugging can erase them."
        ]
      ]
    ]
  ],
  "guides--canon-printer-not-printing": [
    "Why Won’t My Canon Printer Print From Windows or Mac?",
    [
      [
        "Quick answer",
        [
          "Read any support code on the printer display or flashing lamps first.",
          "Make a copy from the printer panel to test the printer without your computer.",
          "Clear the print queue and turn off Use Printer Offline, then send one test page."
        ]
      ],
      [
        "Start at the printer",
        [
          "Look at the Canon display or the Alarm lamp. A support code such as 1000 (out of paper), 1300 (paper jam) or 1688 (ink has run out) tells you the printer is waiting for you, not your computer. Fix that message first, then try again.",
          "If your PIXMA has a scanner, place a page on the glass and make a black copy. If the copy prints, the printer itself works and the problem is between the computer and the printer."
        ]
      ],
      [
        "Clear the print queue on Windows 11 and Windows 10",
        [
          "Open Settings > Bluetooth & devices > Printers & scanners and select your Canon.",
          "Choose Open print queue, then cancel only your own stuck jobs after saving the originals.",
          "If the queue has the classic Printer menu, clear Pause printing and Use Printer Offline when selected. Otherwise use the available resume controls.",
          "Check that you are printing to the right Canon entry. Windows can keep a second copy, such as “Canon TS3500 series (Copy 1)”, that points to an old connection."
        ]
      ],
      [
        "Check the connection",
        [
          "For a wireless printer, confirm the Canon is on the same Wi-Fi network as your computer. Print the network settings page from the printer (the method depends on your model; see your online manual) and compare the network name and IP address. If the printer joined a different network, reconnect it using the steps in our Canon PIXMA wireless setup guide.",
          "For USB, try a different USB port on the computer and avoid hubs while testing."
        ]
      ]
    ]
  ],
  "guides--canon-ink-not-recognized-1686-1688": [
    "Why Does My Canon Printer Show Ink Error 1686 or 1688?",
    [
      [
        "Quick answer",
        [
          "1688 means the ink has run out: replace the cartridge shown on the screen.",
          "1686 signals an ink-level issue; the affected cartridge may be low or used.",
          "Reseat the cartridge until it clicks and check that all tape is removed."
        ]
      ],
      [
        "What the codes mean",
        [
          "On many Canon PIXMA printers, support code 1688 means a cartridge has run out of ink, and 1686 means the printer can't correctly detect how much ink is left. Check your model's online manual: support code meanings can vary by model."
        ]
      ],
      [
        "Code 1688: replace the ink",
        [
          "Replace the cartridge named on the display or in the printer status on your computer. Remove the protective tape, insert the new cartridge and press until it clicks. On models with ink lamps, the lamp should light steadily."
        ]
      ],
      [
        "Code 1686: ink level unknown",
        [
          "This may occur when the printer cannot reliably determine the remaining ink, including with some previously used supplies. Canon cannot guarantee print quality with refilled cartridges. On many models you can keep printing by pressing and holding the Stop (or Resume/Cancel) button for at least 5 seconds; this turns off ink level detection for that cartridge. The printer then can't warn you when it runs out, so watch your prints."
        ]
      ]
    ]
  ],
  "guides--canon-pixma-not-printing-black": [
    "Why Won’t My Canon PIXMA Print in Black?",
    [
      [
        "Quick answer",
        [
          "Print the printer’s own nozzle check to separate ink issues from computer settings.",
          "Confirm the correct cartridge or ink tank has usable ink and is installed properly.",
          "Follow the model-specific cleaning procedure only if the nozzle check shows missing lines."
        ]
      ],
      [
        "Start with the most useful test: a nozzle check",
        [
          "When a Canon PIXMA unexpectedly stops printing black, do not begin by reinstalling the printer driver. The best first test is an internal nozzle check. It prints from the printer itself, without relying on the text or image you sent from a computer. This helps you tell whether the ink delivery system is working.",
          "Load the plain paper specified in your model's manual. Look for the maintenance function on the printer display, through its buttons, or inside the Canon printer utility. Select the nozzle check function and allow the complete pattern to print. Compare it with the pattern shown in the user manual rather than relying on another model's test sheet. Keep this page so you can compare it with a second check after maintenance."
        ]
      ],
      [
        "What different results mean",
        [
          "Black sections are missing or broken: the black ink system may have restricted ink flow, low ink, or a cartridge or printhead problem.",
          "All sections are visible and complete: there is no obvious missing nozzle pattern on this test. Instead, investigate the document's print preview, paper type, and selected printer settings.",
          "Several colors are missing: check the ink supplies and model-specific maintenance instructions. Do not assume that only black ink needs replacing.",
          "The page will not print at all: resolve any paper-feed, supply, or printer error message before trying printhead cleaning."
        ]
      ],
      [
        "Check the ink system your Canon actually uses",
        [
          "PIXMA is a broad printer family. Some models use two FINE cartridges that combine ink with the printing nozzles. Others use separate ink tanks and a printhead, and MegaTank designs use refillable reservoirs. The troubleshooting steps and replacement parts differ between them.",
          "For a cartridge model, look up the exact black ink supply in the model's manual. If it was recently installed, confirm that the protective materials identified in the installation instructions were removed and the cartridge is seated in the correct position. For a refillable tank model, inspect the ink level as instructed and avoid operating below the permissible minimum. Do not remove tubing, dismantle the printhead, or add an unknown cleaning solution."
        ]
      ]
    ]
  ],
  "guides--canon-megatank-ink-not-flowing": [
    "Why Won’t My Canon MegaTank Print After a Refill?",
    [
      [
        "Quick answer",
        [
          "Check each tank is filled to the correct line with the matching color.",
          "Print a nozzle check. Clean only if the pattern shows missing ink.",
          "Use system cleaning only as a last resort: it uses a lot of ink."
        ]
      ],
      [
        "Check the tanks",
        [
          "Look at each ink tank on the front of the printer. Each must be above the lower line and filled with the bottle of the matching color. Close each tank cap and the tank cover fully after refilling."
        ]
      ],
      [
        "Check transport settings",
        [
          "Some MegaTank models have an ink valve lever or transport mode used when moving the printer. Make sure it is set for printing as your manual describes. Keep the printer level: tilting it can let air into the ink tubes."
        ]
      ],
      [
        "Print a nozzle check and clean",
        [
          "Print a nozzle check on plain Letter paper.",
          "Use Cleaning for an incomplete pattern, then check again. Follow the model instructions before choosing Deep Cleaning.",
          "If there is no improvement, follow the specified waiting time and cycle limit in your manual before any further maintenance."
        ]
      ]
    ]
  ],
  "drivers--canon-pixma-ts6420a": [
    "Canon PIXMA TS6420a Driver & Setup Guide",
    [
      [
        "Official Canon driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USACanon U.S.A. — PIXMA TS6420a support and downloadsOfficial model pagewww.usa.canon.com",
          "CanadaCanon Canada Support — search “TS6420a”Official search portalsupport.canon.ca",
          "United KingdomCanon United Kingdom — search for Canon PIXMA TS6420aOfficial search portalwww.canon.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Canon’s TS6420a page lists macOS Big Sur through Tahoe 26 and ChromeOS; Canon’s TS6420 page lists Windows 8, 10, 10 S and 11. Choose your exact system in Canon’s selector."
        ]
      ],
      [
        "Which software to install",
        [
          "Choose your operating system on Canon’s TS6420a page to see the printer driver and scan software. Canon’s PRINT app handles setup, printing and scanning from a phone."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Check your PC’s processor in Settings > System > About; Canon’s Windows packages are for Intel and AMD PCs.",
          "Open Canon’s TS6420a page, choose Software & Drivers and select Windows and your version.",
          "Run the installer and choose Wireless LAN or USB.",
          "Connect USB only when the installer prompts."
        ]
      ]
    ]
  ],
  "drivers--canon-pixma-ts3522": [
    "Canon PIXMA TS3522 Driver & Setup Guide",
    [
      [
        "Official Canon driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USACanon U.S.A. — PIXMA TS3522 support and downloadsOfficial model pagewww.usa.canon.com",
          "CanadaCanon Canada Support — search “TS3522”Official search portalsupport.canon.ca",
          "United KingdomCanon United Kingdom — search for Canon PIXMA TS3522Official search portalwww.canon.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Canon provides the printer driver and Scan Utility on the TS3522 support page. Canon’s setup site walks you through connecting the printer and downloading the matching package."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Check your PC’s processor in Settings > System > About. Canon’s Windows packages are for Intel and AMD PCs; on ARM-based PCs, Canon directs users to the drivers built into Windows.",
          "Open the Canon TS3522 page, choose Software & Drivers, then select Windows and your version.",
          "Run the downloaded installer and choose Wireless LAN or USB connection when asked.",
          "For USB, connect the cable only when the installer tells you to."
        ]
      ]
    ]
  ],
  "drivers--canon-pixma-g6020": [
    "Canon PIXMA G6020 Driver & Setup Guide",
    [
      [
        "Official Canon driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USACanon official USA model download pageOfficial model pagewww.usa.canon.com",
          "CanadaCanon official Canada driver search — enter Canon PIXMA G6020Official search portalsupport.canon.ca",
          "United KingdomCanon official United Kingdom driver search — enter Canon PIXMA G6020Official search portalwww.canon.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Select your exact OS version on the manufacturer's page. If the Canon PIXMA G6020 is not listed in your region, use the model printed on the product label; don't install a driver for a similar name."
        ]
      ],
      [
        "Which software to install",
        [
          "Canon's model support page lists the available packages by operating system. For Windows, install the Canon printer/scanner package when both printing and computer scanning are needed. Use IJ Scan Utility or the current scanning tool listed by Canon; downloading a printer-only component will not necessarily enable scanning."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Before opening the installer, confirm that initial ink-tank setup is finished and the printer can make a copy without the computer.",
          "Open the official Canon G6020 support page and choose your Windows version. Download the package for the model rather than a similarly named GX printer.",
          "Follow the installer and choose the printer connection you actually intend to use. For a network setup, connect the printer to the local network first; avoid changing multiple connection settings at once.",
          "Open Windows Printers & scanners and verify the PIXMA queue is present. Open Canon's scanning utility separately and confirm it detects the same printer."
        ]
      ]
    ]
  ],
  "drivers--canon-pixma-tr4720": [
    "Canon PIXMA TR4720 Driver & Setup Guide",
    [
      [
        "Official Canon driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USACanon U.S.A. — PIXMA TR4720 support and downloadsOfficial model pagewww.usa.canon.com",
          "CanadaCanon Canada Support — search “TR4720”Official search portalsupport.canon.ca",
          "United KingdomCanon United Kingdom — search for Canon PIXMA TR4720Official search portalwww.canon.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "The TR4720 page lists the printer driver, IJ Scan Utility and Canon’s photo and layout apps. On ARM-based Windows PCs Canon directs users to Microsoft’s built-in drivers instead."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Confirm your PC uses an Intel or AMD processor (Settings > System > About). On ARM-based PCs, follow Canon’s note about Microsoft’s drivers.",
          "On Canon’s TR4720 page, open Software & Drivers and select Windows and your version.",
          "Run the installer and choose Wireless LAN or USB connection.",
          "Connect a USB cable only when the installer prompts."
        ]
      ]
    ]
  ],
  "drivers--canon-pixma-g3260": [
    "Canon PIXMA G3260 Driver & Setup Guide",
    [
      [
        "Official Canon driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USACanon U.S.A. — MegaTank PIXMA G3260 support and downloadsOfficial model pagewww.usa.canon.com",
          "CanadaCanon Canada Support — search “G3260”Official search portalsupport.canon.ca",
          "United KingdomCanon United Kingdom — search for Canon PIXMA G3260Official search portalwww.canon.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Canon’s G3260 page lists Windows 8, 10, 10 S and 11, macOS Big Sur through Tahoe 26, and ChromeOS."
        ]
      ],
      [
        "Which software to install",
        [
          "Canon provides the G3260 driver and photo software on the support page. If the page shows only phone apps, select Windows or macOS in the operating system menu to see the computer downloads."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Open Canon’s G3260 page and select Windows and your version in the operating system menu.",
          "Download the driver or setup package and run it.",
          "Choose Wireless LAN or USB connection.",
          "Connect USB only at the installer’s prompt."
        ]
      ]
    ]
  ],
  "drivers--hp-deskjet-2755e": [
    "HP DeskJet 2755e Driver & Setup Guide",
    [
      [
        "Official HP driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAHP Software and Drivers (US) — search “DeskJet 2755e”Official search portalsupport.hp.com",
          "CanadaHP Software and Drivers (Canada, English) — search “DeskJet 2755e”Official search portalsupport.hp.com",
          "United KingdomHP DeskJet 2755e — official United Kingdom driversOfficial model pagesupport.hp.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "HP’s support site groups this model under the DeskJet 2700e series. Its software page detects your operating system; choose yours manually if detection is wrong."
        ]
      ],
      [
        "Which software to install",
        [
          "HP offers two routes: the HP Smart app (Microsoft Store, Mac App Store, App Store and Google Play) or the printer software package listed on HP’s driver page for the DeskJet 2700e series. Scanning on a computer uses the HP software you install; there is no scan-to-computer button that works without it."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Note whether the printer is new or was already working on this network. A new printer must first join Wi-Fi; a printer that worked yesterday usually needs only a queue check.",
          "Open HP Software and Drivers, search for DeskJet 2755e and confirm the page shows the DeskJet 2700e series with your Windows version selected.",
          "Install either HP Smart or the printer software from that page. Do not run two different HP installers at the same time.",
          "For a USB connection, plug the cable in only when the installer asks for it."
        ]
      ]
    ]
  ],
  "drivers--hp-envy-6055e": [
    "HP ENVY 6055e Driver & Setup Guide",
    [
      [
        "Official HP driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAHP Software and Drivers (US) — search “ENVY 6055e”Official search portalsupport.hp.com",
          "CanadaHP Software and Drivers (Canada, English) — search “ENVY 6055e”Official search portalsupport.hp.com",
          "United KingdomHP ENVY 6055e — official United Kingdom driversOfficial model pagesupport.hp.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "HP’s software page for the ENVY 6055e detects your operating system; choose Windows or macOS manually if it guesses wrong."
        ]
      ],
      [
        "Which software to install",
        [
          "HP’s page offers the HP Smart app or the full-feature driver package, which includes print and scan drivers on Windows. Install one of them, not both at once."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Decide whether the printer will use Wi-Fi or USB. For Wi-Fi, check that it is not still in setup mode from an earlier attempt.",
          "Open HP Software and Drivers, search for ENVY 6055e and confirm your Windows version is selected.",
          "Install HP Smart or the full-feature driver. Choose the full driver if you scan from Windows applications.",
          "For USB, connect the cable only when the installer asks."
        ]
      ]
    ]
  ],
  "drivers--hp-laserjet-m110w": [
    "HP LaserJet M110w Driver & Setup Guide",
    [
      [
        "Official HP driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAHP official USA driver search — enter HP LaserJet M110wOfficial search portalsupport.hp.com",
          "CanadaHP official Canada driver search — enter HP LaserJet M110wOfficial search portalsupport.hp.com",
          "United KingdomHP official United Kingdom driver search — enter HP LaserJet M110wOfficial search portalsupport.hp.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Select your exact OS version on the manufacturer's page. If the HP LaserJet M110w is not listed in your region, use the model printed on the product label; don't install a driver for a similar name."
        ]
      ],
      [
        "Which software to install",
        [
          "Start at HP Software and Drivers on a computer or use the current HP app from the official store. Select the printer model and the actual OS version instead of assuming every driver there is compatible. For Mac, AirPrint may provide basic printing after the printer joins the same local network."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Power the printer on and load ordinary Letter or A4 paper. Wait for the Ready indicator before starting the installer.",
          "Open the official regional HP page, search M110w and confirm the LaserJet M109–M112 series. Choose the Windows edition shown in Settings > System > About.",
          "Use the HP installer or app listed for the model. Choose USB or wireless, not both during the same setup.",
          "Once discovery completes, open Settings > Bluetooth & devices > Printers & scanners and select the LaserJet queue. If Windows kept an older disconnected entry, test the new one before removing the old one."
        ]
      ]
    ]
  ],
  "drivers--hp-officejet-pro-9015e": [
    "HP OfficeJet Pro 9015e Driver & Setup Guide",
    [
      [
        "Official HP driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAHP Software and Drivers (US) — search “OfficeJet Pro 9015e”Official search portalsupport.hp.com",
          "CanadaHP Software and Drivers (Canada, English) — search “OfficeJet Pro 9015e”Official search portalsupport.hp.com",
          "United KingdomHP United Kingdom — search for HP OfficeJet Pro 9015eOfficial search portalsupport.hp.com"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Choose your exact Windows or macOS version on HP’s page. HP may list the printer under the OfficeJet Pro 9010e series."
        ]
      ],
      [
        "Which software to install",
        [
          "HP Smart covers printing, scanning and printer settings. On Windows, the full software package from HP’s driver page adds HP’s scan and fax tools, which matters if you use Scan to Computer from the printer’s touchscreen."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Decide how the printer will connect: Wi-Fi, Ethernet cable to your router, or USB.",
          "On the printer, open the Wireless or Network menu and confirm it is connected before installing anything on the PC (skip for USB).",
          "Open HP Software and Drivers, search for OfficeJet Pro 9015e and choose your Windows version.",
          "Install HP Smart or the full software. Choose the full software if you scan from the printer’s panel to a PC."
        ]
      ]
    ]
  ],
  "drivers--epson-ecotank-et-2760": [
    "Epson EcoTank ET-2760 Driver & Setup Guide",
    [
      [
        "Official Epson driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAEpson official USA model download pageOfficial model pageepson.com",
          "CanadaEpson official Canada driver search — enter Epson EcoTank ET-2760Official search portalepson.ca",
          "United KingdomEpson official United Kingdom driver search — enter Epson EcoTank ET-2760Official search portalwww.epson.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "iPhone / Android",
          "Select your exact OS version on the manufacturer's page. If the Epson EcoTank ET-2760 is not listed in your region, use the model printed on the product label; don't install a driver for a similar name."
        ]
      ],
      [
        "Which software to install",
        [
          "On the official Epson page, select the operating system first. The Windows Drivers and Utilities Combo Package can install the printer driver and Epson Scan 2. If you use only printing or need a specific utility, read the package description before downloading. On Mac, choose software listed for your macOS version."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Check the ET-2760 can print an internal test page or copy before installing computer software. If it cannot, diagnose the device first.",
          "Open Epson's ET-2760 Downloads tab, manually select Windows 11 or your installed Windows version, and review the recommended package.",
          "Run the installer and select Wi-Fi or USB as appropriate. Wait for detection rather than repeatedly reconnecting the cable or turning the printer off.",
          "In Windows Printers & scanners, confirm the ET-2760 queue. Launch Epson Scan 2 and use its scanner selection to confirm the same device."
        ]
      ]
    ]
  ],
  "drivers--epson-ecotank-et-2800": [
    "Epson EcoTank ET-2800 Driver & Setup Guide",
    [
      [
        "Official Epson driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAEpson America — ET-2800 support and downloadsOfficial model pageepson.com",
          "CanadaEpson Canada — ET-2800 support and downloadsOfficial model pageepson.ca",
          "United KingdomEpson United Kingdom — search for Epson EcoTank ET-2800Official search portalwww.epson.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "After you select your operating system, Epson’s Downloads tab lists the printer driver and scanner software for that system. Epson Smart Panel handles setup, printing and scanning from a phone."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "On the PC you are setting up, open Epson’s ET-2800 page and choose Downloads.",
          "Select your Windows version and download the recommended package for the printer.",
          "Run the installer and choose Wi-Fi or USB when it asks how the printer connects.",
          "If you use USB, connect the cable when the installer prompts you."
        ]
      ]
    ]
  ],
  "drivers--epson-ecotank-et-2850": [
    "Epson EcoTank ET-2850 Driver & Setup Guide",
    [
      [
        "Official Epson driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAEpson America — ET-2850 support and downloadsOfficial model pageepson.com",
          "CanadaEpson Canada — ET-2850 support and downloadsOfficial model pageepson.ca",
          "United KingdomEpson EcoTank ET-2850 — official United Kingdom driversOfficial model pagewww.epson.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Choose your operating system on Epson’s ET-2850 page to see the driver and scanner packages. Epson Scan 2 and Epson ScanSmart are Epson’s scanning tools for this model."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Open Epson’s ET-2850 page on the PC and choose Downloads, then your Windows version.",
          "Download and run the recommended package. Choose Wi-Fi or USB when asked.",
          "Connect USB only at the installer’s prompt.",
          "Open the printer’s Printing Preferences and confirm the two-sided printing option is available. If it is grayed out, see Epson’s FAQ on the same page."
        ]
      ]
    ]
  ],
  "drivers--epson-ecotank-et-3850": [
    "Epson EcoTank ET-3850 Driver & Setup Guide",
    [
      [
        "Official Epson driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAEpson America — ET-3850 support and downloadsOfficial model pageepson.com",
          "CanadaEpson Canada — ET-3850 support and downloadsOfficial model pageepson.ca",
          "United KingdomEpson EcoTank ET-3850 — official United Kingdom driversOfficial model pagewww.epson.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Select your operating system on Epson’s ET-3850 page to see the driver and Epson Scan 2 packages. Epson Scan 2 handles feeder scanning and searchable PDFs."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "On the PC, open Epson’s ET-3850 page, choose Downloads and select your Windows version.",
          "Run the recommended package and choose Wi-Fi, Ethernet or USB.",
          "Connect USB only when the installer asks.",
          "Install Epson Scan 2 if it is listed separately."
        ]
      ]
    ]
  ],
  "drivers--epson-ecotank-et-4850": [
    "Epson EcoTank ET-4850 Driver & Setup Guide",
    [
      [
        "Official Epson driver downloads",
        [
          "Choose the country where your printer was purchased. These links open the manufacturer’s website directly. Downloads are free; select your exact model and operating system there.",
          "USAEpson America — ET-4850 support and downloadsOfficial model pageepson.com",
          "CanadaEpson Canada — ET-4850 support and downloadsOfficial model pageepson.ca",
          "United KingdomEpson EcoTank ET-4850 — official United Kingdom driversOfficial model pagewww.epson.co.uk"
        ]
      ],
      [
        "Supported operating systems",
        [
          "Windows",
          "macOS",
          "Linux",
          "iPhone / Android"
        ]
      ],
      [
        "Which software to install",
        [
          "Choose your operating system on Epson’s ET-4850 page to see the printer driver, scanner software and fax utility for your system."
        ]
      ],
      [
        "Install on Windows 11 or 10",
        [
          "Open Epson’s ET-4850 page on the PC and select your Windows version under Downloads.",
          "Run the recommended package and choose Wi-Fi, Ethernet or USB.",
          "Connect USB only at the installer’s prompt.",
          "Install the scanner software and fax utility if they are listed separately."
        ]
      ]
    ]
  ],
  "guides--hp-printer-offline-windows-mac": [
    "Why Is My HP Printer Offline on Windows or Mac?",
    [
      [
        "Quick Answer",
        [
          "Check that the printer is turned on and connected to the same Wi-Fi network as your computer.",
          "Cancel your own stalled print jobs in Windows and turn off offline mode if that option is available.",
          "Restart your printer and computer if needed; restart your own router only when network trouble warrants it."
        ]
      ],
      [
        "Why This Happens",
        [
          "An HP printer shows offline when your computer cannot reach it over Wi-Fi or USB. This usually happens after a router restart changes the printer IP address, when Use Printer Offline is turned on in Windows, or when the printer and computer are on different Wi-Fi networks."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Look at the printer screen or wireless light. A blinking wireless light can indicate that the printer is trying to connect; check the meaning for your particular model. Print a Wireless Network Test Report from the printer panel or HP Smart app to confirm it has a valid IP address on your home or office network.",
          "In Windows 11, go to Settings, Bluetooth & devices, Printers & scanners. In Windows 10, start at Settings, Devices, Printers & scanners. Open the HP queue, cancel only your own stalled job and, if a Printer menu is available, check for paused or offline mode.",
          "Check which queue uses the current connection. Before changing a port, note the original settings and confirm the address on the printer. A managed or automatically discovered queue may not show a fixed address. Ask IT before modifying shared queues.",
          "In System Settings, open Printers & Scanners and choose the HP printer. Inspect its queue and resume paused jobs if appropriate. Check the network before removing a saved printer, especially if it has special presets."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a one-page test document from Notepad, Word, or TextEdit. If it prints right away, your HP printer is back online."
        ]
      ]
    ]
  ],
  "guides--hp-smart-app-not-finding-printer": [
    "Why Can’t the HP Smart App Find My Printer on Wi-Fi?",
    [
      [
        "Quick Answer",
        [
          "Put your phone or computer and the HP printer on the same accessible local network, using a Wi-Fi band supported by your printer.",
          "Check that HP Smart has the local network and Bluetooth permissions necessary for setup.",
          "If this is a new setup and the printer has not joined your network, restore Wi-Fi setup mode using the instructions for your exact model. If it is already connected, check its network address first."
        ]
      ],
      [
        "Why This Happens",
        [
          "HP now refers to its current printer software as the HP app; older versions and many search results still use the HP Smart name. Whether the app is installed on Windows, Mac, iPhone or Android, first distinguish a printer that has never joined Wi-Fi from one that is already connected but not discoverable. Isolated guest networks, restricted local network access, or an expired setup window can prevent discovery. A phone on 5 GHz can still discover a printer on 2.4 GHz when both are on the same accessible local network."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Check the wireless status on the printer or print its network report using its model instructions. If the report shows your normal network and a valid local IP address, leave the network settings intact and check app permissions. If the printer has not joined that network, continue to setup mode below. A guest Wi-Fi network may isolate devices. If a managed VPN restricts local access, ask the network administrator for an approved printing configuration.",
          "HP Smart uses Bluetooth and local network access to find nearby printers. On iPhone or iPad, check Local Network and Bluetooth access for the HP app. On Android, allow the Nearby devices and Location permissions the app requests for its setup process.",
          "For a new or failed wireless setup, restore setup mode using HP’s instructions for your exact printer model. Touchscreen printers generally use the Network or Wireless settings menu; button-based DeskJet, ENVY and other models have different button combinations and light patterns. Do not reset an already working network connection just to refresh the app. After restoring setup mode, add the printer in the HP app within the two-hour setup window. See HP’s official printer discovery and setup instructions for the model-specific procedure.",
          "If the printer is already on Wi-Fi, use its control panel or network report to find the local IP address. If your version of the HP app offers a search-by-address option, enter that address. On Windows or macOS you can also check whether the operating system can locate the printer through its own printer settings. A successful test from the operating system helps distinguish app discovery from a printer connection problem."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Once HP Smart shows Ready with your ink levels visible, print a test page from inside the app."
        ]
      ]
    ]
  ],
  "guides--hp-printer-driver-unavailable": [
    "Why Does Windows Say My HP Printer Driver Is Unavailable?",
    [
      [
        "Quick answer",
        [
          "Restart the PC and check Windows Update for optional HP driver updates.",
          "Try adding the printer through Windows Settings. Keep shared drivers in place.",
          "Reinstall using HP Smart or the full driver for your exact model from HP."
        ]
      ],
      [
        "What the message means",
        [
          "“Driver is unavailable” appears under the printer in Windows Settings when the driver Windows expects is missing, damaged or was replaced during an update. The warning does not establish whether the printer hardware is working; test the printer separately."
        ]
      ],
      [
        "Step 1: Restart and check optional updates",
        [
          "Restart the computer. Then open Settings > Windows Update > Advanced options > Optional updates. If an HP driver is listed under Driver updates, install it and restart again."
        ]
      ],
      [
        "Step 2: Check the affected printer entry",
        [
          "On Windows 11, open Settings, then Bluetooth and devices, then Printers and scanners. On Windows 10, find Printers and scanners under Devices. If you manage this PC, save your work, clear your own pending jobs and remove only the broken printer entry if needed."
        ]
      ]
    ]
  ],
  "guides--epson-scan-2-cannot-communicate": [
    "Why Can’t Epson Scan 2 Communicate With My Scanner?",
    [
      [
        "Quick answer",
        [
          "Make a copy on the printer to confirm the scanner works.",
          "In Epson Scan 2 Utility, add the scanner using its IP address.",
          "Check local network access for the Epson software, and reinstall Epson Scan 2 from Epson if needed."
        ]
      ],
      [
        "Test the scanner",
        [
          "Make a copy from the printer's control panel. If the copy is fine, the scanner can capture an image locally; investigate the computer connection, software and scan settings next."
        ]
      ],
      [
        "Add the scanner by IP address",
        [
          "Print a network status sheet from the printer and note its IP address.",
          "Open Epson Scan 2 Utility on your computer.",
          "In the scanner settings, choose Add, select Enter address and type the printer's IP address.",
          "Select the new entry and click OK, then open Epson Scan 2 again."
        ]
      ],
      [
        "Check the network",
        [
          "The computer and printer must be on the same network.",
          "Ask your network administrator if the VPN allows access to the scanner.",
          "Use only approved network permissions for the Epson software."
        ]
      ]
    ]
  ],
  "guides--epson-printer-offline-not-responding-wifi": [
    "Why Is My Epson Printer Offline When It’s Connected to Wi-Fi?",
    [
      [
        "Quick Answer",
        [
          "Print a Network Status Sheet from your Epson printer to confirm its Wi-Fi name and IP address.",
          "Uncheck Use Printer Offline and clear stuck jobs in Windows.",
          "Restart the printer and computer if needed; restart the router only if the local network itself is failing. Then send a test print."
        ]
      ],
      [
        "Why This Happens",
        [
          "An Epson printer shows offline or not responding when its Wi-Fi IP address changed after a router restart, when Windows Use Printer Offline is checked, or when guest network isolation prevents the printer and computer from communicating. Different Wi-Fi bands can work together on the same local network."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "On the Epson control panel, go to Settings > Network Settings > Print Status Sheet (or press the network status button on models without a screen). Check that Connection says Connected and note the IP address.",
          "Open Settings > Bluetooth & devices > Printers & scanners, click your Epson printer, and open the print queue. Cancel only your stalled jobs. If present, clear Pause Printing and Use Printer Offline on a queue you manage.",
          "Open System Settings > Printers & Scanners, select your Epson printer, and open the queue to cancel stuck jobs. If the queue remains unavailable, try adding the current Epson connection using AirPrint or the supported Epson driver before removing an older entry.",
          "Confirm both the Epson printer and your computer are on an accessible local network. If local access is restricted, ask your network administrator for approved printing access."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print one simple text page from your computer or phone to confirm the Epson printer responds right away."
        ]
      ]
    ]
  ],
  "guides--epson-printer-usb-not-detected": [
    "Why Can’t My Computer Find My Epson Printer Over USB?",
    [
      [
        "What to check first",
        [
          "Check that the model supports USB printing",
          "Test the direct cable path",
          "Choose the exact software package"
        ]
      ],
      [
        "Check that the model supports USB printing",
        [
          "Find the printer's manual and identify the actual computer USB port. Do not confuse it with a host port intended for a flash drive. Use an appropriate data cable with matching connectors, and avoid trying to force a plug into an unrelated port."
        ]
      ],
      [
        "Test the direct cable path",
        [
          "Power on the printer and wait until it is ready. Connect to a known working USB port on the computer, preferably without a dock, unpowered hub or extension cable. Check whether Windows or macOS displays a device notification or adds a printer entry. Try another supported data cable if no device is detected."
        ]
      ],
      [
        "Choose the exact software package",
        [
          "Look up your model, operating system and connection type on Epson's official support site. Some installers expect the cable to be disconnected until a specific prompt. Follow the sequence in the official setup instructions. If a driver is not offered for the OS version, check whether the model supports the built-in printing system."
        ]
      ]
    ]
  ],
  "guides--epson-ecotank-not-printing-black": [
    "Why Is My Epson EcoTank Not Printing Black or Another Color?",
    [
      [
        "Quick answer",
        [
          "Check the ink level in the tank, not just on screen.",
          "Print a nozzle check, then run head cleaning and check again.",
          "Follow your model’s cleaning limit and waiting period before considering Power Cleaning."
        ]
      ],
      [
        "Check the ink tank",
        [
          "Look at the black tank through the window on the front. The ink must be above the lower line. Confirm the bottle you used was the right color and model for your EcoTank."
        ]
      ],
      [
        "Print a nozzle check",
        [
          "Load plain Letter paper and print a nozzle check from the printer's maintenance menu or the Epson driver. Missing sections can indicate clogged nozzles or an ink delivery problem."
        ]
      ],
      [
        "Run head cleaning",
        [
          "Run Head Cleaning and print another nozzle check.",
          "If necessary, repeat only within the limit in your EcoTank model's manual, checking each time.",
          "If there is no improvement, follow the waiting period and shutdown directions in your printer's manual, then print another nozzle check."
        ]
      ]
    ]
  ],
  "guides--hp-deskjet-2700-finish-cartridge-alignment": [
    "Why Does My HP DeskJet 2700 Keep Printing an Alignment Page?",
    [
      [
        "Quick Answer",
        [
          "Place the printed alignment page face-down on the scanner glass in the corner with the arrow.",
          "Follow the alignment sheet’s illustrated instruction to start the scan using the indicated copy control.",
          "Wait for the light to stop blinking before lifting the lid."
        ]
      ],
      [
        "Why This Happens",
        [
          "After you install new cartridges, the HP DeskJet 2700 prints an alignment sheet with blue and black bars. If alignment remains unfinished, the printer may request another alignment or print the pattern again."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Look at the alignment page that printed. If half of the blue or black bars are completely missing, clean the cartridges or check ink tape before scanning, because a blank sheet will fail alignment.",
          "Lift the scanner lid and place the alignment page face-down on the glass. Line up the top corner of the sheet with the engraved corner arrow on the scanner frame.",
          "Lower the lid gently so the sheet does not shift. Follow the copy-button instruction printed on the alignment sheet, or the prompt in the HP app. Watch for the scanning activity to finish.",
          "Do not lift the lid until the power light stops blinking and becomes steady. Follow any completion message in the app."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print one normal document from your computer or phone and confirm no extra alignment page comes out."
        ]
      ]
    ]
  ],
  "guides--hp-deskjet-2700-out-of-paper-full-tray": [
    "Why Does My HP DeskJet 2700 Say Out of Paper When the Tray Is Full?",
    [
      [
        "Quick Answer",
        [
          "Remove the paper, tap the stack flat, and reload 10 to 20 fresh sheets.",
          "Slide the blue paper width guide snug against the left edge of the paper.",
          "Check the paper path and follow HP’s cleaning instructions for your exact model."
        ]
      ],
      [
        "Why This Happens",
        [
          "When an HP DeskJet 2700 says Out of Paper with a full tray, the paper stack may be curled or pushed too far down, the paper guide is loose, or dust on the rubber feed roller is keeping it from grabbing the top sheet."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Place a one-page original face down on the scanner glass, reload 10 flat sheets, and press Black Copy on the printer. Watch if the roller spins and tries to pull the sheet down.",
          "Make sure you do not overfill the tray and that no torn paper or small object fell down into the rear slot. Slide the paper width guide lightly against the paper without bending it.",
          "Start with the cleaning routine HP lists for your exact model. Before any approved manual cleaning, turn the printer off and unplug it. Use only the specified materials and let the rollers dry completely. Do not force them to turn.",
          "Check the paper size in the application’s print settings. Select Letter or A4 as appropriate, with plain paper selected for this test."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Press Black Copy or send a 1-page print job and confirm the sheet feeds smoothly on the first try."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-pro-9015e-scan-to-computer-missing": [
    "Why Is “Scan to Computer” Missing on My HP OfficeJet Pro 9015e?",
    [
      [
        "Quick Answer",
        [
          "Check whether your installed HP printer software offers Manage Scan to Computer.",
          "Confirm the PC and printer can communicate on a trusted network.",
          "Test scanning directly from the HP Smart app on your computer first."
        ]
      ],
      [
        "Why This Happens",
        [
          "Scan to Computer may be absent if the required HP software is missing, the scan feature is disabled, the receiving computer is unavailable, or network discovery is restricted."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Use Windows Scan or your supported HP app to scan one sheet from the glass. If this works, the PC can reach the scanner. Now check the separate feature that lets you start a scan from the printer.",
          "If you have HP Printer Assistant, open the 9015e software on the PC. Look under Scan for Manage Scan to Computer. Choose Enable if available. If it offers an option to start the feature when you sign in, select that if you want it.",
          "On a trusted home network you control, open Settings, Network & internet, Wi-Fi and your connection properties. Check the network profile. Keep shared public networks public. Ask IT about discovery rules on managed computers.",
          "Restart the PC and sign back in. Look for an alert naming the supported HP software. Check any blocked connection with the network administrator and leave security protection enabled."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "On the OfficeJet Pro 9015e touchscreen, test Scan to Computer if available and confirm the selected PC receives the test PDF. If the panel feature remains unavailable, confirm the computer-initiated scan separately."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-pro-prints-random-characters": [
    "Why Is My HP OfficeJet Pro Printing Random Symbols?",
    [
      [
        "Quick Answer",
        [
          "Cancel your affected job and wait for the printer to stop feeding pages.",
          "Print a plain Notepad or TextEdit file to check if the problem is only one PDF or webpage.",
          "Check that the intended queue uses a driver supported for the exact model."
        ]
      ],
      [
        "Why This Happens",
        [
          "Printing random symbols, smiley faces, or lines of code happens when your computer uses a generic or wrong printer driver, when a print job gets corrupted in the queue, or when a PDF font fails to load."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Cancel your own affected jobs on the sending device. On a shared printer ask the queue owner about any jobs you cannot identify. Use the power button for a normal restart once the printer has stopped and no update is running.",
          "Use the printer touchscreen to print a Printer Status Report. If the report text looks clean and normal, the basic printing system can produce normal text; continue checking the file and computer connection.",
          "Type two lines in Notepad or TextEdit and print one copy. If that succeeds, check the original file in another viewer. In Adobe Acrobat Reader, look under Advanced in the print dialog for Print as Image if available.",
          "Open the printer properties for the affected queue and check the driver on the Advanced tab if available. A supported IPP driver can be correct. Check HP’s guidance before changing it, especially if the queue belongs to a workplace."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print both a plain text page and the original PDF (using Print as Image if needed) to confirm clean text."
        ]
      ]
    ]
  ],
  "guides--hp-printer-error-codes-e0-e2-e3-e4-0x6100004a": [
    "What Do HP Printer Errors E0, E2, E3, E4 and 0x6100004a Mean?",
    [
      [
        "Quick Answer",
        [
          "Match the complete code to the exact model and note which lights are blinking.",
          "Cancel a mismatched paper job before changing the size setting.",
          "Follow HP’s instructions for the specific error before opening an access door."
        ]
      ],
      [
        "Why This Happens",
        [
          "HP uses different code sets across its product lines. On a DeskJet 2700 series printer, for instance, E2 indicates a paper length mismatch, E3 a blocked carriage and E4 a paper jam. Check the exact support page for E0 or a longer code such as 0x6100004a."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "If the model instructions identify a cartridge issue, check which slot is named. Verify the correct cartridge and remove only the shipping protection shown on the installation sheet. Avoid rubbing the contacts or touching the nozzles.",
          "Check the paper size loaded in your tray, such as Letter (US/Canada) or A4 (UK/Australia). Cancel the unsuccessful job first. Make sure the document and print settings agree with the actual paper loaded, then resend the job.",
          "For a longer code such as 0x6100004a, read the matching HP procedure before assuming a jam. If the instructions identify an obstruction, follow the power precautions and look only inside the indicated access area. Never force a carriage to move.",
          "Follow the display and model guide to locate the sheet. Use only the recommended access points. Remove loose scraps without tools. Stop if there is resistance or the paper is out of reach."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm the error code disappears from the printer screen and print a Print Quality Report from the printer tools menu."
        ]
      ]
    ]
  ],
  "guides--epson-error-codes-0x97-031006-e01-ink-pad": [
    "What Do Epson Errors 0x97, 031006 and E-01 Mean?",
    [
      [
        "Quick Answer",
        [
          "Write down the complete message. Follow the shutdown and inspection instructions for your model.",
          "For E-01, check the areas identified in the product manual for jammed paper.",
          "For a persistent 0x97 or 031006 message, contact Epson with the model and full code."
        ]
      ],
      [
        "Why This Happens",
        [
          "E-01 can indicate a general printer error. Epson may direct you to check for a jam. Other numeric codes depend on the model, and a specific waste ink warning requires a separate service check."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Follow the restart and paper-jam instructions for the exact model. Open the scanner unit or other access cover only if Epson identifies it as an appropriate access point. Remove accessible scraps as directed, then close the cover.",
          "If Epson recommends restarting the printer, use the normal power control and follow the waiting period listed for your model. Avoid repeated power cycles or improvised button combinations.",
          "On EcoTank printers, check that ink tanks are not empty and that the ink transport lock (if your model has one) is set to the Print position.",
          "If the screen says an ink pad needs service, keep the printer level. A maintenance box replacement applies only if the message and manual identify that box."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "If the approved procedure clears the error and normal printing is allowed, print a nozzle check to verify that the printer still works."
        ]
      ]
    ]
  ],
  "guides--epson-et-2850-copies-too-light-density": [
    "Why Are Copies Too Light on My Epson ET-2850?",
    [
      [
        "Quick Answer",
        [
          "Print a page from your computer first; if it is dark and the nozzle check is complete, skip unnecessary cleaning.",
          "On the ET-2850 Copy menu, increase Copy Density (+1 or +2) toward Darker.",
          "Try Standard or High for Quality, where available, and inspect the scanner glass."
        ]
      ],
      [
        "Why This Happens",
        [
          "If computer prints look crisp but glass copies come out pale, check the original, copy density and quality settings first."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print one text page from your computer. If the computer print is rich black, focus first on how the original is captured and copied.",
          "Select Copy with the arrow buttons, press OK, choose the copy mode and press OK again. Use the down arrow to find Density and try one step darker.",
          "Make sure Copy Quality is set to Standard (not Draft) and Paper Type is set to Plain Paper.",
          "Turn the printer off and unplug it before cleaning the scanner glass, following the model’s cleaning procedure."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm your test copy is dark, sharp, and easy to read."
        ]
      ]
    ]
  ],
  "guides--epson-et-3850-adf-scans-crooked": [
    "Why Does My Epson ET-3850 Scan Pages at an Angle?",
    [
      [
        "Quick Answer",
        [
          "Compare a scan from the Flatbed Glass with one through the Top Feeder (ADF).",
          "Square the stack and bring the ADF edge guide gently against the paper.",
          "Remove staples and keep folded or damaged originals out of the feeder."
        ]
      ],
      [
        "Why This Happens",
        [
          "Crooked ADF scans happen when the top feeder edge guides are too loose, when pages have folded corners or staples, or when one side of the ADF roller has paper dust."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Scan a sheet on the Flatbed Glass first. If the flatbed scan is straight, check how the sheet enters the feeder and compare the scan settings.",
          "Remove all staples, paper clips, and sticky notes. Fan the pages and tap the stack on your desk so all edges are completely even.",
          "Load the stack face up and short edge first. Bring the movable guide against the stack without pinching it.",
          "Turn off the printer, unplug it and disconnect its cables. Follow the ET-3850 cleaning guide to access the ADF rollers. Wipe them with a soft, slightly moistened lint-free cloth, let them dry fully and close the cover before reconnecting."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open the scanned PDF and check that text margins run straight and parallel on every page."
        ]
      ]
    ]
  ],
  "guides--epson-et-3850-scanned-pdf-not-searchable": [
    "How Do I Scan a Searchable PDF on My Epson ET-3850?",
    [
      [
        "Quick Answer",
        [
          "Open Epson Scan 2 on your Windows PC or Mac and set Image Format to Searchable PDF (or PDF with OCR).",
          "If Searchable PDF is missing, check Epson’s supported scanner software and OCR component for your operating system.",
          "Scan at 200 or 300 DPI so text recognition is accurate."
        ]
      ],
      [
        "Why This Happens",
        [
          "By default, many scan presets save PDFs as flat pictures (images). Without OCR (Optical Character Recognition) turned on, you cannot search for words or copy text from the saved PDF."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open Epson Scan 2 on your computer. Under Main Settings, click the Image Format dropdown and look for Searchable PDF.",
          "If you only see regular PDF, go to Epson's official support page for the ET-3850, check the available supported scanner software and OCR component for your operating system, install as directed and restart the scanning software.",
          "Start at 300 dpi and set Text Language to the language of the printed original.",
          "Place a printed letter or invoice on the glass or feeder and click Scan to save the Searchable PDF."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Select and copy a sentence from the scanned PDF and paste it into Notepad or TextEdit."
        ]
      ]
    ]
  ],
  "guides--epson-et-4850-fax-no-dial-tone-line-port": [
    "Why Does My Epson ET-4850 Say No Dial Tone When I Fax?",
    [
      [
        "Quick Answer",
        [
          "Plug the phone cord into the LINE port on the back of the ET-4850 (not EXT).",
          "Test the wall jack with a regular corded phone to confirm there is a real dial tone.",
          "Run Check Fax Connection. Leave dial tone detection on unless the setup wizard or your service provider advises a change."
        ]
      ],
      [
        "Why This Happens",
        [
          "A No Dial Tone error on the Epson ET-4850 happens when the phone cord is plugged into the EXT port instead of the LINE port, when the tone from a phone adapter goes unrecognized, or when the wall jack has no active service."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Look at the back of your ET-4850. There are two phone jacks: LINE and EXT. The cord from the wall jack or modem MUST go into the LINE port.",
          "Make sure the cord clicks firmly at both ends. Avoid damaged cords or extra splitters while testing.",
          "Unplug the cord from the printer's LINE port and plug it into a regular telephone handset. Lift the receiver—if you hear no dial tone, the issue is your wall jack or phone service, not the printer.",
          "On the ET-4850 screen, open Settings > General Settings > Fax Settings > Check Fax Connection and print the report to see exactly which check passed or failed."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Run Check Fax Connection again or send a 1-page test fax to confirm the No Dial Tone error is gone."
        ]
      ]
    ]
  ],
  "guides--hp-scanner-not-working-windows-11": [
    "Why Won’t My HP Scanner Work in Windows 10 or 11?",
    [
      [
        "Quick answer",
        [
          "Make a copy from the printer panel to confirm the scanner glass works.",
          "Scan from the HP Smart app or the Windows Scan app to test another route.",
          "Check Windows Image Acquisition, then install supported HP scan software if necessary."
        ]
      ],
      [
        "Test the scanner itself",
        [
          "Place a page on the glass and make a copy from the printer panel. If the copy is good, the scanner can capture a local image. Investigate the PC connection or software next."
        ]
      ],
      [
        "Try another scanning app",
        [
          "Scan from the HP Smart app. If that fails, open the Windows Scan app, available through Microsoft Store (or Windows Fax and Scan) and choose your HP. If one app works, the other app's settings are the problem."
        ]
      ],
      [
        "Check Windows Image Acquisition",
        [
          "Press Windows + R, type services.msc and press Enter.",
          "Find Windows Image Acquisition (WIA) and check its status and startup type. If it is running normally, leave it alone.",
          "If it is stopped, follow HP’s instructions to check and start it. If it will not start or the computer is managed, ask IT for help rather than changing other services."
        ]
      ]
    ]
  ],
  "guides--epson-wifi-setup": [
    "How Do I Connect My Epson Printer to Wi-Fi?",
    [
      [
        "Quick answer",
        [
          "Find the exact Epson model and confirm which Wi-Fi setup methods it supports.",
          "Connect to the trusted home or office network using the printer wizard or supported setup app.",
          "Check the network report, then add the printer on the computer and print a test page."
        ]
      ],
      [
        "Before you connect your Epson printer",
        [
          "Wireless setup has two parts. First, your printer must join the local network. Second, your computer or phone must recognize the printer and send work to it. If you are replacing a router, moving a printer to another room, or installing a new EcoTank, use these steps in order. You do not need to reset the entire printer just because the previous connection stopped working.",
          "Find the exact model name, such as ET-2800, ET-3850, or a WorkForce model. Get your normal Wi-Fi network name and password from your router or trusted network administrator. Passwords are case-sensitive. Keep them private; you should not send them to an unknown support service. Check the printer's wireless specifications because some models require a compatible 2.4 GHz network. Keep the printer near the router during the initial setup."
        ]
      ],
      [
        "Method 1: Connect through the Epson printer screen",
        [
          "Many printers with a control panel offer a Wi-Fi setup wizard. For example, the ET-2800/ET-2803 user guide shows the home screen, Wi-Fi Setup, Wi-Fi (Recommended), and Wi-Fi Setup Wizard. Your WorkForce or other EcoTank may use different labels.",
          "Turn on the printer and open its network or wireless setup menu according to the manual.",
          "Choose the normal router-based Wi-Fi setup, not Wi-Fi Direct, when you want the printer to join your existing network.",
          "Select your trusted network name. If it does not appear, investigate whether your model can connect to the network's frequency and security settings."
        ]
      ],
      [
        "Method 2: Set up with a phone or computer",
        [
          "Compatible Epson models can use Epson Smart Panel to guide the setup. Install it from the official app store and follow its model selection and connection instructions. If the app does not support your printer, use Epson's setup software from the manufacturer's support pages instead. Download the correct installer for Windows or macOS and select a wireless connection when prompted.",
          "You may be asked to allow the app to discover devices on your local network. Grant appropriate permissions to trusted manufacturer software only. If you are using a company-managed phone or computer, contact its administrator if the device policy prevents discovery."
        ]
      ]
    ]
  ],
  "guides--epson-scan-to-computer-from-panel-not-working": [
    "Why Won’t My Epson Printer Scan to My Computer?",
    [
      [
        "What to check first",
        [
          "Test a computer-initiated scan",
          "Confirm the supported panel software",
          "Make the computer available"
        ]
      ],
      [
        "Test a computer-initiated scan",
        [
          "Place a plain test page on the document glass and start a preview in your installed Epson scanning utility. If that fails, resolve the scanner connection first. If preview and saving work, note where the file was saved. Now test from the machine's panel to see whether it lists your computer."
        ]
      ],
      [
        "Confirm the supported panel software",
        [
          "Look at your Epson model's user guide for Scan to Computer and any required utility, such as Event Manager on compatible products. Some models require a USB connection for particular panel functions even when ordinary network scanning works. Install only the model-supported software from Epson's country support page."
        ]
      ],
      [
        "Make the computer available",
        [
          "Ensure the intended computer is awake with the scan software installed and running where required. If the computer was renamed or replaced, the panel may list an old destination. Restart the documented utility or choose the current computer in the printer's destination list."
        ]
      ]
    ]
  ],
  "guides--epson-paper-jam": [
    "How Do I Clear a Paper Jam in My Epson Printer?",
    [
      [
        "Quick answer",
        [
          "Follow the printer display and exact model manual for safe jam removal.",
          "Check the rear paper feed, the output tray and under the scanner unit.",
          "Reload fewer sheets with the edge guides set against the stack."
        ]
      ],
      [
        "Step 1: Follow the jam instructions",
        [
          "Read the jam message and follow the model's recommended power and cover-opening instructions. Do not pull paper while the mechanism is moving."
        ]
      ],
      [
        "Step 2: Remove paper you can see",
        [
          "Gently pull jammed paper out of the rear paper feed or front cassette and the output tray. Pull slowly with both hands so the sheet doesn't tear."
        ]
      ],
      [
        "Step 3: Check inside",
        [
          "On many EcoTank and Expression models, lift the scanner unit to see inside. Remove any torn pieces. Don't touch the white flat cable, the ink tubes or the translucent parts inside the printer. Close the scanner unit."
        ]
      ]
    ]
  ],
  "guides--epson-et-2850-display-dark-sleep-timer": [
    "Why Does My Epson ET-2850 Screen Go Dark Between Jobs?",
    [
      [
        "Quick answer",
        [
          "Press a control-panel button and see whether the home screen returns. A dark display alone does not tell you whether the printer lost power.",
          "To change the idle interval, open Settings, Printer Setup and Sleep Timer on the ET-2850 panel. Set the minutes and confirm with OK.",
          "Send one identifiable page after the next idle period. Note whether the printer wakes, whether paper feeds and whether the job stays in the computer’s queue."
        ]
      ],
      [
        "Start at the printer while the screen is dark",
        [
          "Check whether the power light is on. If it is, press the Home button and give the display a moment to respond. Once the home screen appears, look for any paper or maintenance message that needs your attention. Write down what you saw before you touched anything. Pressing the power button first can change the condition you are trying to identify.",
          "If the power light is off and the printer starts only when you press Power, you are dealing with a different event from a sleeping display. Check the power connection and any power-off settings available on your unit. If a desk power strip or switched outlet also turns off a nearby lamp, investigate that supply separately. The sleep timer controls an idle interval and cannot restore power to a dead outlet."
        ]
      ],
      [
        "Set the ET-2850 sleep interval from the control panel",
        [
          "Press Home if necessary. Select Settings, open Printer Setup and choose Sleep Timer. Use the left or right arrow to move the cursor between positions. Use the up or down arrow to change the number of minutes. Press OK to save the interval and press Home to exit. Reopen the setting once to check the number that was actually saved.",
          "Choose an interval that makes sense for the task. For example, if you regularly pause to review one sheet before printing the next, an interval slightly longer than that pause can keep the display available while you work. A longer interval also leaves the printer awake longer between jobs. Record the original number so you can return to it after testing."
        ]
      ],
      [
        "Check whether the computer delivers a job after sleep",
        [
          "From Windows 11, open Settings, Bluetooth & devices, then Printers & scanners. In Windows 10, look under Devices for Printers & scanners. Select the ET-2850 and open its queue. Prepare a plain document containing a distinctive word. Let the printer reach the idle condition that usually causes concern, then send the page once. Watch the queue and the printer together.",
          "If the sheet prints with the expected word, the dark screen did not prevent printing. If the job remains queued, wake the printer at the panel and look at the queue again. Verify that the application selected the ET-2850 connection you normally use. A stale USB queue on a computer that now prints over Wi-Fi can hold a job even with the printer fully awake.",
          "On a Mac, open Printers & Scanners in System Settings, or System Preferences on older versions. Select the Epson and view its print queue. Open a simple document in Preview, check the printer name in the print dialog and send one page. If a queue is paused, find out why before resuming it. An earlier paper error can leave other work waiting behind the first job."
        ]
      ]
    ]
  ],
  "guides--epson-et-2850-slow-text-printing-quiet-mode": [
    "Is Quiet Mode Slowing Down My Epson ET-2850?",
    [
      [
        "Quick answer",
        [
          "Listen for when the delay starts. A long wait before the first sheet moves calls for a different check from slow movement throughout the page.",
          "For a baseline, use one page of black text, plain Letter paper and standard print quality. Compare the same page with Quiet Mode off.",
          "Check the Epson driver as well as the printer panel. A favorite photo preset can slow a document even after you turn Quiet Mode off."
        ]
      ],
      [
        "Time the part of the job that actually feels slow",
        [
          "Prepare a single page of ordinary text with a short line near the bottom. Load plain paper and choose one-sided output. On your first run, note when you press Print, when the printer begins feeding and when the sheet lands in the tray. A long silent interval followed by a quickly printed page points toward preparation, the queue or the connection. Quiet Mode is a better suspect when the sheet advances slowly from beginning to end.",
          "For the second run, keep the computer, application, document and paper settings the same. Wait for the first job to finish. At the ET-2850 home screen, locate the Quiet Mode control, open it and choose Off. Repeat the print and record the same three times. A consistent difference after feeding begins is more informative than comparing a new plain-text job with yesterday’s full-page photograph."
        ]
      ],
      [
        "On Windows, check the Main tab in the Epson driver",
        [
          "Open the document’s Print dialog, select the ET-2850 and open Preferences or Printer Properties. In the Epson driver, check the Main tab for Quiet Mode. Choose Off for the comparison. Choose the paper type that matches the plain sheets and select standard quality. A driver configured for high-quality photos can spend longer laying down ink even when the original contains only a few lines.",
          "If printing still takes much longer than expected after the first sheet starts, examine the More Options tab. Epson identifies Bidirectional Printing as another speed setting for this model. When enabled, the printhead can print in both directions of travel. Change this separately from Quiet Mode. Print the same page and inspect small letters and vertical edges as well as the time it took."
        ]
      ],
      [
        "On macOS, check which printer queue exposes the controls",
        [
          "Open Printers & Scanners in System Settings, or System Preferences on older macOS releases. Select the ET-2850 and open Options & Supplies if available. In an Epson queue, look under Options or Driver for Quiet Mode, then choose Off for the test. Epson documents the bidirectional option in this area too. Leave it alone on the first run so you can attribute any change to a single setting.",
          "Some Mac queues expose fewer controls. If Quiet Mode is missing from the queue, use the printer’s home screen and test a simple document from Preview. Check the print dialog for a photo-quality preset. Select a plain-paper setup for a plain-paper job. Write down the queue name if there are two Epson entries so you can reproduce the result from the same one."
        ]
      ]
    ]
  ],
  "guides--epson-et-3850-scansmart-cannot-find-saved-scan": [
    "Where Did Epson ScanSmart Save My ET-3850 Scan?",
    [
      [
        "Quick answer",
        [
          "If the page is still visible in ScanSmart, finish reviewing it, choose Save and check the destination folder before closing the window.",
          "Give one test scan a distinctive name and save it in a folder you can open from File Explorer or Finder.",
          "Search on the computer that actually received the scan. A printer shared by two people can send work to different computers."
        ]
      ],
      [
        "If the preview is still open, save it from there",
        [
          "Look through the page thumbnails before closing ScanSmart. Check that the first and last pages belong to this job. Continue to the Select Action screen and choose Save. Look for three details in the save window: the file name, file type and folder. Epson can suggest a name based on the document and date. Replace an unfamiliar suggestion with something you will recognize later.",
          "Choose PDF for a document you want to keep together. Pick an ordinary folder inside your own account for this first test and note its full location. Click the final Save button. Opening the Save action and confirming the destination are separate steps. If the save window is still open with the file name editable, the file may still be waiting for that last click."
        ]
      ],
      [
        "Find an earlier scan on Windows 11 or Windows 10",
        [
          "Open File Explorer on the PC you used to scan. If you remember the folder, open it directly and switch to Details view. Sort by Date modified with the newest files first. Look around the time you finished scanning. A receipt saved with an automatically detected name may be several rows away from the file you expected to see.",
          "If the folder is empty, broaden your search to your user folders or This PC. Start with a distinctive part of the file name. If you have no name, search for PDF files using *.pdf and narrow the results by date. Try *.jpg if the task involved a photo. Open likely matches and check the actual page. The date printed on the receipt may be years older than the date Windows created the scan.",
          "Check the location listed for a matching file before moving it. On a PC that backs up Documents to OneDrive, a folder in OneDrive and a similarly named local folder can lead to different places. Use File Explorer’s address bar to identify the actual destination. Keep the original file in place until you know the copy opens from its intended location."
        ]
      ],
      [
        "Find the scan on a Mac",
        [
          "In Finder, open Recents and look for a document created around the time of the scan. If that turns up nothing, press Command-F and search This Mac for part of the name. Add a Kind or date filter if there are too many results. A Finder window already open to Downloads can otherwise leave you searching the wrong folder.",
          "Select a likely file, open Get Info and check Where. Open the file in Preview and compare the first and last pages with the originals. If the Mac uses iCloud Drive, check whether the path runs through iCloud Drive or a local folder. For a shared Mac, use the account that actually ran ScanSmart. Saving under another person's login puts the file outside your usual Recents list."
        ]
      ]
    ]
  ],
  "guides--epson-et-3850-double-sided-printing-missing-windows-11": [
    "Why Is Two-Sided Printing Missing on My Epson ET-3850 in Windows 11?",
    [
      [
        "Quick answer",
        [
          "For missing two-sided printing, select the ET-3850 queue and normal Letter plain paper, then find the Epson driver’s 2-Sided Printing choice. Try automatic long-edge binding with a two-page test."
        ]
      ],
      [
        "Start with a controlled test",
        [
          "Prepare a two-page document with large headings: FRONT on page one and BACK on page two. Load normal US Letter plain paper. Confirm the printer itself recognizes the loaded paper size and type. Choose a regular portrait document rather than a photo, envelope or borderless job.",
          "The test is deliberately simple. It helps separate unsupported print settings from an actual feeding problem."
        ]
      ],
      [
        "Find the Epson driver settings",
        [
          "On Windows 11:",
          "Open Settings, then Bluetooth & devices and Printers & scanners.",
          "Select the Epson ET-3850 queue that corresponds to your printer.",
          "Open its printing preferences, if shown. Alternatively, choose Print in your document application, select the ET-3850 and open Printer Properties or Preferences."
        ]
      ],
      [
        "What to do if two-sided printing is missing or disabled",
        [
          "Check the media type and size. Select plain paper and Letter (8.5 × 11 inches) both in the printer and driver. Automatic two-sided printing is supported for certain media, not simply everything that fits into the cassette. Epson's user guide lists Letter and A4 plain paper as compatible.",
          "Turn off incompatible layout settings. If you selected borderless, a specialized photo paper or a different document size, switch temporarily to the simple plain-paper test. If the duplex choice becomes available, the earlier combination of settings was the likely problem.",
          "Check the selected queue. Windows can display multiple queues for the same printer. If one is a generic driver or an old printer entry, it may not present every model-specific setting. Try the exact Epson ET-3850 queue and compare its available properties.",
          "Use the official Epson driver. If the model's full preferences are missing, visit Epson's support site for the ET-3850, choose your Windows version, and follow the official installation instructions. Avoid third-party driver downloads. Do not remove your working printer queue before ensuring the replacement is installed and responding."
        ]
      ]
    ]
  ],
  "guides--epson-ecotank-power-cleaning": [
    "When Should I Use Power Cleaning on My Epson EcoTank?",
    [
      [
        "What to check first",
        [
          "Keep an original diagnostic pattern",
          "Check the model's prerequisites",
          "Follow the prescribed cleaning sequence"
        ]
      ],
      [
        "Keep an original diagnostic pattern",
        [
          "Print a nozzle check on plain paper using the documented maintenance menu. Mark the missing colors or interrupted line groups. If the pattern is complete but a photo still has bands, investigate alignment and paper settings instead. Power Cleaning is intended for a persistent ink-delivery problem indicated by the proper diagnostic."
        ]
      ],
      [
        "Check the model's prerequisites",
        [
          "Look up the exact model's Power Cleaning guidance. Epson's documentation for supported tank models typically specifies minimum visible ink levels, often at least one-third in every tank, and sufficient available maintenance-box capacity where applicable. Check all the tanks, not just the color that is missing. Refill using the correct bottle if the model requires it."
        ]
      ],
      [
        "Follow the prescribed cleaning sequence",
        [
          "Run the ordinary cleaning function and nozzle check in the order and number described in your manual. If the pattern still meets the model's conditions for Power Cleaning, choose the feature from the supported control panel or software. Wait for the procedure to complete without interrupting power, opening covers or submitting another print job."
        ]
      ]
    ]
  ],
  "guides--epson-maintenance-box-full-not-recognized": [
    "Why Does My Epson Printer Show a Maintenance Box Warning?",
    [
      [
        "What to check first",
        [
          "Read the specific message",
          "Check whether the box is replaceable",
          "Purchase and install the listed part"
        ]
      ],
      [
        "Read the specific message",
        [
          "Write down whether the panel says the box is nearly full, at the end of its service life, not recognized, or has insufficient room for cleaning. These messages are not interchangeable. A near-full warning may let you continue printing temporarily on some models. An end-of-life error needs the model's required action."
        ]
      ],
      [
        "Check whether the box is replaceable",
        [
          "Find your exact model in Epson support and locate its maintenance-box replacement section. Not every Epson printer has a user-accessible replaceable box. Some use internal waste-ink pads instead. If the manual does not identify an owner-replaceable maintenance box, do not open unrelated covers or remove internal parts."
        ]
      ],
      [
        "Purchase and install the listed part",
        [
          "Confirm the part number for your model and follow the official opening, handling, and removal procedure. Used boxes can contain wet ink. Keep the old unit upright, avoid contact with electrical areas, and use the packaging or bag specified for disposal. Insert the new box fully in the supported slot and secure the cover as directed."
        ]
      ]
    ]
  ],
  "guides--epson-ink-cartridge-not-recognized": [
    "Why Won’t My Epson Printer Recognize My Ink Cartridge?",
    [
      [
        "What to check first",
        [
          "Check the warning and the product label",
          "Let the printer move to its replacement position",
          "Remove only the designated packing material"
        ]
      ],
      [
        "Check the warning and the product label",
        [
          "Record the full warning and the color affected. Check the complete Epson printer model and confirm the cartridge part number is officially listed for that product and region. Similar-looking cartridges are not always interchangeable. A low-ink message is different from an unrecognized cartridge message."
        ]
      ],
      [
        "Let the printer move to its replacement position",
        [
          "Follow the exact model's ink replacement command and wait for the holder to stop. Do not drag the holder manually or disconnect the device in the middle of a movement. Release the specified cartridge carefully and inspect its label. Avoid touching chips, ink outlets, and the internal carriage."
        ]
      ],
      [
        "Remove only the designated packing material",
        [
          "A new cartridge may have tape or shipping protection that the instructions explicitly tell you to remove. Leave other seals and protective structures intact unless Epson says otherwise. Install the cartridge in its marked color position and press or latch it according to the model's diagram. Close the cover and allow the device to finish its recognition cycle."
        ]
      ]
    ]
  ],
  "guides--epson-printer-printing-wrong-colors": [
    "Why Is My Epson Printer Printing the Wrong Colors?",
    [
      [
        "What to check first",
        [
          "Make a simple color reference",
          "Compare the nozzle check",
          "Check paper and driver settings"
        ]
      ],
      [
        "Make a simple color reference",
        [
          "Choose a page with small solid blocks of cyan, magenta, yellow, black and a neutral gray. Save it as a PDF or use a known image. Print with an ordinary supported color preset on appropriate paper. Keep the page and note whether just one area looks wrong or every color is shifted."
        ]
      ],
      [
        "Compare the nozzle check",
        [
          "Print the model's nozzle check. If a color block is absent or individual lines are missing, follow supported normal cleaning and retest. Check the visible tank levels for EcoTank models or the displayed cartridge status for others. Do not use Power Cleaning merely because a photo looks different if the nozzle pattern is complete."
        ]
      ],
      [
        "Check paper and driver settings",
        [
          "Select the precise media type that matches the loaded paper. For glossy paper, confirm the printable side and supported profile. An inappropriate media setting can change how much ink is applied. Disable unusual presets such as deliberate color effects, monochrome or draft mode for the test. Start from a known default."
        ]
      ]
    ]
  ],
  "guides--epson-printer-ink-paper-lights-flashing": [
    "Why Are the Ink and Paper Lights Flashing on My Epson Printer?",
    [
      [
        "What to check first",
        [
          "Capture the complete sequence",
          "Find your model's indicator table",
          "Address the indicated condition first"
        ]
      ],
      [
        "Capture the complete sequence",
        [
          "Observe the power, ink, paper and wireless symbols from the front. Note which are solid, which flash at the same time, and which alternate. If available, open the Epson software's status monitor and copy the wording of the actual message. A short video of the lights can help you compare timing with the model manual."
        ]
      ],
      [
        "Find your model's indicator table",
        [
          "Use the full model identifier, not just EcoTank or WorkForce. Look up the product's light-status section from Epson. Specific patterns may indicate a jam, a cover or output setting, an ink problem, or a maintenance-box condition. Match all indicators before trying a fix."
        ]
      ],
      [
        "Address the indicated condition first",
        [
          "For a paper warning, check the tray and the accessible jam path using the correct instructions. For an ink warning, inspect the tank or cartridge status and refill or replace as specified. If the indication refers to waste-ink capacity, identify whether the printer has a user-replaceable maintenance box or requires service."
        ]
      ]
    ]
  ],
  "guides--epson-printer-not-printing-from-phone": [
    "Why Can’t I Print From My Phone to My Epson Printer?",
    [
      [
        "What to check first",
        [
          "Decide which mobile printing method you use",
          "Make the local network reachable",
          "Check local discovery permissions"
        ]
      ],
      [
        "Decide which mobile printing method you use",
        [
          "Epson offers model-dependent mobile apps and compatible models may support operating-system printing features. Check the exact product's supported methods. If a printer uses a particular Epson app, obtain it from the official app store; you should not need a generic so-called driver for the phone."
        ]
      ],
      [
        "Make the local network reachable",
        [
          "Ensure the printer is connected to the intended Wi-Fi network. Check the phone's network and avoid an isolated guest or workplace segment. If using Wi-Fi Direct, follow the printer's model-specific steps and join the DIRECT network, understanding that normal internet access may be interrupted temporarily."
        ]
      ],
      [
        "Check local discovery permissions",
        [
          "If Epson's supported app cannot discover your printer, inspect the app's permission settings for local networking or nearby devices where your phone provides them. Enable only what's needed for the trusted app. Return to the app and choose the printer by its exact name. Check for an old printer entry that belonged to a previous location."
        ]
      ]
    ]
  ],
  "guides--epson-printer-ink-smears-black-marks": [
    "Why Does My Epson Printer Leave Ink Smears or Black Marks?",
    [
      [
        "What to check first",
        [
          "Compare two sheets",
          "Examine the paper condition",
          "Check media and settings"
        ]
      ],
      [
        "Compare two sheets",
        [
          "Print a one-page text document on approved plain paper and keep the affected print. If the mark appears along a paper edge or on the back regardless of content, consider contact with ink in the paper path. If it follows the printed image, check media and print quality settings."
        ]
      ],
      [
        "Examine the paper condition",
        [
          "Use a fresh, flat sheet of the supported size. Photo paper that curls upward or is too thick for a selected feed may brush other surfaces. Confirm the printable side, and choose the correct paper source. Load only the quantity the model supports. If printing double-sided, check whether the first side had time to dry."
        ]
      ],
      [
        "Check media and settings",
        [
          "Select the actual media type, not a glossy preset for ordinary paper or an unsupported thick stock setting. Avoid changing several variables at once. Print one small test, compare both sides and note whether the original smear moves or disappears. Consult your model guide for supported drying time or thick-paper adjustments if offered."
        ]
      ]
    ]
  ],
  "guides--epson-printer-not-turning-on": [
    "Why Won’t My Epson Printer Turn On?",
    [
      [
        "What to check first",
        [
          "Check whether it is sleeping",
          "Verify the external connection",
          "Test the power source safely"
        ]
      ],
      [
        "Check whether it is sleeping",
        [
          "Observe the display and status lights. Press the normal power or wake control once and wait for a response. A dark screen on a low-power printer may be normal, but no indicator or movement at all after a reasonable wait is different. Make sure access doors are closed normally."
        ]
      ],
      [
        "Verify the external connection",
        [
          "Look at the cable from the wall to the printer. Ensure both plugs are properly seated, if the cord is removable. If the model uses an external adapter, use only the approved adapter. Stop if the cord is frayed, damaged, hot, or smells burnt. Never handle damaged electrical connectors."
        ]
      ],
      [
        "Test the power source safely",
        [
          "Unplug the printer and verify that the same outlet powers a known working, safe device. Check any power strip switch. If Epson's model instructions allow, connect the printer directly to a working outlet for the test. Do not open an outlet or electrical equipment."
        ]
      ]
    ]
  ],
  "guides--epson-et-2850-low-ink-after-refill": [
    "Why Does My Epson ET-2850 Still Say Low Ink After a Refill?",
    [
      [
        "Quick answer",
        [
          "Read the tank windows before trusting the display. The ET-2850 estimates remaining ink from usage and cannot directly measure the liquid in each tank.",
          "After filling the appropriate tank to the upper line, open Maintenance on the printer and choose Set Ink Level. Confirm the colors you actually refilled.",
          "If the tank is below the lower line, stop printing and refill it. Resetting the estimate alone leaves the tank just as empty as before."
        ]
      ],
      [
        "Compare the warning with the physical tank",
        [
          "Start at the printer while it is standing level. Look through the front windows in steady light and identify which color the message names. Black, cyan, magenta, and yellow have separate reservoirs. It is easy to remember filling black yesterday and assume today's low-ink message is about black, even though the display is asking about another color. Check them individually.",
          "The ET-2850 keeps track of ink use. Pouring ink into a tank changes the physical supply, but the printer needs the corresponding level update to keep its estimate useful. The reverse also matters. If someone previously reset all colors after filling only one, a computer can show plenty of ink while a tank is near the bottom. Use the actual lines on the tank as your reference."
        ]
      ],
      [
        "If the indicated color still needs ink",
        [
          "Use the correct bottle for this printer and color. Keep the printer on, close the document cover, and lift the scanner unit with both hands as shown in Epson's illustrated guide. Open the tank cover, read the on-screen precautions, and open just the cap for the color you are filling. Keeping the other tanks closed makes it easier to keep track of the refill.",
          "Match the bottle to the tank label. Remove its cap while upright, then seat it straight on the matching port without squeezing. Allow the ink to flow. When it reaches the upper line, lift the bottle away and cap it. Do not put it back into a full tank to try to empty the bottle. An unfinished bottle can be stored upright for the next refill.",
          "Close the tank cap securely. If a second color genuinely needs filling, repeat for that color before closing the tank cover and carefully lowering the scanner unit. Make a mental note of the colors that reached the upper line. That list matters more for the next step than the number of bottles you opened."
        ]
      ],
      [
        "Update the estimate on the ET-2850",
        [
          "From the printer's Home screen, select Maintenance, then Set Ink Level. Follow the display through the color selection and confirmation. Select the colors you filled to the upper line. If you topped off black alone, leave the other three out of that confirmation. Take a moment to reread the selection before accepting it, particularly if several colors were low when you started.",
          "If a bottle ran out partway through filling, don't tell the printer you have a full tank merely to dismiss a warning. Epson allows use with tanks below the upper line, but explains why completing the refill gives the most accurate monitoring. Check the physical level regularly and obtain the matching ink before it falls below the lower line."
        ]
      ]
    ]
  ],
  "guides--epson-ink-pad-end-of-life": [
    "What Does the Ink Pad Warning on My Epson Printer Mean?",
    [
      [
        "Quick Answer",
        [
          "Check the exact message: a warning that the pad is nearing its limit may allow temporary printing; an expired pad requires service as directed by Epson.",
          "Check if your model uses a user-replaceable Maintenance Box (such as ET-3850 or ET-4850).",
          "Ask Epson about pad service. A counter reset alone can allow waste ink to overflow."
        ]
      ],
      [
        "Why This Happens",
        [
          "Every time an Epson printer cleans its printhead, leftover ink drains into an internal sponge pad (or a removable maintenance box). When the counter reaches its safe limit, the printer stops to prevent ink from leaking onto your desk."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Note whether the alert says the ink pad is 'nearing' the end of its service life (a warning) or 'at' the end of its service life (a hard stop).",
          "Look at the back or bottom corner of your Epson printer or check your manual. Models like the ET-3850 and ET-4850 have a small screw-in Maintenance Box you can buy and replace yourself.",
          "Never tip or turn an Epson EcoTank upside down while moving it, because saturated waste ink pads can spill.",
          "For entry models without a removable box (such as ET-2800), contact Epson to discuss authorized service for the exact model and message. Do not assume a reset utility is available or appropriate."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "After replacing the maintenance box or servicing the pad, confirm the Ready light stays solid and print a test sheet."
        ]
      ]
    ]
  ],
  "guides--epson-et-2800-find-wifi-direct-name-and-password": [
    "Where Do I Find My Epson ET-2800 Wi-Fi Direct Name and Password?",
    [
      [
        "Quick Answer",
        [
          "Turn on Wi-Fi Direct on the ET-2800 screen under Wi-Fi Setup > Wi-Fi Direct.",
          "Choose Other Methods and then Other OS Devices. Use the down arrow to see the network name and password.",
          "Connect your phone to that network, print your saved file, then switch back to home Wi-Fi for internet."
        ]
      ],
      [
        "Why This Happens",
        [
          "Wi-Fi Direct lets your phone or laptop print directly to the Epson ET-2800 without a router, using connection details displayed on the printer or the supported iOS QR code."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Press Home and select Wi-Fi Setup with OK. Press the right arrow for Wi-Fi Direct, select it with OK, then press OK twice as prompted.",
          "For manual setup, select Other Methods, choose Other OS Devices and press the down arrow to display the current network name and password.",
          "Open Wi-Fi settings on your iPhone, Android, Windows PC, or Mac. Select the exact network name displayed on your printer and enter its current password.",
          "Open a saved photo or PDF and tap Print, or use the Epson Smart Panel app to send your print job."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print one saved photo or document over Wi-Fi Direct to confirm the phone and ET-2800 communicate cleanly."
        ]
      ]
    ]
  ],
  "guides--epson-printer-not-feeding-paper": [
    "Why Won’t My Epson Printer Pick Up Paper?",
    [
      [
        "Quick Answer",
        [
          "Remove old paper, fan 15 flat sheets, and reload below the fill line.",
          "Slide the paper edge guides snug without bending the paper.",
          "Follow the paper-feed procedure in the manual for your exact Epson model before attempting any cleaning."
        ]
      ],
      [
        "Why This Happens",
        [
          "When an Epson printer tries to print but fails to pull paper from the tray, the stack may be curled or overfilled, the paper guides may be too tight or loose, or paper dust has coated the rubber pickup roller."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "If your Epson has both a rear feed and a front cassette, confirm your computer print dialog selected the tray where you actually loaded paper.",
          "Take all paper out, flex and fan 15 fresh sheets of plain Letter or A4 paper, tap them flat on the table, and reload them cleanly against the back wall of the tray.",
          "Slide the plastic edge guides just until they touch the paper edges. Too tight bends the paper; too loose lets it skew.",
          "Check whether Epson lists roller cleaning as a user task for your model. Follow only that procedure, including any power and drying instructions. Otherwise skip this step and leave the rollers alone."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a 3-page document and confirm every sheet feeds cleanly on the first pull."
        ]
      ]
    ]
  ],
  "guides--epson-print-wrong-size-pdf": [
    "Why Does My Epson Printer Print PDFs at the Wrong Size?",
    [
      [
        "Quick Answer",
        [
          "In Adobe Reader or your browser, check the Paper Size and Scaling options before printing.",
          "Choose Fit (or Fit to Printable Area) so the PDF fills your paper cleanly, or Actual Size (100%) for exact forms.",
          "Confirm your Epson driver paper size matches the paper in the tray (Letter or A4)."
        ]
      ],
      [
        "Why This Happens",
        [
          "PDF forms print too small or get clipped when the PDF viewer uses 'Actual Size' on a differently sized page (like A4 vs. Letter), or when 'Shrink oversized pages' / wrong custom scaling is active."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open the PDF in Adobe Acrobat Reader and hover over the bottom-left corner (or open File > Properties) to see whether the document was created as Letter (8.5 x 11 in) or A4 (8.27 x 11.69 in).",
          "Press Ctrl + P (Windows) or Cmd + P (Mac). Under Page Sizing & Handling, choose Fit to shrink slightly to your paper, or Actual Size (100%) if printing a sewing pattern or ruler template.",
          "Open Printer Properties (or Page Setup). Check the original document size and the intended output paper size; the latter should match the physical paper you loaded.",
          "In the Epson driver More Options tab, make sure Reduce/Enlarge Document is unchecked unless you intentionally want it scaled."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm all borders, text, and form boxes fit cleanly inside the printed sheet at the expected size."
        ]
      ]
    ]
  ],
  "guides--epson-print-is-mirror-image": [
    "Why Is My Epson Printer Printing a Mirror Image?",
    [
      [
        "Quick Answer",
        [
          "Open Epson Printing Preferences > More Options and uncheck Mirror Image.",
          "On Mac, uncheck Mirror Image or Flip Horizontally in the Print dialog.",
          "Check your design app (like Canva, Photoshop, or Cricut) to confirm the image isn't flipped in the file."
        ]
      ],
      [
        "Why This Happens",
        [
          "A mirror setting in the Epson driver or the application can reverse everything on the page. A saved transfer-print preset is one possible cause, but the original artwork may also be flipped."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print a quick note from Notepad or Word with the word TOP and an arrow pointing right. If that also prints backwards, check the driver and the active print preset first.",
          "Open Windows Settings > Printers & scanners > your Epson printer > Printing preferences. Click the More Options tab, find Mirror Image, and uncheck it. Click Apply and OK.",
          "In the Mac Print screen, open Print Settings or Layout and uncheck Mirror Image / Flip Horizontally. Switch Presets back to Default Settings.",
          "If you saved a custom print preset for heat transfers, switch back to a normal Plain Paper preset for everyday documents."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Check that text reads normally left-to-right on the printed test page."
        ]
      ]
    ]
  ],
  "guides--epson-prints-pages-in-reverse-order": [
    "Why Does My Epson Printer Print the Last Page First?",
    [
      [
        "Quick Answer",
        [
          "Open Epson Printing Preferences > Main tab and uncheck Reverse Order (or check it if you prefer page 1 on top).",
          "Check the app print dialog (Word, Adobe Reader, Mac Preview) for a Reverse Pages option.",
          "Test with a 3-page numbered file before printing a long document."
        ]
      ],
      [
        "Why This Happens",
        [
          "Printing the last page first happens when the Reverse Order checkbox is turned on in the Epson print driver or inside Word/Acrobat so pages stack face-up from page 1 on top."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Create a quick 3-page document with big numbers 1, 2, and 3. Print it and watch which number leaves the printer first and which sits on top of the stack.",
          "Open Windows Settings > Printers & scanners > your Epson printer > Printing preferences. On the Main tab, look for Reverse Order and uncheck it (or toggle it to match your preferred stacking).",
          "In the Mac Print screen, open Paper Handling and set the page or sheet order to Normal instead of Reverse for your test.",
          "In Word (File > Options > Advanced > Print), make sure Print pages in reverse order is unchecked. In Adobe Reader, uncheck Reverse pages in the Print window."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Pick up the 3-page test stack and verify pages 1, 2, and 3 are in your preferred order."
        ]
      ]
    ]
  ],
  "guides--epson-print-preview-blank-pages": [
    "Why Does My Epson Printer Add an Extra Blank Page?",
    [
      [
        "Quick Answer",
        [
          "Check Print Preview in your app to see if the document itself ends with a blank page.",
          "Fan the paper stack in the tray so static doesn't pull two sheets at once.",
          "Inspect the Windows Separator Page setting if available. Leave shared office settings to the printer administrator."
        ]
      ],
      [
        "Why This Happens",
        [
          "Common causes include a trailing page in the document, a Windows separator sheet or two sheets sticking together in the tray."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Before printing, look at the page count in Print Preview. If a 2-page report shows 3 pages with page 3 blank, delete the extra empty lines or page break at the end of your file.",
          "Count how many sheets came out. If three one-sided pages used four sheets, watch the feeder during a second test to see whether two sheets enter together.",
          "Open Settings > Printers & scanners > your Epson printer > Printer properties > Advanced > Separator Page. Check for a configured file and record it before changing anything. Ask the administrator about shared queues.",
          "In the Epson driver’s Maintenance tab under Extended Settings, you can check Skip Blank Page so the printer ignores accidental blank pages sent by apps."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a 2-page document and confirm exactly two printed sheets come out with no extra blank sheet."
        ]
      ]
    ]
  ],
  "guides--epson-scan-crops-receipt": [
    "Why Does Epson Scan 2 Cut Off My Receipts or Photos?",
    [
      [
        "Quick Answer",
        [
          "Use Preview in Epson Scan 2 and adjust the scan box if your selected mode allows it.",
          "For a pale receipt, try a clean dark backing sheet on the flatbed if your model permits it.",
          "Switch Document Size from Auto Detect to a fixed size like Letter or A4."
        ]
      ],
      [
        "Why This Happens",
        [
          "Some Epson Scan 2 modes automatically choose the image boundary. Faint ink or white paper borders on receipts can fool Auto Cropping into cutting off the top or bottom."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open Epson Scan 2 and click Preview instead of scanning right away. If the preview is cropped, select a full-area preview or a fixed document size where available.",
          "Click and drag a box (marquee) slightly wider than your receipt or photo so no corner or total line gets clipped.",
          "Pale receipt edges can be difficult for automatic boundary detection to distinguish. If the scanner guide permits it, try a clean, thin dark sheet behind the receipt and compare the edge detection in Preview.",
          "In Document Size, switch from Auto Detect to Letter or A4, then crop cleanly afterward if you are scanning many small items."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open the saved scan and verify all four edges of the receipt are completely inside the frame."
        ]
      ]
    ]
  ],
  "guides--epson-blank-back-pages-duplex-scan": [
    "How Do I Skip Blank Pages in Two-Sided Scans With Epson Scan 2?",
    [
      [
        "Quick Answer",
        [
          "Open Epson Scan 2, select Main Settings, and check the Skip Blank Pages control.",
          "If your version offers a detection adjustment, try it on a mixed stack of three sheets.",
          "Avoid setting sensitivity too high if your back pages have faint pencil notes or stamps."
        ]
      ],
      [
        "Why This Happens",
        [
          "When scanning a mixed stack of one-sided and two-sided sheets in duplex mode, Epson Scan 2 saves every blank back side unless Skip Blank Page is turned on and tuned."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "In Epson Scan 2, set Scanning Side to Double-Sided, then look under Main Settings for Skip Blank Pages and choose the supported setting.",
          "If available, adjust the detection setting one step using the labels in your version. Check for lost notes and visible bleed-through.",
          "Put 3 sheets in the ADF: one two-sided page, one one-sided page, and one page with a light pencil note on the back.",
          "Check that the truly blank back side was dropped while the light pencil note was kept."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Compare the saved PDF against the originals; retain any uncertain page rather than losing a faint note."
        ]
      ]
    ]
  ],
  "guides--epson-et-2800-et-2803-stepped-vertical-lines": [
    "Why Do Vertical Lines Look Jagged on My Epson ET-2800 or ET-2803?",
    [
      [
        "Quick answer",
        [
          "Look at a printed table border. A line that shifts sideways in short sections is a different clue from a line with missing ink.",
          "Use plain paper and the EcoTank control panel to print the vertical alignment pattern.",
          "Select the best sample separately for each group, then reprint the same document at its original size."
        ]
      ],
      [
        "Check the shape of the defect",
        [
          "Make a simple page with a few lines of typed text and a table with thin borders. Use the application's table tool rather than a screenshot of a table. Include one bold heading and at least one long vertical border. Print one copy at normal size on flat, plain Letter paper. Mark the top of the finished sheet so you can compare the same edges after each test.",
          "Look closely where a vertical line crosses successive rows. Solid segments that jog left and right suggest alignment is worth checking. A whole column that leans together with the printed heading may instead mean the paper entered crooked. Missing sections or a color that disappears altogether call for a nozzle check. Alignment choices are hard to judge when parts of the test pattern are missing. Address the missing ink pattern first if you see gaps there too."
        ]
      ],
      [
        "Run vertical alignment on the printer",
        [
          "Extend the output tray and load a few clean sheets of plain paper in the rear feeder. Slide the edge guide against the stack without bending it. Read the display and clear any paper or printing error first. Choose a time when nobody else is trying to use the printer. The sheet it produces next belongs to the maintenance routine, so keep it separate from the original test page.",
          "From Home, select Maintenance with the arrow buttons and press OK. Choose Print Head Alignment, confirm, then choose Vertical Alignment. Press Start when prompted and let the pattern finish printing. Horizontal Alignment is a separate choice for a different direction of error. Selecting it because the steps in a crooked vertical line look like tiny horizontal ledges sends you through the wrong comparison.",
          "Lay the sheet on a flat surface under good light. Look at just the numbered samples in the group shown on the LCD. Pick the one that looks most solid, enter its number, and move to the next group. Your best choice in one row can be a poor choice in the next. Numbers in Epson's example show how to answer. The sheet from your own printer supplies the answers for your machine."
        ]
      ],
      [
        "Verify from Windows",
        [
          "Open the same test document in the same application. In Print, select the ET-2800 series printer and check that the paper size matches the sheets in the feeder. Use one page per sheet, normal scaling, and the same quality you used for the first print. Find the long border and bold heading again. Did the little sideways jumps disappear? Changing scale, paper, or font at this stage makes that question harder to answer.",
          "If a freshly created table looks clean but an invoice still looks rough, inspect the invoice at high magnification on screen. A logo or grid pasted into a PDF as a small bitmap can already have jagged edges. Ask for an export from the original document when possible. Another alignment pass cannot recover detail that was missing from the image before you printed it."
        ]
      ]
    ]
  ],
  "guides--epson-et-2850-envelope-address-sideways-off-edge": [
    "Why Does My Epson ET-2850 Print Envelope Addresses Sideways?",
    [
      [
        "Quick answer",
        [
          "Use one plain No. 10 envelope for the test. Center it in the rear feeder with the address side facing you and the flap edge on the left.",
          "Choose the envelope size in the document and again in the print dialog. A Letter-sized document can look correct on screen while putting the address outside the envelope.",
          "Compare one printed envelope with the preview. A rotated address, a missing line, and a crooked baseline each point to a different adjustment."
        ]
      ],
      [
        "Start with the envelope on your desk",
        [
          "Measure the envelope before opening a template. A standard business No. 10 measures about 4⅛ by 9½ inches. A greeting-card envelope or a shorter reply envelope may look close enough until the return address lands on the edge. For the test below, use a plain, flat No. 10 and a fictional address. Save preprinted or expensive stationery until one sample comes out correctly.",
          "Hold the envelope as the recipient would read it, and picture where the return and delivery addresses should go. Now look at the preview in your application. The page itself should be long and narrow. Two lines of perfectly placed text in the middle of a tall Letter-shaped preview mean the document is still a sheet of paper, whatever the printer says is loaded."
        ]
      ],
      [
        "Load the ET-2850 rear feeder",
        [
          "Remove the stack of ordinary paper and extend the rear paper support. Move the guides apart, then place one envelope in the center, short edge entering first. The smooth address face points up toward you and the flap edge goes on your left as you face the printer. Bring the guides gently against the sides. If the envelope bows between them, ease them apart a little.",
          "Set the feeder guard back in its working position and extend the output tray. If the printer asks for the paper size and type, choose the matching envelope settings. Epson illustrates this orientation in its rear-feeder instructions. Follow the diagram on this model even if your previous printer loaded envelopes from a front drawer with the address side facing down."
        ]
      ],
      [
        "Set the document size on Windows 11 or 10",
        [
          "In Word, open Mailings, choose Envelopes, and enter the sample addresses. Open Options and select the No. 10 size. If you use another application, start with its envelope template or set the page dimensions before placing the text. Leave a little space around the return address. Text placed flush against an edge may extend beyond the area the printer can cover.",
          "Open the print dialog and choose the ET-2850. In printing preferences, confirm the document or paper size matches the No. 10 envelope and choose Envelope as the media type when offered. Use one copy, single-sided, at the document’s intended size. Check the preview again. If the text is already sideways there, change the document orientation before rotating the envelope in the feeder."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-pro-9015e-vertical-lines-scans": [
    "Why Are There Lines on My HP OfficeJet Pro 9015e Scans and Copies?",
    [
      [
        "Quick answer",
        [
          "If a thin line appears only on scans from the document feeder, inspect and gently clean the narrow scanner glass and corresponding white backing. Compare a feeder scan, flatbed scan and ordinary print before changing ink or software."
        ]
      ],
      [
        "First, isolate where the mark comes from",
        [
          "Use one sheet of ordinary white US Letter paper with a few lines of text on it. Perform these three tests:",
          "Scan the sheet through the ADF and open the resulting file on your computer. Do not print it.",
          "Place the same sheet on the large flatbed glass, following its alignment marks, and scan it again.",
          "Print a different, clean digital document from the computer."
        ]
      ],
      [
        "Clean the narrow scanner glass",
        [
          "Turn the printer off using its power button, allow it to stop, then disconnect it from power. Remove paper from the ADF. Lift the scanner cover and look for the narrow glass strip adjacent to the larger flatbed scanning surface.",
          "Follow HP's cleaning guidance:",
          "Use a fresh, soft, lint-free cloth.",
          "If necessary, apply an appropriate glass cleaner to the cloth, never spray liquid directly onto the printer or glass."
        ]
      ],
      [
        "Locate a stubborn spot without guessing",
        [
          "If the line remains, scan a plain white sheet through the feeder and inspect the position of the mark in the digital file. Imagine that position across the width of the scan strip. Check the glass and white backing again for dried correction fluid, adhesive, dust or ink transfer. The mark's position is a clue, but scanning orientation may reverse left and right, so inspect the full strip rather than scraping a single location.",
          "Make only one careful cleaning attempt at a time, followed by a new test scan."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-pro-9015e-scan-usb-flash-drive": [
    "Why Won’t My HP OfficeJet Pro 9015e Scan to a USB Drive?",
    [
      [
        "Quick answer",
        [
          "Plug the drive into the printer, then select Scan and Memory Device on the touchscreen. A drive connected to the computer is a different destination.",
          "Try one plain page on the scanner glass and a spare, unencrypted drive with room for a new file.",
          "Wait until the USB port light stops blinking before removing the drive. Open the saved file on a computer to check the result."
        ]
      ],
      [
        "Run a one-page test at the printer",
        [
          "Write a distinctive word and today's date on a spare sheet. Place it face down on the glass, aligned with the corner mark. For this test leave the document feeder empty. Plug the flash drive into the printer's USB host port. The cable connection between a printer and a computer has a different purpose. Connecting a cable there will not make the computer's flash drive appear on the touchscreen.",
          "Touch Scan, select Memory Device and review the available options. Choose a format you can open on your computer, then touch Start Scan. Watch the touchscreen for a completion or storage message. The end of the scanner's movement is only one part of this operation. HP cautions that pulling a drive out while its port light is blinking can damage files on the drive."
        ]
      ],
      [
        "If the printer cannot use the drive",
        [
          "Check what normally happens when you plug the same drive into your computer. If it opens only after you unlock it, that matters. HP’s guide says the printer does not support encrypted flash drives. Leave work and personal files protected. Use a spare unencrypted drive with a nonconfidential test page if your organization permits it. For sensitive documents, use an approved computer-based scanning workflow instead.",
          "If the drive opens normally, check its available space. Try saving a small test document to it from the computer, safely eject it, reconnect it and open that document again. This checks whether the drive retains a new file. If the computer requests a format or repair, stop and protect any existing files before doing anything else. A second known-working drive is a better diagnostic tool than erasing the first one."
        ]
      ],
      [
        "If the printer finishes but the file seems to be missing",
        [
          "On Windows, open File Explorer and select the removable drive under This PC. Search the drive, including its folders, for the format you selected. Switch to Details view and sort by Date modified. An automatically assigned name can look quite different from the name of the original paper document. Open a likely match and look for the distinctive word you wrote.",
          "On a Mac, open Finder and select the drive under Locations. Search within that drive or browse its recently changed folders. Open the likely PDF or image in Preview. If two removable drives have similar names, safely eject the one you just checked and confirm that the expected item disappears from Finder. That small check can reveal a search in the wrong location."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-pro-9015e-load-legal-paper-tray": [
    "How Do I Load Legal Paper in My HP OfficeJet Pro 9015e?",
    [
      [
        "Quick answer",
        [
          "Empty the input tray and use its front-left release button to extend it for 8.5 × 14-inch Legal paper.",
          "Load plain paper short edge first, print side down. The extended portion of the drawer stays outside the printer even when correctly seated.",
          "Select Legal in the document and in the print dialog. Check the last line on one test sheet before printing a full packet."
        ]
      ],
      [
        "Extend the input drawer rather than the output support",
        [
          "Wait for printing to finish and pull out the input tray. Remove the remaining Letter sheets, including any single sheet lying at the bottom. Slide the width guides apart so you have room to see the base of the drawer. Locate the release near its front left. Press the button and extend the tray until it accommodates the longer sheet. The support that catches finished prints is a separate part.",
          "Lay a few flat Legal sheets in the tray in portrait orientation with the printable face down. Align the stack with its size marking and stay below the maximum height mark on the left. Bring the width guides gently against the edges. Look along the top sheet from the side. A visible hump or curled leading corner is a reason to take the stack out and seat it again.",
          "Slide the loaded tray back into the printer. HP’s manual illustrates the front extension projecting beyond the cabinet in the Legal position. Leave clearance for it on the desk and pull out the output support. If you meet a hard stop before the drawer seats, remove it and inspect the stack. Pushing harder can conceal a trapped sheet or damage the release."
        ]
      ],
      [
        "Windows 11 or Windows 10 still treats the page as Letter",
        [
          "Open the actual document and inspect its page setup. In a word processor, select Legal for the document size and check where the last paragraph falls. For a PDF, inspect the page dimensions in the PDF viewer. A document designed on Letter paper can legitimately leave three inches of blank paper at the end when printed at its original size.",
          "Choose Print and select the 9015e. Open its printer properties or preferences and look for the paper-size control. Choose US Legal or Legal, 8.5 × 14 inches, then return to the preview. Check orientation as well as size. If the printer asks what you loaded, confirm the matching size and media type. Send just the page with the lowest line or signature block."
        ]
      ],
      [
        "On a Mac, check the paper size saved with the job",
        [
          "Open the file in Preview or the application that created it. Choose Print and expand the settings if necessary. Select the OfficeJet and set Paper Size to US Legal. If a saved preset immediately returns the size to Letter, select the default settings and make the Legal choice again. Check the displayed page shape before clicking Print.",
          "Look at the scaling control if the entire page is present but unusually small. A Legal PDF reduced to fit Letter can leave a broad margin when that smaller image is sent to a Legal sheet. Compare the preview with the source file. Keep the original size when the form requires it, and check that the content fits within the printer’s printable margins."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-pro-9015e-no-fax-confirmation": [
    "Why Didn’t My HP OfficeJet Pro 9015e Print a Fax Confirmation?",
    [
      [
        "Quick answer",
        [
          "Before sending the document again, check the fax log for the destination, time and result.",
          "On the printer, open Fax, then Setup, Reports and Fax Confirmation. Choose On (Fax Send) to get a receipt for each outgoing fax.",
          "Test with one nonconfidential page and a recipient who can confirm delivery. Use plain paper and leave the output tray clear."
        ]
      ],
      [
        "Find the result of the fax you already sent",
        [
          "Start at the touchscreen. Open Fax, select Setup and open Reports. Select Print Fax Reports, then Last 30 Transactions Fax Logs and Print. Find the outgoing entry that matches your destination and the approximate time you sent the pages. A busy office might have several entries for the same number. Compare the page count too before deciding which entry belongs to you.",
          "If the entry reports success, save the log and ask the recipient to check their incoming faxes if delivery matters. If it reports a failed attempt, note the result and confirm the receiving number through a trusted contact. If there is no matching entry, establish how the document was sent. A fax submitted through a website or a mobile fax service can have its own history outside the OfficeJet."
        ]
      ],
      [
        "Turn on the right report for outgoing faxes",
        [
          "At the touchscreen, return to Fax, open Setup, select Reports and choose Fax Confirmation. Select On (Fax Send). For a shared machine that also needs incoming paperwork documented, choose the option covering both sending and receiving. A receive-only setting explains why the tray collects receipts during the day yet stays empty after you send a document yourself.",
          "HP also provides a separate Fax Error Reports setting in the Reports menu. Leave that decision separate from your confirmation setting. A sheet that appears only when a transmission fails is a clue that error reporting is active. Enabling success confirmations gives you a routine paper trail without needing a failure to trigger a printout."
        ]
      ],
      [
        "Decide whether the receipt should contain a page image",
        [
          "The 9015e can include an image on an outgoing confirmation. In Fax Confirmation, first enable reporting for sent faxes, then select the confirmation-with-image option if needed. Think about where the output lands. A plain receipt may be enough to record a transaction at a front desk, while a page image can expose part of a document to anyone collecting prints.",
          "Changing the report setting applies to subsequent transactions. For something you sent yesterday, start with the log and the receiving office. Record the time and number while the entry is easy to identify. Avoid faxing the same signed form a second time just to produce a new receipt with a different timestamp."
        ]
      ]
    ]
  ],
  "guides--hp-printer-connected-ready-but-not-printing": [
    "Why Won’t My HP Printer Print When It Says Ready?",
    [
      [
        "What to check first",
        [
          "Print something without the computer",
          "Follow the job on Windows or Mac",
          "Resolve a stalled job"
        ]
      ],
      [
        "Print something without the computer",
        [
          "Use the printer's information or maintenance menu to print a status report, following the controls in the model's manual. On an all-in-one, making a simple copy is another useful test. If the report or copy fails, look for paper, ink, cartridge or panel messages first. A successful local page tells you the printer itself can make a page; it does not prove that a computer can communicate with it."
        ]
      ],
      [
        "Follow the job on Windows or Mac",
        [
          "On Windows 11, go to Settings > Bluetooth & devices > Printers & scanners, choose the HP queue and open it. On macOS, choose the printer in System Settings > Printers & Scanners and open its queue. Send a short one-page document with only a sentence of text. Watch whether it appears and stays there. If it never appears, check the printer selected in the application's print dialog. Similar printer names can represent old or different connections."
        ]
      ],
      [
        "Resolve a stalled job",
        [
          "If the queue says Paused, resume it. Cancel only failed jobs you no longer need before retrying. If a job remains even after cancellation, check whether the printer has a visible warning or needs paper. Restart the printer and computer after saving open documents. HP's app has a Diagnose & Fix tool on supported Windows and Mac versions. Follow its results rather than applying every possible fix."
        ]
      ]
    ]
  ],
  "guides--hp-deskjet-paper-jam-stuck-paper": [
    "How Do I Clear a Paper Jam in My HP DeskJet?",
    [
      [
        "What to check first",
        [
          "Stop the job and make the printer safe",
          "Remove the paper without forcing it",
          "Inspect the accessible path"
        ]
      ],
      [
        "Stop the job and make the printer safe",
        [
          "Cancel the current job using its control panel or computer queue. Turn the printer off and unplug it before placing hands inside any accessible paper area. Remove loose sheets from its input tray so more paper cannot slide in while you work. If this happened just as the paper started feeding, look first at the entrance and guides."
        ]
      ],
      [
        "Remove the paper without forcing it",
        [
          "Look for a visible edge of the trapped sheet. If the manufacturer instructions allow removal from that opening, use both hands and ease it out in the normal direction of travel. If it resists, stop and consult the model's illustrated jam instructions. Open only doors designed for users. Some DeskJets provide a bottom or rear clearing area, while others use a cartridge access opening; positions differ."
        ]
      ],
      [
        "Inspect the accessible path",
        [
          "Check for folded paper corners, scraps from labels, or small foreign objects around the accessible tray and path. Never use a sharp tool to dig around the rollers, and do not touch the transparent plastic encoder strip near the carriage. If a sheet is completely inaccessible, arrange manufacturer service rather than dismantling the printer."
        ]
      ]
    ]
  ],
  "guides--hp-printer-printing-blank-pages": [
    "Why Is My HP Printer Printing Blank Pages?",
    [
      [
        "What to check first",
        [
          "Make a page directly from the printer",
          "Inkjet: check the supplies and print pattern",
          "LaserJet: inspect the toner installation"
        ]
      ],
      [
        "Make a page directly from the printer",
        [
          "If your model has a report or test-page command, print it without involving a computer. An all-in-one can also copy a page containing dark text. Examine whether every area is blank or whether only one color is missing. If the internal test has marks, the device can print; investigate the file, application and driver."
        ]
      ],
      [
        "Inkjet: check the supplies and print pattern",
        [
          "Inspect the cartridge or tank status. If a cartridge was just installed, confirm that the model accepts that supply and that any shipping tape was removed as its setup guide directs. Never open a sealed ink tank or remove a protective part that the manual tells you to leave in place. A supported print quality report can show which ink channel is affected. Use maintenance cleaning only when the pattern shows missing output, and avoid repeating it endlessly."
        ]
      ],
      [
        "LaserJet: inspect the toner installation",
        [
          "Turn the printer off and let hot areas cool. Check whether a new toner unit was prepared correctly, including removal of designated shipping transport pieces. Reseat it according to the model instructions without touching the drum surface. If a test page is still entirely blank, try the next supported diagnostic; do not open the laser assembly or fuser."
        ]
      ]
    ]
  ],
  "guides--hp-mac-color-option-missing": [
    "Why Is the Color Option Missing for My HP Printer on Mac?",
    [
      [
        "What to check first",
        [
          "Test the same page twice",
          "Inspect the selected preset",
          "Restart and re-add the correct printer"
        ]
      ],
      [
        "Test the same page twice",
        [
          "Choose a simple PDF with black, red, blue and green sections. Print one copy from the HP app if your model supports it, then open the same PDF in Preview and choose File > Print. Check the printer name and expand its print settings. If the first copy has colors but the second is gray, concentrate on the Mac queue rather than cleaning ink nozzles."
        ]
      ],
      [
        "Inspect the selected preset",
        [
          "Choose a default print preset instead of a saved draft or black-and-white preset. Depending on the driver, color mode may be under media, quality or printer options. If grayscale is a choice, disable it for the test. If there is no color setting at all, note whether more than one HP queue appears and whether one is the obsolete queue for a previous connection."
        ]
      ],
      [
        "Restart and re-add the correct printer",
        [
          "Restart the HP device and confirm the Mac can reach it on its intended network or USB connection. In System Settings > Printers & Scanners, note any important defaults and custom settings. Remove the affected printer entry, then add it back using the supported option for the exact model. Test another single page before proceeding. Removing the entry may clear its pending jobs and preferences."
        ]
      ]
    ]
  ],
  "guides--hp-deskjet-blinking-lights": [
    "What Do the Blinking Lights on My HP DeskJet Mean?",
    [
      [
        "What to check first",
        [
          "Record the light pattern",
          "Match the exact model",
          "Work through the indicated issue"
        ]
      ],
      [
        "Record the light pattern",
        [
          "Stand in front of the printer with the room lights on. Write down which icons blink and which stay lit. If there is a small display, note the complete error, including any letter and number. A flashing wireless icon after setup is different from a paper indicator flashing while a print job waits. Take a clear photo or a short recording for your own reference."
        ]
      ],
      [
        "Match the exact model",
        [
          "Look up the complete model number from the label or the printer information page. Search HP support for that model's blinking-light and error-code table. A guide for a DeskJet 2700 may differ from one for an ENVY or Smart Tank. Use the combination of lights, not just an icon that seems similar."
        ]
      ],
      [
        "Work through the indicated issue",
        [
          "When the paper message is active, check the tray, alignment and any accessible jam path according to the manual. When the cartridge icon is active, make sure the access door is closed, and check the actual cartridge message before removing anything. A setup or wireless light usually calls for finishing network setup rather than buying ink."
        ]
      ]
    ]
  ],
  "guides--hp-printer-wps-pin-setup": [
    "Where Is the WPS PIN on My HP Printer?",
    [
      [
        "What to check first",
        [
          "Decide how the printer should connect",
          "Identify the PIN being requested",
          "Prefer ordinary setup when possible"
        ]
      ],
      [
        "Decide how the printer should connect",
        [
          "For an ordinary shared home printer, connect it to your home router so your phone and computer can reach it. WPS push-button setup is an option only when both the router and printer offer it. A Wi-Fi Direct connection instead joins a device straight to the printer and can temporarily disconnect that device from its usual Wi-Fi network."
        ]
      ],
      [
        "Identify the PIN being requested",
        [
          "Read the exact dialog on the computer. If it says WPS PIN, watch the printer's own display or printed setup information for a code. A code generated for an active session may expire quickly. The number on an ink cartridge, the printer serial number and your router login password are not substitutes. Never send a PIN or Wi-Fi password to someone in a public chat."
        ]
      ],
      [
        "Prefer ordinary setup when possible",
        [
          "If the current PIN dialog times out, cancel it. Use the printer setup method described for your HP model, such as the HP app or wireless setup wizard on touchscreen models. Select the intended home network and enter its password locally. For routers that expose WPS only as a push-button session, use the manufacturer instructions rather than typing a guessed PIN."
        ]
      ]
    ]
  ],
  "guides--hp-printer-wifi-direct-password": [
    "Where Can I Find My HP Printer’s Wi-Fi Direct Password?",
    [
      [
        "What to check first",
        [
          "Confirm that direct printing suits you",
          "Find the current Wi-Fi Direct details",
          "Connect to the right printer"
        ]
      ],
      [
        "Confirm that direct printing suits you",
        [
          "If everyone in the household needs the printer throughout the day, standard router-based setup is generally more convenient. Direct printing can be helpful for a single device in a location without a shared network. The device may disconnect from normal internet access while joined directly to the printer."
        ]
      ],
      [
        "Find the current Wi-Fi Direct details",
        [
          "On models with a touchscreen, open the Wi-Fi Direct status or settings control. On supported models without a screen, look in the HP app's printer information or advanced settings, or consult the exact model guide for the network information report. The printer's current DIRECT name and password are the authoritative values. Do not rely on a default password copied from another model."
        ]
      ],
      [
        "Connect to the right printer",
        [
          "Open the device's Wi-Fi settings and select the DIRECT network whose name matches the printer you intend to use. Type the current password privately. The device may show that the network has no internet; that is expected for some direct connections. If the printer prompts for approval, accept only your own connection attempt, following the model instructions."
        ]
      ]
    ]
  ],
  "guides--hp-instant-ink-printer-cannot-print": [
    "Why Can’t I Print With HP Instant Ink?",
    [
      [
        "What to check first",
        [
          "Read the complete warning",
          "Check the connection without sharing credentials",
          "Review your own account securely"
        ]
      ],
      [
        "Read the complete warning",
        [
          "Open the printer's panel or HP app and note the exact message. Is it asking you to connect to the internet, resolve an account issue, or replace a cartridge? Do not conclude that your subscription is unpaid simply because printing stopped. A failed Wi-Fi connection and an enrollment problem can look similar from the computer."
        ]
      ],
      [
        "Check the connection without sharing credentials",
        [
          "Confirm your printer is connected to your actual network and that the network has internet access. If the router was changed, complete setup for your HP model. Restart the printer only when it is idle and not installing an update. If the printer has a connection or registration prompt, follow the official HP instructions."
        ]
      ],
      [
        "Review your own account securely",
        [
          "If the message clearly refers to Instant Ink, sign in to your account yourself using HP's official account site or app. Check whether that exact printer is listed and whether the account indicates an issue. Never disclose a payment card number, account password or one-time verification code to an independent troubleshooting service."
        ]
      ]
    ]
  ],
  "guides--hp-printer-not-turning-on": [
    "Why Won’t My HP Printer Turn On?",
    [
      [
        "What to check first",
        [
          "Confirm that it is actually off",
          "Inspect the external power connection",
          "Test the outlet safely"
        ]
      ],
      [
        "Confirm that it is actually off",
        [
          "Look for the power indicator, a faint display, and any fan or motor sounds. A printer in low-power sleep may wake when you press its power or home control once. Close the access doors normally. If the power button is pressed repeatedly while the printer is starting, it can be difficult to tell what state it has reached."
        ]
      ],
      [
        "Inspect the external power connection",
        [
          "Check that the wall plug and the printer-end connector are seated. If the printer has a separate external adapter, verify that it is the approved adapter for that model. Do not substitute an adapter with a similar-looking connector or different voltage. Avoid using a cord that is damaged, hot or smells unusual."
        ]
      ],
      [
        "Test the outlet safely",
        [
          "If there is any heat, smoke, sparking, damage or burning odor, stay clear and seek qualified help. Only if everything looks and smells normal, disconnect the printer and test the same outlet with a working device such as a lamp. If you use a power strip, confirm it is switched on. HP recommends a wall outlet for troubleshooting. Do not open an outlet or electrical panel, and stop if there is visible damage, smoke or a burning smell."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-scan-to-email-not-working": [
    "Why Won’t My HP OfficeJet Scan to Email?",
    [
      [
        "What to check first",
        [
          "Test the scanner independently",
          "Identify your model's email workflow",
          "Check the configured destination"
        ]
      ],
      [
        "Test the scanner independently",
        [
          "Place a non-confidential page on the glass and make a preview or a local file scan from the supported HP software. If the file appears clearly, the scanner and basic connection work. If the scan itself will not start, troubleshoot paper placement, scanner software and connectivity before dealing with email."
        ]
      ],
      [
        "Identify your model's email workflow",
        [
          "Some OfficeJet models support a direct SMTP scan-to-email profile configured in the printer's embedded web interface. Others send a scanned file through an app on a computer or phone. Look in the exact model's official user guide. If your device has no direct email profile, you cannot add that feature by borrowing instructions for a different OfficeJet."
        ]
      ],
      [
        "Check the configured destination",
        [
          "Send a small test using an address you control. Check spelling, PDF file size and the exact error displayed. If the scan reaches the email provider but is rejected, use the provider's official instructions for supported authentication and connection settings. Some providers require modern authentication or an account-specific app password if supported. Do not lower account security or share login codes."
        ]
      ]
    ]
  ],
  "guides--hp-envy-6055e-dim-edge-light": [
    "How Do I Dim the Light on My HP ENVY 6055e?",
    [
      [
        "Quick answer",
        [
          "Use the printer image in HP Smart on an Android phone or iPhone. Open Preferences and look for the light setting supported by your printer.",
          "Make the adjustment while the ENVY is ready and idle. A light that changes during setup or a paper error communicates a different condition.",
          "Leave the power and wireless buttons alone while comparing brightness. Turning off the printer also stops it from receiving the next print job."
        ]
      ],
      [
        "Identify the light before changing settings",
        [
          "Walk around to the front of the ENVY 6055e and look at the band of light across the printer. Now check the smaller lights near the controls. Which one is lighting up the room? Someone looking at a reflection on a white wall can easily mistake a small, flashing control light for the much wider glow along the front. Identify the source with the room lights on first.",
          "If the light appeared when you removed paper, opened the cartridge door, or started wireless setup, finish that task first. Look in the HP app for a message that explains what the printer needs. Dimming an ordinary ready light is a comfort preference. It cannot clear a missing-paper message or finish a connection that is waiting for a network password."
        ]
      ],
      [
        "Open the setting for the correct ENVY",
        [
          "HP documents the brightness control for the ENVY 6000e family in its mobile app instructions. Use a phone or tablet on the same local network as the printer. From the HP Smart home screen, tap the picture of the ENVY. If two printers have similar names, check the model and identifying information on the details screen before you change a preference. A successful change on the wrong printer can look like an app failure.",
          "Open Preferences and look for the option that controls lighting. The wording and available choices can vary with the app and firmware. Note the starting selection. Choose a lower available level and confirm the change if prompted. Leave volume alone for now. Changing one setting makes it much easier to tell whether the light you noticed is the one under this control."
        ]
      ],
      [
        "Compare the result in the room where it matters",
        [
          "Wait until the printer is idle again, then look at the same wall or shelf from the same chair. Avoid judging the result while your phone screen is shining on the front panel. If the glow is comfortable, send a short job. Confirm the page comes out, then see whether the light returns to the preferred brightness after printing. There's no need to clear the queue for this test.",
          "If you still see a bright spot, open the preference again and see whether the lower selection was retained. A retained setting and one conspicuous control light suggest you may be looking at a status indicator. A preference that reverted, or an app that now lists the ENVY as unavailable, calls for checking the selected printer and connection before you try again."
        ]
      ]
    ]
  ],
  "guides--hp-deskjet-2755e-envy-6055e-officejet-pro-9015e-wifi-setup": [
    "How to Set Up Wi-Fi on an HP 2755e, 6055e or 9015e",
    [
      [
        "Quick Answer",
        [
          "Check whether the printer is already connected before restoring Wi-Fi setup mode.",
          "Use the touchscreen Wireless Setup Wizard on OfficeJet Pro 9015e, or HP Smart on DeskJet and ENVY.",
          "Check the current network name on a wireless report or the printer display."
        ]
      ],
      [
        "Why This Happens",
        [
          "The printer may remember an old network name or password. If it already joined the new network, the computer might still be looking for its old address. Check its connection status before you reset anything."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Turn on the printer. Press and hold the Wireless button and the Cancel (X) button together for 5 seconds until the power light blinks. Wait for the blue Wireless light to blink continuously before continuing setup.",
          "Touch and hold the Wi-Fi button on the back of the printer for 5 seconds until the edge light turns purple and pulses. This puts the ENVY 6055e into setup mode.",
          "On the 9015e touchscreen, swipe down to open the dashboard, tap the Wi-Fi icon > Settings > Wireless Setup Wizard. Pick your Wi-Fi network name and type the password carefully.",
          "Open HP Smart on your Windows PC, Mac, iPhone, or Android phone. Tap Add Printer, select your HP model, and enter your Wi-Fi password when asked."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a test document from your computer or phone over Wi-Fi without any USB cable plugged in."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-printhead-problem": [
    "How Do I Fix a Printhead Error on My HP OfficeJet?",
    [
      [
        "Quick Answer",
        [
          "Write down the exact wording on the printer screen before removing any parts.",
          "Check whether the display identifies a specific cartridge or the whole printhead.",
          "Follow the reset procedure for your model before considering removal of any part."
        ]
      ],
      [
        "Why This Happens",
        [
          "The printer has been unable to recognize or use the printhead. Several conditions can look alike on the display, including a seating problem after a supply change and a fault that requires service."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Read the entire message, including any code. If a specific color or cartridge number is listed, check the cartridge instructions for that error before treating it as a printhead failure.",
          "If HP directs you to check a cartridge, use the normal access door and wait for the carriage to stop. Follow the illustrated instructions for that slot. Leave electrical contacts and ink openings untouched.",
          "Wait for any update to finish. Follow the power reset instructions for your exact OfficeJet and message. Once the printer restarts, allow it to finish initializing and check whether the same warning returns.",
          "Check the official model instructions for a user-accessible printhead and a reseating procedure. If neither is shown, leave the assembly in place. Avoid lifting a latch or wiping electrical contacts based on photos of a different printer."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a Print Quality Diagnostic Page and confirm all colors (Cyan, Magenta, Yellow, Black) appear cleanly without errors."
        ]
      ]
    ]
  ],
  "guides--hp-laserjet-faded-prints": [
    "Why Are My HP LaserJet Prints So Faint?",
    [
      [
        "Quick Answer",
        [
          "Print a Configuration or Demo Page from the printer itself to test hardware vs. computer settings.",
          "Turn off EconoMode or Toner Saver in your print settings.",
          "Check the supplies report before you remove any toner cartridge."
        ]
      ],
      [
        "Why This Happens",
        [
          "Faded pages can result from an economy print setting, a supply nearing the end of its life, unsuitable paper or another printer fault."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Print a Configuration Page or Demo Page using the report option for your LaserJet. If its text is sharp and dark, check the file and print settings before replacing supplies.",
          "In Windows, open Printing Preferences for your printer. Look for EconoMode on a quality or paper tab, if available. Turn it off for one test. Leave density at its original setting so you can tell which change helped.",
          "If HP recommends redistributing toner for your cartridge, follow its handling instructions and reinstall the cartridge. Keep it level, away from strong light, and avoid touching the drum. Do not open the cartridge housing.",
          "Using damp paper or setting the driver to Heavy/Rough when printing on standard plain paper can make toner look washed out. Set paper type to Plain."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a page with bold letters and a few small black shapes spread across the sheet. Check that they are uniformly dark."
        ]
      ]
    ]
  ],
  "guides--why-my-laserjet-keeps-jamming": [
    "Why Does My HP LaserJet Keep Jamming?",
    [
      [
        "Quick Answer",
        [
          "Note where the sheet stops (tray, inside under toner, or rear exit) to find the problem area.",
          "Load a flat stack of supported paper and adjust the guides without bending the edges.",
          "Use the jam location on the display to find the right access point in your model manual."
        ]
      ],
      [
        "Why This Happens",
        [
          "Repeated jams in an HP LaserJet happen when paper is curled or damp, when the tray is overfilled or guides are too tight, when a tiny torn scrap is hidden in the rear door, or when rubber pickup rollers are dusty."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Follow the indicated access steps for your model. Follow HP’s power and cooling precautions before opening any door. The fuser can be very hot. Never reach into the fuser or force a sheet that resists removal.",
          "Take out the existing stack and check the tray for small scraps. Tap a fresh stack on a flat surface to align the edges and load it below the fill line. Adjust both guides to touch the paper lightly.",
          "In your print dialog, confirm the paper size (Letter or A4) and paper type (Plain vs. Labels or Cardstock) match what is in the tray. Unsupported thick paper or a mismatched media setting can contribute to feeding or fusing problems.",
          "Check the accessible tray for loose paper or labels. Use a roller cleaning procedure only when HP specifies it for this printer. Leave internal rollers, sensors and hot parts alone."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a 5-page plain text document continuously with zero jams or crooked feeds."
        ]
      ]
    ]
  ],
  "guides--hp-laserjet-duplex-back-upside-down": [
    "Why Does My HP LaserJet Print the Back of Each Sheet Upside Down?",
    [
      [
        "Quick Answer",
        [
          "For normal portrait documents (pages that flip like a book), choose Flip on Long Edge.",
          "Use short-edge binding for a landscape report that turns at the side or a portrait calendar that flips upward. A top-bound landscape calendar uses the long edge.",
          "Test with a 2-page numbered document before printing a full report."
        ]
      ],
      [
        "Why This Happens",
        [
          "When the back side of a two-sided print is upside down, the two-sided (duplex) setting is using Short-Edge binding instead of Long-Edge binding (or the reverse for landscape pages)."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Look at your document. Tall pages are Portrait, and wide pages are Landscape. Decide where the binding will go and check whether that side is the longer or shorter edge of the sheet.",
          "Click File > Print > Printer Properties (or Preferences). Look for Print on Both Sides and change it from Flip on Short Edge to Flip on Long Edge for normal portrait pages.",
          "In the Mac Print window, click Layout or Duplex Printing and switch Two-Sided from Short-Edge Binding to Long-Edge Binding.",
          "Programs like Microsoft Word, Chrome, and Adobe Reader have their own Two-Sided dropdown right in the print screen. Make sure the app setting matches your printer preference."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Flip the printed test sheet like a book and confirm page 2 is upright and easy to read."
        ]
      ]
    ]
  ],
  "guides--hp-officejet-color-document-prints-gray": [
    "Why Does My HP OfficeJet Only Print in Black and White?",
    [
      [
        "Quick Answer",
        [
          "Make a color copy on the printer glass to test if the printer itself can print color.",
          "Turn off Print in Grayscale in your Windows or Mac print dialog.",
          "Check color ink levels and replace any empty color cartridge."
        ]
      ],
      [
        "Why This Happens",
        [
          "An HP OfficeJet prints color files in gray when Grayscale or Black Ink Only is turned on in the print settings, when Windows uses a printer entry that lacks the normal color options, or when a color cartridge is empty or clogged."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Put a colorful page on the scanner glass and start a color copy from the OfficeJet controls. If the copy comes out in full color, the printer can reproduce color. Check the document, app and selected print settings next.",
          "Open File > Print > Printer Properties > Paper/Quality or Color tab. Uncheck Print in Grayscale and select Color. Also check the app print window (such as Chrome or Word) for a Black & White dropdown.",
          "In the Mac Print screen, uncheck Black & White or open Presets and switch back to Default Settings instead of a saved grayscale preset.",
          "Check estimated ink levels in the HP app. Some two-cartridge printers can use black alone when the tri-color cartridge is removed. Other models require all supplies to be present and usable. Check the message on yours."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Print a simple color picture or a web page with blue and red text to confirm full color returns."
        ]
      ]
    ]
  ],
  "guides--hp-paper-size-mismatch-letter-a4": [
    "How Do I Fix an HP Paper Size Mismatch Between Letter and A4?",
    [
      [
        "Quick Answer",
        [
          "Check whether your tray holds Letter (North America) or A4 (UK, Australia, Europe).",
          "Change the paper size in the printer screen or HP Smart tray settings to match.",
          "Set the same paper size in Word, Adobe Reader, or your browser before printing."
        ]
      ],
      [
        "Why This Happens",
        [
          "A Paper Size Mismatch error happens when the paper size loaded in the printer tray (such as US Letter 8.5 x 11 in or UK/AU A4) does not match the size your document or HP printer software expects."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Look at the paper wrapper or measure a sheet. US Letter is 8.5 x 11 inches (216 x 279 mm), while A4 is slightly taller and narrower (210 x 297 mm).",
          "If the printer prompts for size when the tray closes, confirm what you loaded. On supported models look for tray and paper settings on the panel or in the HP app under Advanced Settings. Some printers rely on the print dialog instead.",
          "Before clicking Print in Word, Chrome, or PDF Reader, click More Settings or Page Setup and confirm Paper Size is set to Letter or A4—matching your tray.",
          "In the printer preferences, confirm the default paper size. Check Device Settings if your driver shows tray-specific information there. A job can still override those choices, so confirm the paper size when printing an existing document."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Send a 1-page document and confirm it prints immediately without stopping for a paper mismatch prompt."
        ]
      ]
    ]
  ],
  "guides--hp-print-job-stuck-after-cancel": [
    "How Do I Cancel a Stuck HP Print Job in Windows?",
    [
      [
        "Quick Answer",
        [
          "Cancel your own job in the queue first. On a personal Windows PC, restart Print Spooler only if cancellation stalls.",
          "Clearing the spool folder discards pending jobs across local queues. On a shared or managed computer, contact your administrator before changing the service or deleting anything.",
          "If the printer is idle and no update is running, restart it before sending one test page."
        ]
      ],
      [
        "Why This Happens",
        [
          "When you cancel a large or failed print job, Windows Print Spooler can freeze while waiting for the printer to respond, leaving the job stuck on Deleting."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Press Windows + R, type services.msc, and press Enter. Scroll down to Print Spooler, right-click it, and choose Restart. Check your print queue to see if the stuck job vanished.",
          "Only proceed if you manage this PC, have saved your files and can discard all its queued print jobs. If the job still says Deleting, go back to services.msc, right-click Print Spooler, and click Stop. Open File Explorer and go to C:\\Windows\\System32\\spool\\PRINTERS (click Continue if asked for permission). Delete all files inside that folder, then go back to services.msc and click Start on Print Spooler.",
          "When the HP printer is idle and no update is running, switch it off for at least 60 seconds, then turn it back on. Check the printer display for remaining jobs.",
          "Open System Settings > Printers & Scanners > your HP printer > Open Print Queue, click the X next to the stuck job, and restart the Mac if it stays frozen."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open the print queue and confirm it is completely empty, then print a 1-page test."
        ]
      ]
    ]
  ],
  "guides--hp-wifi-direct-phone-loses-internet": [
    "Why Does My Phone Lose Internet When I Use HP Wi-Fi Direct?",
    [
      [
        "Quick Answer",
        [
          "Download or save the file you want to print before connecting to HP Wi-Fi Direct.",
          "Connect to the DIRECT-xx-HP network, print your saved file, then switch back to your home Wi-Fi.",
          "For normal everyday printing with internet, connect the printer to your home Wi-Fi router instead."
        ]
      ],
      [
        "Why This Happens",
        [
          "HP Wi-Fi Direct creates a private Wi-Fi signal directly from the printer itself, with no internet router attached. That connection does not carry web traffic. Your phone may still browse using cellular data."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "If you need to print an email, boarding pass, or webpage, save it as a PDF or screenshot on your phone before switching Wi-Fi networks.",
          "On your phone, open Wi-Fi settings and select the network starting with DIRECT- followed by your HP model name. Enter the Wi-Fi Direct password printed on your printer information page.",
          "Open the saved PDF or photo on your phone, tap Share > Print (iPhone) or Menu > Print (Android), select your HP printer, and print.",
          "Right after printing finishes, go back to your phone Wi-Fi settings and choose your normal home or office Wi-Fi network so internet access returns."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Open a webpage on your phone after switching back to home Wi-Fi to confirm internet works normally."
        ]
      ]
    ]
  ],
  "guides--hp-word-extra-blank-page-at-end": [
    "Why Does My HP Printer Add a Blank Page After a Word Document?",
    [
      [
        "Quick Answer",
        [
          "Check File > Print Preview in Word to see if the blank page is already inside the file.",
          "Turn on Formatting Marks (the ¶ icon) in Word and delete extra empty lines or page breaks.",
          "Inspect Separator Page in Windows Printer Properties if it happens in every app. Ask the administrator before changing a shared queue."
        ]
      ],
      [
        "Why This Happens",
        [
          "An extra blank page after a Word document often comes from hidden empty lines, a trailing page break, or a table reaching the very bottom of the last page—not a printer defect."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Open File > Print in Microsoft Word and look at the page counter at the bottom, such as 1 of 2. If page 2 is blank on screen, Word is telling your HP printer to print that blank page.",
          "On the Home tab in Word, click the Show/Hide ¶ button. Scroll to the very bottom of your document and delete any extra ¶ symbols, spaces, or Page Break lines.",
          "Word always puts one empty paragraph after a table. If a table fills the whole page, that hidden line spills onto a blank next page. Reduce the bottom page margin slightly or set that trailing line to 1 pt font size.",
          "If a blank page prints after every app (Word, Chrome, and PDFs), open Printer Properties > Advanced > Separator Page in Windows and check whether a separator file is configured."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Check Print Preview to confirm the total page count dropped by one, then print the document."
        ]
      ]
    ]
  ],
  "guides--hp-printout-tiny-four-pages-sheet": [
    "Why Does My HP Printer Print Four Tiny Pages on One Sheet?",
    [
      [
        "Quick Answer",
        [
          "Look for Pages per sheet in your Print window and set it back to 1.",
          "Check both the app print screen and HP Printing Preferences.",
          "Test with a 2-page document to confirm full-size printing returns."
        ]
      ],
      [
        "Why This Happens",
        [
          "Printing four miniature pages on one sheet happens when the Pages per Sheet (N-up) layout setting is set to 4 instead of 1 in your browser, PDF viewer, or HP print preferences."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "In Chrome or Edge, expand More settings and select one page per sheet. In Word, look for the pages per sheet choice under Print settings. In Acrobat Reader, select Size in place of Multiple.",
          "Open Printers & scanners in Windows Settings, select your HP printer, and open Printing preferences. Open the Layout or Finishing tab and set Pages per Sheet to 1.",
          "In the Mac Print screen, open the Layout section and make sure Pages per Sheet is set to 1, then save or use Default Settings.",
          "While in the print window, also check that Scale is set to 100% or Fit to Printable Area so text is not shrunk to one corner."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Confirm each printed page fills a full sheet at normal readable size."
        ]
      ]
    ]
  ],
  "guides--hp-webpage-prints-with-missing-right-edge": [
    "Why Does My HP Printer Cut Off the Right Side of Web Pages?",
    [
      [
        "Quick Answer",
        [
          "Change Scale from Default/100% to Fit to Printable Area or Shrink to Fit in your browser.",
          "Switch Orientation to Landscape for wide tables and bank statements.",
          "Check the Print Preview image before sending the job to your HP printer."
        ]
      ],
      [
        "Why This Happens",
        [
          "Webpages and wide tables often extend past normal paper width. When the browser prints at 100% scale, anything wider than the paper margin gets sliced off on the right."
        ]
      ],
      [
        "Step-by-Step Fix",
        [
          "Press Ctrl + P (Windows) or Cmd + P (Mac) and look closely at the preview on the right. If the right edge is cut off on screen, the printer will also cut it off.",
          "In Chrome or Edge, expand More settings. In Safari, look for scaling in the Mac print dialog. Change Scale from Default to Custom and try 85% or 80%, or select Fit to Printable Area until all columns appear in the preview.",
          "If reducing scale makes text too tiny, change Layout from Portrait to Landscape so the paper prints sideways with much more width.",
          "For sites that offer a reader or print-friendly view, check that it contains every required detail. Save a PDF to inspect the layout before using paper."
        ]
      ],
      [
        "How to Confirm It Is Fixed",
        [
          "Look at the final Print Preview and print one page to confirm every column and right-side number appears cleanly."
        ]
      ]
    ]
  ],
  "guides--hp-envy-6055e-single-cartridge-mode": [
    "Can I Print With Just One Cartridge in My HP ENVY 6055e?",
    [
      [
        "Quick answer",
        [
          "A 6055e can print with one cartridge installed. First check which cartridge is actually in the carriage.",
          "Use a black cartridge alone for a text draft. With only the tri-color cartridge, black lettering may look lighter.",
          "Compare one local color copy with one computer print before changing software or ordering supplies."
        ]
      ],
      [
        "Identify the cartridge that remains",
        [
          "Look at the model name on the printer and confirm it says ENVY 6055e. A LaserJet uses toner, and an ink-tank machine has a different supply system. On the ENVY, open the cartridge access area with the printer on and let the carriage come to rest. Read the labels on the installed cartridges. Avoid touching the copper contacts or nozzle surfaces. Close the access area before trying to print.",
          "If you intentionally removed the tri-color cartridge, the printer has no color ink available. A software setting cannot produce a blue signature or yellow highlight from the black cartridge. If you removed black instead, the remaining cartridge can combine its colors to make dark text. Compare the darkness with the requirements of the document. A draft for proofreading and a barcode someone must scan deserve different acceptance tests."
        ]
      ],
      [
        "Make a small test you can interpret",
        [
          "Use an ordinary sheet with a few black words and two visibly different colors as your original. Put it on the scanner glass and start a color copy from the printer. Write down what came out and which cartridge was installed. This copy bypasses the computer, application, and print queue. A grayscale copy with only black installed is the expected result. Reconnecting Wi-Fi would add work without restoring color.",
          "Now print one page of the actual document. For a label, check the smallest address text, the quiet white margin around the barcode, and the edges of the bars. For a chart, see whether the legend still distinguishes the categories. If several shades blend together, use text labels or different line styles in the source, or wait for the replacement. Avoid printing an entire stack to find out whether the first sheet was usable."
        ]
      ],
      [
        "Windows 11 and Windows 10",
        [
          "Open the document and choose Print. Select the ENVY 6055e queue you normally use, then open Printer properties or Preferences if the application offers it. When both cartridges are installed and the local copy contains color, check whether grayscale or black-and-white printing is selected. Choose color for this job and print the test page again. The available controls depend on the driver and application.",
          "If only one program loses color, open a color photograph in a second program and print a small copy. A successful color photo points toward the original job or its saved preferences. Check whether the document itself uses black-only formatting. If the photo and local copy both lack color, go back to the cartridge labels before removing a working printer queue."
        ]
      ]
    ]
  ],
  "guides--hp-envy-6055e-slow-printing-quiet-mode": [
    "Why Is My HP ENVY 6055e So Slow in Quiet Mode?",
    [
      [
        "Quick answer",
        [
          "Watch the first two sheets. A long wait before paper moves and a slow, steady trip through the printer have different causes.",
          "For a fair test, use ordinary Letter paper and the standard quality setting HP calls Better in the ENVY 6000e manual. Print the same document twice.",
          "In the printer’s advanced settings, open Settings, then Preferences, then Quiet Mode. Switch it off, apply the change, and send a fresh job."
        ]
      ],
      [
        "Notice when the slowdown starts",
        [
          "A two-page grocery list is a better speed test than a family photo. Type a few lines on each page, use black text, and leave out pictures. Open the output support and stay by the printer while you send the job. Note when the first sheet starts moving, when it finishes, and how soon the second one follows. You can usually hear the difference between waiting for a job and printing one quietly.",
          "If the ENVY sits idle while the computer says it is looking for the printer, investigate the connection or print queue first. If paper starts promptly but advances in short, gentle passes all the way down both pages, Quiet Mode is worth checking. A delay confined to waking up for the first page is a poor reason to change a setting that affects everyone using the printer."
        ]
      ],
      [
        "Check whether this job qualifies",
        [
          "On the ENVY 6055e, Quiet Mode applies to plain paper at the Better quality setting. HP excludes Draft, Best, photos and envelopes from this feature. A full-page photograph can therefore take just as long with Quiet Mode off. Likewise, a test in Draft can show little change even when Quiet Mode was responsible for slow everyday documents. Keep a note of the original media and quality selections before changing them.",
          "Use single-sided output for this comparison. With two-sided printing, the printer has to handle the sheet again, and the pause before the second side makes it hard to judge carriage speed. If you need two-sided output for everyday work, you can switch it back on after testing. Load enough paper to finish both copies without opening the tray midway."
        ]
      ],
      [
        "Change the printer setting",
        [
          "From the HP app on a device that can already see the printer, select the ENVY and open its advanced printer settings. If using the printer’s embedded web server directly, use the local address shown in the printer’s network information. Check that the page identifies your ENVY before changing anything, particularly in an office with two printers. In Settings, look under Preferences for Quiet Mode, choose Off, and click Apply.",
          "On a phone or tablet running HP Smart, the ENVY 6000e manual also describes tapping the printer image and selecting Quiet Mode. Use whichever route shows the control for your device. Changing the volume of alerts affects the sounds you hear when using the controls. It does not tell you whether the print mechanism is running in Quiet Mode."
        ]
      ]
    ]
  ],
  "guides--hp-cartridge-not-recognized": [
    "Why Won’t My HP Printer Recognize the Ink Cartridge?",
    [
      [
        "Quick answer",
        [
          "Record the exact cartridge warning and the affected color.",
          "Verify the supply number and region against the manual for your exact HP model.",
          "Reseat the cartridge safely and use HP’s model-specific contact-cleaning guidance if needed."
        ]
      ],
      [
        "Why an HP printer rejects a cartridge that looks correct",
        [
          "A cartridge error means the printer cannot accept or communicate with an ink supply. It is not the same as a low-ink message. Your first clue is the exact wording on the printer screen or in the HP app. Write down whether it says incompatible, missing, cartridge problem, or not recognized. Note whether the message identifies black, tri-color, or one particular color. Take a photo of the warning for your records if you need to contact HP.",
          "If the problem began immediately after installing ink, inspect the new supply first. If the same cartridge printed normally last week and now fails, consider its installation, electronic contacts, and recent changes to the printer. Do not buy another set of cartridges before you know which supply is affected."
        ]
      ],
      [
        "Step 1: Confirm the exact cartridge specification",
        [
          "Use the full printer model designation, not simply the words DeskJet or ENVY printed on the front. Find the model information on the printer label, status report, or HP app. Look up that model on HP's support website and check the compatible cartridge number in your country. Similar-looking cartridges are not necessarily interchangeable.",
          "Compare the number on the box with the number on the cartridge itself. XL identifies higher capacity within some cartridge families; it does not mean every XL cartridge fits your machine. Regional supplies can also differ. If you recently moved the printer between countries or purchased ink from another market, check the regional compatibility with HP rather than trying to force a cartridge into place. HP explains the possible regional and connection causes in its cartridge troubleshooting guide."
        ]
      ],
      [
        "Step 2: Reinstall the affected cartridge",
        [
          "Find the replacement instructions for your model. Some printers have a carriage behind an access cover, while other printers use individual supply bays.",
          "Open the appropriate access door and wait for the moving parts to stop if the manual requires the printer to be on. Never force the carriage.",
          "Release only the supply indicated by the warning. Check for the packaging or tape that the model's installation instructions say must be removed.",
          "Keep your fingers away from the ink openings and electrical contacts. Match the supply to the correct labeled slot and seat it using the model's instructions."
        ]
      ]
    ]
  ],
  "guides--hp-printer-not-printing-black": [
    "Why Won’t My HP Printer Print in Black?",
    [
      [
        "Quick answer",
        [
          "Print a print quality report to see whether black is missing on the test page too.",
          "Clean the printhead from HP Smart or the printer's tools menu.",
          "Check the black cartridge level and grayscale setting before replacing anything."
        ]
      ],
      [
        "Print a print quality report",
        [
          "From the printer's control panel or the HP Smart app, print the Print Quality Report (sometimes called a print quality diagnostic page). If black is missing on the report too, investigate the black ink delivery system and the printer rather than the document. If the report looks fine, the problem is a setting or the document."
        ]
      ],
      [
        "Check the black ink",
        [
          "Check the estimated ink level in HP Smart or on the printer display. If the model uses a newly installed cartridge, inspect the shipping protection specified in its installation instructions and reseat it as documented."
        ]
      ],
      [
        "Clean the printhead",
        [
          "In HP Smart, open Printer Settings and then Print Quality Tools, or open the Tools menu on the printer.",
          "Choose Clean Printhead and let it finish. A cleaning page prints.",
          "If black is still faint, run the next cleaning level, then stop. Repeated cleaning uses a lot of ink."
        ]
      ]
    ]
  ],
  "guides--hp-printer-not-printing-from-iphone": [
    "Why Can’t I Print From My iPhone or iPad to My HP Printer?",
    [
      [
        "Quick answer",
        [
          "Put the iPhone and the HP printer on the same Wi-Fi network.",
          "Use the Share button and choose Print to find the printer with AirPrint.",
          "Restart the printer and router when convenient, and check whether the iPhone permits access to local network devices."
        ]
      ],
      [
        "How iPhone printing works",
        [
          "iPhones print with AirPrint, which is built into iOS and most HP wireless printers. You don't need an app: open a photo or document, tap the Share button, then Print, and choose your HP printer."
        ]
      ],
      [
        "Step 1: Check the network",
        [
          "The iPhone and printer must be on the same Wi-Fi network. Guest networks often block printing.",
          "If you use a VPN, check whether its approved settings allow local network access.",
          "Print the printer's wireless test report to confirm it is connected and note its IP address."
        ]
      ],
      [
        "Step 2: Restart in order",
        [
          "Restart the printer and iPhone first. If the local network itself is not responding, and you administer the router, restart it and wait until devices reconnect before testing again."
        ]
      ]
    ]
  ],
  "guides--hp-printer-in-error-state": [
    "Why Is My HP Printer in an Error State on Windows?",
    [
      [
        "Quick answer",
        [
          "Look at the printer display for a jam, open door, ink or paper message.",
          "If the printer is idle and no update is running, restart it. Check the Windows queue for your own stalled jobs.",
          "Try a local copy or report before changing Windows services or drivers."
        ]
      ],
      [
        "What “error state” means",
        [
          "Windows shows Printer in error state when the printer reports a problem or stops answering. The cause is often at the printer itself, such as a jam, an open door, low paper or an ink message."
        ]
      ],
      [
        "Step 1: Check the printer",
        [
          "Look at the control panel and lights. Clear any paper jam, close every door, load paper and fix ink messages. Turn the printer off. If your model's instructions allow unplugging it, disconnect power for 60 seconds, reconnect it and turn it on. Consult your manual if the printer reports a specific jam or cartridge error."
        ]
      ],
      [
        "Step 2: Clear the queue and set it online",
        [
          "Open Settings > Bluetooth & devices > Printers & scanners, select the HP and open the print queue.",
          "Cancel only your own failed jobs. Ask your administrator before changing a shared queue or restarting its print service.",
          "If your Windows print queue shows the classic Printer menu, make sure Use Printer Offline and Pause printing are not ticked."
        ]
      ]
    ]
  ]
};
const printEminiReferences = {
  "34f97a47325d": "https://www.w3.org/TR/WCAG21/",
  "879bf902cf44": "https://www.brother-usa.com/support",
  "b10efcc3ad47": "https://www.brother-usa.com/support/drivers",
  "4b7419f81525": "https://www.usa.canon.com/support",
  "84f94fa3631c": "https://www.usa.canon.com/support/software-and-drivers",
  "3ade200f4663": "https://tools.google.com/dlpage/gaoptout",
  "1abde06be060": "https://support.hp.com/us-en/drivers/printers",
  "36ea8de82db9": "https://support.hp.com/ca-en/drivers",
  "1c1cd83eab25": "https://support.hp.com/gb-en/drivers/printers",
  "6d2e78246720": "https://support.hp.com/au-en/drivers/printers",
  "df4d6c2daad9": "https://support.hp.com/gb-en/drivers/hp-deskjet-2700e-all-in-one-series/model/2100187846?sku=26K67A&ssfFlag=true%2F",
  "2cd31228a9ec": "https://support.hp.com/au-en/drivers/hp-deskjet-2700e-all-in-one-series/model/2100187923?sku=26K67A",
  "6035b0c5195d": "https://support.hp.com/us-en/drivers/hp-deskjet-4100e-all-in-one-series/model/2100187854",
  "a22b6c171167": "https://support.hp.com/us-en/drivers/hp-deskjet-4200e-all-in-one-printer-series/model/2101374541",
  "5e61d30d3d68": "https://support.hp.com/gb-en/product/drivers/hp-envy-6000-all-in-one-printer-series/model/2100187510",
  "97e4abec00a7": "https://support.hp.com/us-en/drivers/hp-envy-6400e-all-in-one-printer-series/model/2100187516",
  "b1aef23a3609": "https://support.hp.com/ca-en/drivers/hp-envy-6400e-all-in-one-printer-series/model/2100187516",
  "2c977de1e30b": "https://support.hp.com/us-en/drivers/hp-envy-inspire-7900e-series/model/2100402074",
  "c65bd065613f": "https://support.hp.com/ca-en/drivers/hp-laserjet-m109-m112-printer-series/model/30190476",
  "f084a628c4ed": "https://support.hp.com/us-en/drivers/hp-laserjet-mfp-m232-m237-printer-series/model/30836604",
  "6654e6c78a11": "https://support.hp.com/ca-en/drivers/hp-laserjet-pro-m404-m405-series/model/19202536",
  "0c3f97138dee": "https://support.hp.com/gb-en/drivers/hp-laserjet-pro-m400-m404-series/model/19202536",
  "a077bc7b3cca": "https://support.hp.com/us-en/drivers/hp-officejet-pro-9125e-all-in-one-series/model/2101446617",
  "6629518561c8": "https://support.hp.com/ca-en/drivers/hp-officejet-pro-8130e-all-in-one-series/model/2101446617",
  "7112b8d750fc": "https://support.hp.com/au-en/drivers/hp-officejet-pro-9010e-all-in-one-printer-series/model/37934143",
  "173c900bae6e": "https://support.hp.com/us-en/drivers/hp-officejet-pro-9020e-all-in-one-printer-series/model/37934167",
  "68b13fd5bf11": "https://support.hp.com/us-en/drivers/hp-officejet-pro-9120e-all-in-one-series/model/2101420731",
  "23be3fd3c69b": "https://support.hp.com/us-en/drivers/hp-smart-tank-6000-series/model/2100178884",
  "8713c378f988": "https://support.canon.ca/",
  "1a74e6a893e6": "https://www.canon.co.uk/support/",
  "82fd1573ebc1": "https://www.canon.com.au/support",
  "659ff89b0f92": "https://www.usa.canon.com/support/p/imageclass-lbp6230dw",
  "d0960d831dda": "https://www.usa.canon.com/support/p/imageclass-mf451dw",
  "5511a0fe4841": "https://www.usa.canon.com/support/p/imageclass-mf452dw",
  "d19b3d5c858d": "https://www.usa.canon.com/support/p/imageclass-mf453dw",
  "8be340704660": "https://www.usa.canon.com/support/p/imageclass-mf455dw",
  "fff3cfefca29": "https://www.usa.canon.com/support/p/megatank-maxify-gx6020",
  "548392e619a3": "https://www.usa.canon.com/support/p/maxify-gx6021",
  "39b88a43e59a": "https://www.usa.canon.com/support/p/maxify-mb2720",
  "fc25e41f0c8a": "https://www.usa.canon.com/support/p/megatank-pixma-g3260",
  "0df0414af026": "https://www.usa.canon.com/support/p/pixma-g3270",
  "bccf27d36bba": "https://www.usa.canon.com/support/p/megatank-pixma-g3272-wireless-all-in-one-printer",
  "c194f704478e": "https://www.usa.canon.com/support/p/pixma-g4270",
  "79dc94c9d63d": "https://www.usa.canon.com/support/p/pixma-g6020",
  "3cb0196859df": "https://www.usa.canon.com/support/p/pixma-mg3620",
  "a37261e61aca": "https://www.usa.canon.com/support/p/pixma-tr4720",
  "90d214881dfe": "https://www.usa.canon.com/support/p/pixma-tr7020a",
  "ce29239bc019": "https://www.usa.canon.com/support/p/pixma-tr8620a",
  "db84108e7f67": "https://www.usa.canon.com/support/p/pixma-ts3520",
  "e05ab53de3c0": "https://www.usa.canon.com/support/p/pixma-ts3522-wireless-all-in-one-printer",
  "c1df036072ee": "https://www.usa.canon.com/support/p/pixma-ts3720-wireless-home-all-in-one-printer",
  "6241416c0c5d": "https://www.usa.canon.com/support/p/pixma-ts6420a",
  "5ed19a6cb4ce": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-1910/s/SPT_C11CL65202",
  "3ab856b143d8": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-1910/s/SPT_C11CL65202",
  "f426df1e2007": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-1910",
  "3ab7a4965cb0": "https://www.epson.com.au/support/drivers/",
  "3902dd134270": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-1913/s/SPT_C11CL65201",
  "fe71d1e134c9": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-1913/s/SPT_C11CL65201",
  "4495a72b18b4": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-1913",
  "9e40d392ac2b": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2400/s/SPT_C11CJ67201",
  "4be78f1f8acd": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2400/s/SPT_C11CJ67201",
  "e65686e39b60": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2400",
  "5d9067f51ea3": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2410/s/SPT_C11CL62201",
  "c01bb5d1e800": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2410/s/SPT_C11CL62201",
  "cf053f61e255": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2410",
  "e9eaa9cca400": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2418/s/SPT_C11CL62202",
  "6a8d62716786": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2418/s/SPT_C11CL62202",
  "dd45a33ca0c3": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2418",
  "e1dacd00a2ac": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2500/s/SPT_C11CE92201",
  "a5bd0324fe30": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2500/s/SPT_C11CE92201",
  "02c492f19b33": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2500",
  "0ad3a4712b2e": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2550/s/SPT_C11CE91201",
  "b48475c952c2": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2550/s/SPT_C11CE91201",
  "6644b9e2a3f6": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2550",
  "d81e3f2d76ab": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2600/s/SPT_C11CF46201",
  "261a797208e7": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2600/s/SPT_C11CF46201",
  "da75f8a7b67f": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2600",
  "1418b529a379": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2650/s/SPT_C11CF47201",
  "7a9f79e07fe7": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2650/s/SPT_C11CF47201",
  "e94a9d84e619": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2650",
  "5fae2e8954a7": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2700/s/SPT_C11CG24201",
  "8c5c0683309f": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2700/s/SPT_C11CG24201",
  "0ee3d68a088e": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2700",
  "060d7dd043f2": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2720/s/SPT_C11CH42201",
  "4f027f2a1f03": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2720/s/SPT_C11CH42201",
  "a5aec6689f36": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2720",
  "b2eabe11e7e3": "https://www.epson.com.au/support/product/et-2720/",
  "309437101b2d": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2750/s/SPT_C11CG22201",
  "43f9760c856d": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2750/s/SPT_C11CG22201",
  "ca980ec6b04d": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2750",
  "c881a6d02460": "https://www.epson.com.au/support/product/et-2750/",
  "57a8619e0066": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2750U-for-ReadyPrint/s/SPT_C11CG22204",
  "5973b8a164dd": "https://epson.ca/Support/printers",
  "67a0d09cc035": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2750U%20for%20ReadyPrint",
  "07d873f5ff27": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2760/s/SPT_C11CG22203",
  "baf297a4f872": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2760/s/SPT_C11CG22203",
  "fe45c94ac4e8": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2760",
  "27d27cf39eb1": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2800/s/SPT_C11CJ66202",
  "894a76cbed0d": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2800/s/SPT_C11CJ66202",
  "bb4c34de91a9": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2800",
  "d4458f0aa380": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2803/s/SPT_C11CJ66203",
  "c4b88dbd420f": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2803/s/SPT_C11CJ66203",
  "46144704f091": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2803",
  "8cf1df27c604": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2840/s/SPT_C11CK58201",
  "9c3ea55ce0bb": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2840",
  "3cf267c51bfc": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2850/s/SPT_C11CJ63202",
  "d515b62bc4c5": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2850/s/SPT_C11CJ63202",
  "838187062aec": "https://www.epson.co.uk/en_GB/support/sc/epson-ecotank-et-2850/s/s1953",
  "71e3a2f67630": "https://www.epson.com.au/support/product/et-2850/",
  "c813ae494ab7": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2850U-for-ReadyPrint/s/SPT_C11CJ63204",
  "44a5a06b5c88": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2850U%20for%20ReadyPrint",
  "9da64513484c": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2900/s/SPT_C11CL63201",
  "4c71d8577069": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2900/s/SPT_C11CL63201",
  "43a1d301cf08": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2900",
  "a8ade3006b66": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2903/s/SPT_C11CL63203",
  "92ffbfb28e39": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2903/s/SPT_C11CL63203",
  "036b90258aa3": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2903",
  "ac0e8de2c8b8": "https://epson.com/Support/printers",
  "a85cd719bfa0": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2910",
  "ff0c25da316a": "https://www.epson.com.au/support/product/et-2910/",
  "8d2a15db5f19": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2980/s/SPT_C11CL41201",
  "83ec274f526d": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2980/s/SPT_C11CL41201",
  "1ba8c8b3be6d": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2980",
  "b875ec91190b": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2980U-for-ReadyPrint/s/SPT_C11CL41204",
  "6e555d4bf9de": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2980U%20for%20ReadyPrint",
  "4e48dc95df1a": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2985/s/SPT_C11CL41205",
  "545e8cba0283": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2985/s/SPT_C11CL41205",
  "ed18f052d6b9": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2985",
  "1b1b7d308b7e": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2988/s/SPT_C11CL41203",
  "3dae842974ea": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-2988/s/SPT_C11CL41203",
  "a21c8e251168": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-2988",
  "f3196e9ad0ba": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3600/s/SPT_C11CF73201",
  "d0242d000a7e": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3600/s/SPT_C11CF73201",
  "da94d69e2eda": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3600",
  "8f9624e53e01": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3700/s/SPT_C11CG21201",
  "09ea8f5b75e6": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3700/s/SPT_C11CG21201",
  "b275373e4d31": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3700",
  "5cd872beb240": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3710/s/SPT_C11CG21202",
  "26644a745729": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3710/s/SPT_C11CG21202",
  "054ae7a694a6": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3710",
  "798e31054aa7": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3750/s/SPT_C11CG20201",
  "39644649171a": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3750/s/SPT_C11CG20201",
  "ad38a77a983f": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3750",
  "34efd6f15887": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3750U-for-ReadyPrint/s/SPT_C11CG20204",
  "2c54eb3027c2": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3750U%20for%20ReadyPrint",
  "32081d24ba4a": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3760/s/SPT_C11CG20203",
  "9b8e9e5b4f20": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3760/s/SPT_C11CG20203",
  "9d23c5aaa12c": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3760",
  "259e9a167400": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3830/s/SPT_C11CJ62201",
  "731ce2421b40": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3830/s/SPT_C11CJ62201",
  "d3aaf6be598d": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3830",
  "6d2ac8decaba": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3843/s/SPT_C11CJ61205",
  "77e473dd1841": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3843/s/SPT_C11CJ61205",
  "c25d6124a070": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3843",
  "583ecfa2f2c5": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3850/s/SPT_C11CJ61201",
  "d03aa1b6fc06": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3850/s/SPT_C11CJ61201",
  "a0806719169c": "https://www.epson.co.uk/en_GB/support/sc/epson-ecotank-et-3850/s/s1965",
  "b3832571a7e6": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3850U-for-ReadyPrint/s/SPT_C11CJ61204",
  "fd918ee26d16": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3850U%20for%20ReadyPrint",
  "c9e49104a72b": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3930/s/SPT_C11CL42201",
  "039d25ef2886": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3930/s/SPT_C11CL42201",
  "7d762de7303b": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3930",
  "5cfd2aa27127": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3943/s/SPT_C11CL43203",
  "2f06b7de6ba0": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3943/s/SPT_C11CL43203",
  "4f3ff82df4c8": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3943",
  "6742bd5d30f9": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3950/s/SPT_C11CL43201",
  "db50f5151385": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3950/s/SPT_C11CL43201",
  "d5da34f64fec": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3950",
  "0b6b0b91c34d": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3950U-for-ReadyPrint/s/SPT_C11CL43204",
  "fa70073cb9b1": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3950U%20for%20ReadyPrint",
  "f2c8f1bede52": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3958/s/SPT_C11CL43202",
  "bb41692314fd": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-3958/s/SPT_C11CL43202",
  "532ddc41e6c6": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-3958",
  "4b98ac488c77": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4500/s/SPT_C11CE90201",
  "51efd0dbcf4e": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4500/s/SPT_C11CE90201",
  "23fbfeb7822f": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4500",
  "28a54032e0d8": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4550/s/SPT_C11CE71201",
  "0e71b41c8607": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4550/s/SPT_C11CE71201",
  "ed8b74f40fac": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4550",
  "d966a6dbed07": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4700/s/SPT_C11CG85201",
  "8821f671c56a": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4700/s/SPT_C11CG85201",
  "6fac5996f26b": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4700",
  "546869855b9e": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4750/s/SPT_C11CG19201",
  "967693b2e1ae": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4750/s/SPT_C11CG19201",
  "eb2b8f692e15": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4750",
  "1c4bbfef881a": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4760/s/SPT_C11CG19203",
  "69159c1f72f7": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4760/s/SPT_C11CG19203",
  "3c312f3b765f": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4760",
  "3f928f2d419b": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4800/s/SPT_C11CJ65201",
  "65c52d18e78c": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4800/s/SPT_C11CJ65201",
  "ec8ecd56b693": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4800",
  "4b23e2c5bdf7": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4810/s/SPT_C11CK57201",
  "b0e4fa2bb7f1": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4810/s/SPT_C11CK57201",
  "d1d0e396408c": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4810",
  "e1685a92be1d": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4850/s/SPT_C11CJ60202",
  "3d073f9ddf14": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4850/s/SPT_C11CJ60202",
  "e6119f58d6f4": "https://www.epson.co.uk/en_GB/support/sc/epson-ecotank-et-4850/s/s1947",
  "5222988cd4cb": "https://www.epson.com.au/support/product/et-4850/",
  "a3aaae83335d": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4903/s/SPT_C11CL59201",
  "1c5a586b1f20": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4903/s/SPT_C11CL59201",
  "faefae59ccb9": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4903",
  "2fe383a3bf34": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4950/s/SPT_C11CL40201",
  "2f5a4c3262a1": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4950/s/SPT_C11CL40201",
  "5dca1bc04582": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4950",
  "2d8e99f7a6b9": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4955/s/SPT_C11CL40204",
  "3d28f00d2ec0": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4955/s/SPT_C11CL40204",
  "a859eb380355": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4955",
  "1c32da870cfb": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4958/s/SPT_C11CL40203",
  "98e982e1ac85": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-4958/s/SPT_C11CL40203",
  "e6d97028372a": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-4958",
  "d22537f67b56": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5150/s/SPT_C11CJ89201",
  "91191e9a329c": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5150/s/SPT_C11CJ89201",
  "93aed3c798ac": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5150",
  "cf84f436cc6c": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5170/s/SPT_C11CJ88201",
  "2ecfad9b0007": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5170/s/SPT_C11CJ88201",
  "7cb8c5c54c9e": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5170",
  "2a20bc099f06": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5180/s/SPT_C11CJ88202",
  "035394acfc3c": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5180/s/SPT_C11CJ88202",
  "1757f4bb3978": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5180",
  "09988088d60f": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5800/s/SPT_C11CJ30201",
  "bf73cee9d3c5": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5800/s/SPT_C11CJ30201",
  "c036368a4d11": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5800",
  "49ee43e49f67": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5850/s/SPT_C11CJ29201",
  "87d61c26cf34": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5850/s/SPT_C11CJ29201",
  "81dbfd30c833": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5850",
  "d2f43fd4ea5c": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5850U-for-ReadyPrint/s/SPT_C11CJ29202",
  "802864159b1a": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5850U%20for%20ReadyPrint",
  "ddec174e1001": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5880/s/SPT_C11CJ28201",
  "d139dfb75106": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-5880/s/SPT_C11CJ28201",
  "5fdab2a43392": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-5880",
  "6ee391b8c758": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-7700/s/SPT_C11CG15201",
  "4ea304418b33": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-7700/s/SPT_C11CG15201",
  "98802aef496d": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-7700",
  "01f5c7230a22": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-7750/s/SPT_C11CG16201",
  "83c990fbc9fc": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-7750/s/SPT_C11CG16201",
  "b2558419c470": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-7750",
  "822cef59a7a4": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-8500/s/SPT_C11CJ20201",
  "200e86ebb8c2": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-8500/s/SPT_C11CJ20201",
  "50a1f191ca85": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-8500",
  "c8618e196642": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-8550/s/SPT_C11CJ21201",
  "13248b26b306": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-8550/s/SPT_C11CJ21201",
  "9d1715fd44e1": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-8550",
  "942b14626770": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-8700/s/SPT_C11CG39201",
  "2bf6e12e92f0": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-8700/s/SPT_C11CG39201",
  "92548a33f6ce": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-8700",
  "041185c29d50": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-15000/s/SPT_C11CH96201",
  "269543ff45f1": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-15000/s/SPT_C11CH96201",
  "fd3dbabe503e": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-15000",
  "4c05cd77976a": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16500/s/SPT_C11CF49201",
  "0ba8eb96c002": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16500/s/SPT_C11CF49201",
  "e75358e7723b": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-16500",
  "ce01b807311d": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16600/s/SPT_C11CH72201",
  "86138f0155c1": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16600/s/SPT_C11CH72201",
  "d74d1de98cc2": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-16600",
  "197642741886": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16650/s/SPT_C11CH71201",
  "c7d8de9d7569": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16650/s/SPT_C11CH71201",
  "0cbbcba99c0a": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-16650",
  "57062696e12c": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-16650U-for-ReadyPrint/s/SPT_C11CH71204",
  "884b8d665e92": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-16650U%20for%20ReadyPrint",
  "cd7bba9f9e01": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-M1100",
  "45dfa4bcab20": "https://www.epson.com.au/support/product/et-m1100/",
  "c5e8dd345445": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-M1180",
  "e7afd09c2838": "https://www.epson.com.au/support/product/et-m1180/",
  "c96f2ceec626": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-M2170/s/SPT_C11CH43201",
  "3a67566ba038": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-M2170/s/SPT_C11CH43201",
  "3dd61587a63f": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-M2170",
  "3f306c524cb1": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/Epson-ET-M3170/s/SPT_C11CG92201",
  "de7d69392a62": "https://epson.ca/Support/Printers/All-In-Ones/ET-Series/Epson-ET-M3170/s/SPT_C11CG92201",
  "45b5c1de1e37": "https://www.epson.co.uk/en_GB/support/search?searchText=ET-M3170",
  "7b619ff8acb8": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX1500",
  "5b4f554c018d": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX3200",
  "5113d8ac71ca": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX3800",
  "c4619a802fef": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX3810",
  "760b08766fae": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX4200",
  "80f099ecc8b5": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX4400",
  "c65dd0cac322": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX4450",
  "82f43dc561d4": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX4600",
  "b464ef8a4bce": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX4800",
  "2fb666528422": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX5000",
  "a13529363c30": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX5200",
  "84fbb1d40777": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX5400",
  "830af1605b0d": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX5800F",
  "06c7c0bc7e67": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX6000",
  "a1f11a5fb4f5": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX6400",
  "7be915bcbe70": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX6600",
  "51268367bd0d": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX7000F",
  "3e86d0fee028": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX7400",
  "7bd472178f78": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX7450",
  "237e6ed508c1": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX7800",
  "48bed27b984c": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX8400",
  "40a67fbf92d1": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX9400Fax",
  "2e8dd2ee577f": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20CX9475Fax",
  "f37de05d9825": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX100",
  "ce376237afd4": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX105",
  "4408af51afe0": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX110",
  "40e89a5e1e59": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX115",
  "ecd1c0f33fe8": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX125",
  "7afbe1c62527": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX127",
  "f6261409aea7": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX130",
  "018773379b43": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX200",
  "8392aa7a3d23": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX215",
  "b8c60c1d9d63": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX230",
  "9d6c80b76ba4": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX300",
  "abecc292d6fd": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX305",
  "4f2834295858": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX330",
  "0c3d87318559": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX400",
  "cec2297a6b2d": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX415",
  "86297d297a8b": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX420",
  "91a4e653b78a": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX430",
  "43d67b91adc4": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX510",
  "86cf8518e20a": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX515",
  "0cc0f2cdffae": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX530",
  "84b1483afe71": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20NX625",
  "b1da36123f5b": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX500",
  "9c1f46d5ce65": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX580",
  "f5f96325e49a": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX595",
  "c52c2b51a7c9": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX600",
  "22f93f6fbe98": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX620",
  "679cadc428a7": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX680",
  "ecafcc62497d": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Photo%20RX700",
  "e64f771a269f": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Scan%202000",
  "69279fe95b1b": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Scan%202500",
  "50c1d0e59a8d": "https://www.epson.co.uk/en_GB/support/search?searchText=Stylus%20Scan%202500%20Pro",
  "3f87cc7113d7": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%2030",
  "0927638b0701": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%2040",
  "0491d4b87c55": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%2060",
  "676c9ab4842a": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-310/s/SPT_C11CA49201",
  "340aaf62f760": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-310/s/SPT_C11CA49201",
  "68c4d939d29e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20310",
  "26c17f8bce2c": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-315/s/SPT_C11CA49251",
  "b6a38787d637": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20315",
  "95331c084562": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-320/s/SPT_C11CA79201",
  "3fd6033256be": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-320/s/SPT_C11CA79201",
  "fc79a5065c69": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20320",
  "466cc0a1e053": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-323/s/SPT_C11CB08211",
  "ca5c2977eb4d": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-323/s/SPT_C11CB08211",
  "ab2cf4c6217d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20323",
  "8931e5b0625c": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-325/s/SPT_C11CB08201",
  "0b5063ba1aaa": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-325/s/SPT_C11CB08201",
  "8de47c9e7de6": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20325",
  "e8c276583083": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-435/s/SPT_C11CB45201",
  "797bdd6cae98": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-435/s/SPT_C11CB45201",
  "1538b4bb2064": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20435",
  "1d04ff929cc0": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-500/s/SPT_C11CA40201",
  "41d7d18e1981": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-500/s/SPT_C11CA40201",
  "a0c9976a196b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20500",
  "089a5e2d8839": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-520/s/SPT_C11CA78241",
  "1c838a1cceca": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-520/s/SPT_C11CA78241",
  "fc90690f1a40": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20520",
  "14887c575bb1": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-545/s/SPT_C11CB88201",
  "973265d16896": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-545/s/SPT_C11CB88201",
  "ecadc652040d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20545",
  "667b4128e742": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-600/s/SPT_C11CA18201",
  "7ecd560e79cd": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-600/s/SPT_C11CA18201",
  "2254b850fb25": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20600",
  "ec8fb2abeb18": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-610/s/SPT_C11CA50201",
  "873e102a2a29": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-610/s/SPT_C11CA50201",
  "68e9e82d5234": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20610",
  "e902cbb8e3ea": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-615/s/SPT_C11CA50231",
  "dc93224a8c4e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20615",
  "6c613f01644f": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-630/s/SPT_C11CB07201",
  "bb21fb3a15e0": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-630/s/SPT_C11CB07201",
  "1150624ae0db": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20630",
  "4122d9765410": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-633/s/SPT_C11CB06211",
  "35800a796942": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-633/s/SPT_C11CB06211",
  "732447c5e090": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20633",
  "e2b9a7bd254b": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-635/s/SPT_C11CA69201",
  "eed6a854df96": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20635",
  "5d9b382f4001": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-645/s/SPT_C11CB86201",
  "1dff2d325949": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-645/s/SPT_C11CB86201",
  "98571c3fc7aa": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20645",
  "882b6f323edd": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-840/s/SPT_C11CA97201",
  "73b09c760f58": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-840/s/SPT_C11CA97201",
  "42bea931a156": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20840",
  "4f6c460f217e": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-845/s/SPT_C11CB92201",
  "cfee05f84b6f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-845/s/SPT_C11CB92201",
  "b37ab35a9a4b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20845",
  "99fc9b85cab0": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%201100",
  "66fbf68a0027": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20EC-C110",
  "40c26a373bc3": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-EC-C7000/s/SPT_C11CH67202",
  "c093e738d9cc": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-EC-C7000/s/SPT_C11CH67202",
  "8e97aba702d6": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20EC-C7000",
  "c1abdee829ef": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C400/s/SPT_C11CJ93201",
  "24c791e2e1ee": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C400/s/SPT_C11CJ93201",
  "f7b5724d7d36": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C400",
  "49e1f0faa8ea": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C550/s/SPT_C11CJ92201",
  "8c96488dea16": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C550/s/SPT_C11CJ92201",
  "d2093f9f162c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C550",
  "0228fbe3a09c": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C550z/s/SPT_C11CL29201",
  "d25742875d22": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C550z/s/SPT_C11CL29201",
  "5de620d062c1": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C550z",
  "e09e1121bdbe": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C4000/s/SPT_C11CJ43201",
  "9f817bef6538": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C4000/s/SPT_C11CJ43201",
  "97b2b1a69633": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C4000",
  "0e8b00e7a165": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C5000/s/SPT_C11CJ42201",
  "f4ffbd37c5a7": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C5000/s/SPT_C11CJ42201",
  "278728e58212": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C5000",
  "0b030ae34a18": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C6000/s/SPT_C11CJ91201",
  "4b315395e240": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C6000/s/SPT_C11CJ91201",
  "6d8f7f170689": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C6000",
  "0cd5fe5e41bd": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C10000/s/SPT_C11CL56201",
  "87251e1faed8": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-C10000/s/SPT_C11CL56201",
  "552fecf0e70f": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-C10000",
  "478b7f2f06a7": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-M5500/s/SPT_C11CL48201",
  "5f3f4365098e": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-AM-M5500/s/SPT_C11CL48201",
  "948fef284d7a": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20AM-M5500",
  "ef87884ffeb6": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C17590/s/SPT_C11CH01201",
  "1d8ce17aee68": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C17590/s/SPT_C11CH01201",
  "ac86b28ea048": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-C17590",
  "a80c658ceb4b": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C20590/s/SPT_C11CE47201",
  "35cb5a878030": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C20590/s/SPT_C11CE47201",
  "c35f2511a606": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-C20590",
  "a033544ce290": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C20600/s/SPT_C11CH86201",
  "42c1109658e8": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C20600/s/SPT_C11CH86201",
  "75af63a1680b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-C20600",
  "ec265f2174bb": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C20750/s/SPT_C11CH87201",
  "50c45b144341": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C20750/s/SPT_C11CH87201",
  "73c17c96b0f4": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-C20750",
  "ca3414fe34f5": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C21000/s/SPT_C11CH88201",
  "97cac9fec93e": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-C21000/s/SPT_C11CH88201",
  "8d496f71f606": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-C21000",
  "cd881da48e56": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-M20590/s/SPT_C11CJ03201",
  "d91a34f7e400": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-M20590/s/SPT_C11CJ03201",
  "41b3926b190e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-M20590",
  "51493ac111df": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-M20590F/s/SPT_C11CJ03202",
  "7e3e14a39567": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-M20590F/s/SPT_C11CJ03202",
  "4c9b53ec8398": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-M20590F",
  "ad2328ebcd40": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-M21000/s/SPT_C11CJ87201",
  "45475b2a695f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Enterprise-WF-M21000/s/SPT_C11CJ87201",
  "65fa1d23ecea": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Enterprise%20WF-M21000",
  "d7f513196783": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-3920/s/SPT_C11CM01201",
  "ee4f1e0b8fa8": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-3920/s/SPT_C11CM01201",
  "7ce1dd237718": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%203920",
  "8c486a31c69a": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-3925/s/SPT_C11CM01202",
  "4e8850dfc060": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-3925/s/SPT_C11CM01202",
  "986c9f53667a": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%203925",
  "bdcb53ad0130": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4920/s/SPT_C11CM02201",
  "18a796099ba6": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4920/s/SPT_C11CM02201",
  "60501ae44078": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%204920",
  "907813fe1355": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4930/s/SPT_C11CM03201",
  "68ff1b342cf5": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4930/s/SPT_C11CM03201",
  "1524ff8f389c": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%204930",
  "eeb7e4a6690b": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4933/s/SPT_C11CM03202",
  "00e25a8c7256": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4933/s/SPT_C11CM03202",
  "2e3b47c6f04f": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%204933",
  "d4c1aca031cc": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4935/s/SPT_C11CM03203",
  "f4a4e190f220": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-4935/s/SPT_C11CM03203",
  "e17626952439": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%204935",
  "e642e3065fa9": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-5930/s/SPT_C11CL86201",
  "d2b2865cefeb": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-5930/s/SPT_C11CL86201",
  "963768b9071b": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%205930",
  "c89f1fd9d5ad": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-5938/s/SPT_C11CL86202",
  "5671a763210c": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-Workforce-Pro-5938/s/SPT_C11CL86202",
  "c4743896356b": "https://www.epson.co.uk/en_GB/support/search?searchText=Workforce%20Pro%205938",
  "af51e3651660": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EC-4020/s/SPT_C11CF74203",
  "010db35bdc8f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EC-4020/s/SPT_C11CF74203",
  "dccbe62d1d7a": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EC-4020",
  "0852c6e01bd0": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EC-4030/s/SPT_C11CG01205",
  "d00079524f58": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EC-4030/s/SPT_C11CG01205",
  "75224357d702": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EC-4030",
  "eb03060284a7": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EC-4040/s/SPT_C11CF75203",
  "a5719b52997b": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EC-4040/s/SPT_C11CF75203",
  "4d3fc03ed9b5": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EC-4040",
  "127a18d470e6": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EM-C800/s/SPT_C11CK19201",
  "f7a21d2d1ffb": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EM-C800/s/SPT_C11CK19201",
  "7ec89be9b123": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EM-C800",
  "371bfad5f84d": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EM-C7100/s/SPT_C11CL35201",
  "741b641d301f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-EM-C7100/s/SPT_C11CL35201",
  "2e35e4df6c64": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EM-C7100",
  "8468f565c76e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EP-C800",
  "4f1655b6d6a0": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20EP-C7000",
  "ee5445604fe7": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-ST-C5000/s/SPT_C11CJ29203",
  "a794f4b3d5d7": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-ST-C5000/s/SPT_C11CJ29203",
  "10e2e7974457": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20ST-C5000",
  "f6f5e7d44d17": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-ST-C5500/s/SPT_C11CJ28202",
  "406c317761e0": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-ST-C5500/s/SPT_C11CJ28202",
  "bf9f9b8f958d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20ST-C5500",
  "b98cc601c63e": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3720/s/SPT_C11CF24201",
  "46d5cd96dc9b": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3720/s/SPT_C11CF24201",
  "054828ad188b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-3720",
  "c04bde2b4eac": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3730/s/SPT_C11CH04201",
  "4191c511fbe4": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3730/s/SPT_C11CH04201",
  "8d9b9c398d0f": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-3730",
  "d546ee52a794": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3733/s/SPT_C11CH04202",
  "f478720a2f3c": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3733/s/SPT_C11CH04202",
  "46a4b31146bd": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-3733",
  "31efe36db824": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3820/s/SPT_C11CJ07201",
  "b0f82404cee8": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3820/s/SPT_C11CJ07201",
  "4b358701c52d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-3820",
  "7ad390113003": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3823/s/SPT_C11CJ07202",
  "9f9d873ea027": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-3823/s/SPT_C11CJ07202",
  "0286f065068c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-3823",
  "55e825930eb5": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4630/s/SPT_C11CD10201",
  "b1002733bb34": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4630/s/SPT_C11CD10201",
  "5f832bb70751": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4630",
  "bd3e9ac45a90": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4640/s/SPT_C11CD11201",
  "0563eb7b71f3": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4640/s/SPT_C11CD11201",
  "cf590fafdecc": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4640",
  "abbfdf80e39f": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4720/s/SPT_C11CF74201",
  "77b48e0121a1": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4720/s/SPT_C11CF74201",
  "764de4234255": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4720",
  "41b7225198ee": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4730/s/SPT_C11CG01201",
  "adfac61bed78": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4730/s/SPT_C11CG01201",
  "5a94288734af": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4730",
  "9666283d522e": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4734/s/SPT_C11CG01204",
  "a40018d62e47": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4734/s/SPT_C11CG01204",
  "c2a56d55dc59": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4734",
  "04f1aa5a10e2": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4740/s/SPT_C11CF75201",
  "8e090e52e951": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4740/s/SPT_C11CF75201",
  "93e4c2c3b0ba": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4740",
  "b54834d0d1e8": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4820/s/SPT_C11CJ06201",
  "8d8ca4258939": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4820/s/SPT_C11CJ06201",
  "07a4c4d92687": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4820",
  "f51d897cfb70": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4830/s/SPT_C11CJ05201",
  "37bfe9949d33": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4830/s/SPT_C11CJ05201",
  "6fc2c9d9aeaa": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4830",
  "925420fd539e": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4833/s/SPT_C11CJ05202",
  "a9aa4e57d8dc": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4833/s/SPT_C11CJ05202",
  "b9222823b291": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4833",
  "cbfc7c482588": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4834/s/SPT_C11CJ05203",
  "8d98f7f2ec7e": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-4834/s/SPT_C11CJ05203",
  "0313d517faba": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-4834",
  "4349be9f0f6c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-5110",
  "1d108379d21d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-5190",
  "f5bb7d7ab19f": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-5620/s/SPT_C11CD08201",
  "4940bb31f6f0": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-5620/s/SPT_C11CD08201",
  "f35c7cde4f2a": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-5620",
  "1e6501c51b1f": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-5690/s/SPT_C11CD14201",
  "d7e986ff5e64": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-5690/s/SPT_C11CD14201",
  "b89ed2ef3522": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-5690",
  "fb63c7f7b964": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-6090",
  "c26342593f33": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-6530/s/SPT_C11CD48201",
  "e90a01184a08": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-6530/s/SPT_C11CD48201",
  "bd7c41820836": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-6530",
  "9be8f0879e3a": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-6590/s/SPT_C11CD49201",
  "486bbf759a52": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-6590/s/SPT_C11CD49201",
  "689afb0ef351": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-6590",
  "5e108236ebf0": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-7310",
  "b14061ed7fae": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-7820/s/SPT_C11CH78201",
  "88be940ddb6c": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-7820/s/SPT_C11CH78201",
  "24d3870274d1": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-7820",
  "797ba6c321ef": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-7840/s/SPT_C11CH67201",
  "db6e2ab1dea7": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-7840/s/SPT_C11CH67201",
  "a23b048571c1": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-7840",
  "f2d7c42272db": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-8090",
  "6cb9b743794e": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-8590/s/SPT_C11CD45201",
  "638084105e26": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-8590/s/SPT_C11CD45201",
  "0efa9f02e0b7": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-8590",
  "8413c3db2b44": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C529R",
  "51586d5e6b22": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C579R/s/SPT_C11CG77201",
  "bf283b24cdae": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C579R/s/SPT_C11CG77201",
  "40146c452d75": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C579R",
  "deca88e2af3b": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C869R/s/SPT_C11CF34201",
  "6a0e5dcd52ef": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C869R/s/SPT_C11CF34201",
  "a1cd39d3d670": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C869R",
  "cc2f9b64412a": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C878R/s/SPT_C11CH60201",
  "4b3f9332a31c": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C878R/s/SPT_C11CH60201",
  "1b481d113f3e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C878R",
  "e548b9e52ebf": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C879R/s/SPT_C11CH35201",
  "892a9b76213f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C879R/s/SPT_C11CH35201",
  "86ea7abc530f": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C879R",
  "7a2ed444ceab": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C4310",
  "ea7071731de7": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C4810/s/SPT_C11CJ05205",
  "bfdea215736d": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C4810/s/SPT_C11CJ05205",
  "102a3c312d5c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C4810",
  "dbe6db70d801": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C5210",
  "418da525001e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C5290",
  "2296d6b53d9a": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C5390",
  "4fae434d0d45": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C5710/s/SPT_C11CG03201",
  "106c422b1548": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C5710/s/SPT_C11CG03201",
  "185ba63f1037": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C5710",
  "b2b25336b0a8": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C5790/s/SPT_C11CG02201",
  "c6edaf8b1c48": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C5790/s/SPT_C11CG02201",
  "996e005e52b9": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C5790",
  "341bdfaea0cc": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C5890/s/SPT_C11CK23201",
  "48b6085148d1": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C5890/s/SPT_C11CK23201",
  "a7aa8f8c0279": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C5890",
  "f809044f26af": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C8190",
  "126af3115a1c": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C8690/s/SPT_C11CG68201",
  "ed7127ec9773": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-C8690/s/SPT_C11CG68201",
  "b2ec3153dee1": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-C8690",
  "3b09f839214d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M4119",
  "730d297d9fcb": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M4619/s/SPT_C11CK74201",
  "a3787af4e3f3": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M4619/s/SPT_C11CK74201",
  "875544273e87": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M4619",
  "07ed4ca79bb8": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M5194",
  "ae61539c7e14": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M5299",
  "43d626558ec4": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M5399",
  "a04376642481": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M5694/s/SPT_C11CE37201",
  "6cb1dbd356bb": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M5694/s/SPT_C11CE37201",
  "4e1ad0471a59": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M5694",
  "910dcee17dde": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M5799/s/SPT_C11CG04201",
  "b0f8b6586a6f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M5799/s/SPT_C11CG04201",
  "3999e8cf8528": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M5799",
  "e0af067cd28b": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M5899/s/SPT_C11CK76201",
  "955354b22d14": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-M5899/s/SPT_C11CK76201",
  "b4a0a87754b4": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-M5899",
  "2b11c5cbe873": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-R4640/s/SPT_C11CE69201",
  "b5c7e1aebb31": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-R4640/s/SPT_C11CE69201",
  "5ec22c8f5231": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-R4640",
  "c809ef4bbcdc": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-R5190",
  "534729de8014": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-R5690/s/SPT_C11CE27201",
  "6326b5d0bd7f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-R5690-/s/SPT_C11CE27201",
  "9bcd6b8fd346": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-R5690",
  "d8ef63553902": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-R8590/s/SPT_C11CE25201",
  "594619079e1a": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WF-R8590/s/SPT_C11CE25201",
  "0a273249864d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WF-R8590",
  "b9808cdcb14c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4010",
  "652a6605e42a": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4020",
  "692b6e5ce4b6": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4023",
  "9c39a51ea466": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4090",
  "33305e54fd09": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4520/s/SPT_C11CB28201",
  "c99444f9a573": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4520/s/SPT_C11CB28201",
  "6fccbab5a8ed": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4520",
  "25bb674ca803": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4530/s/SPT_C11CB33201",
  "9ca262e2f6f4": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4530/s/SPT_C11CB33201",
  "1023d3240fb3": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4530",
  "72bd81749136": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4533/s/SPT_C11CB33231",
  "e67e906ab5fa": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4533/s/SPT_C11CB33231",
  "b40a0bef8045": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4533",
  "393077e97c05": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4540/s/SPT_C11CB32201",
  "85e0c28b3eb1": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4540/s/SPT_C11CB32201",
  "496a5cb7ec91": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4540",
  "8366d583cbcf": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4590/s/SPT_C11CB31201",
  "6647a9ea522e": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-Pro-WP-4590/s/SPT_C11CB31201",
  "056c6a024757": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20Pro%20WP-4590",
  "849eb37fb0d7": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-2000/s/SPT_C11CG22202",
  "d42ded8a4c52": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-2000/s/SPT_C11CG22202",
  "8cb80d392c30": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-2000",
  "dbc880debfe4": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-3000/s/SPT_C11CG20202",
  "022d088cf262": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-3000/s/SPT_C11CG20202",
  "b7c6399d6eed": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-3000",
  "58abaefd2020": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-4000/s/SPT_C11CG19202",
  "56ca54846d17": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-4000/s/SPT_C11CG19202",
  "8c8229b5f2e5": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-4000",
  "b1ddef26208c": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C2100/s/SPT_C11CJ63203",
  "ae11f76388ad": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C2100/s/SPT_C11CJ63203",
  "be74619eed8d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-C2100",
  "3c407c4afec4": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C4100/s/SPT_C11CJ60203",
  "8248d88771f0": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C4100/s/SPT_C11CJ60203",
  "73982844ce8b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-C4100",
  "e61581a94708": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C8000/s/SPT_C11CH71202",
  "9afe7ce926fb": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C8000/s/SPT_C11CH71202",
  "5a702b8606f0": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-C8000",
  "d59dba580d42": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C8090/s/SPT_C11CH71203",
  "68e11470a0de": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-C8090/s/SPT_C11CH71203",
  "73b7039d3e03": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-C8090",
  "6d98889659f7": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-M1000",
  "eea1a97c8246": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-M3000/s/SPT_C11CG93201",
  "5037a6976943": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-ST-M3000/s/SPT_C11CG93201",
  "60a1f26fd79d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20ST-M3000",
  "8e87460ea9d9": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-100",
  "e2d3f4bf9d53": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-110",
  "15eb85fa31f7": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2520/s/SPT_C11CC38201",
  "f62c9a28d899": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2520",
  "68209479f048": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2530/s/SPT_C11CC37201",
  "510f57ef10c9": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2530/s/SPT_C11CC37201",
  "0b881fa0998b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2530",
  "84dea70bd324": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2540/s/SPT_C11CC36201",
  "ce7407a6d4d6": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2540/s/SPT_C11CC36201",
  "21a4ef85817c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2540",
  "93e98d9d01de": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2630/s/SPT_C11CE36201",
  "db8f1d4054f7": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2630/s/SPT_C11CE36201",
  "30b82811df1f": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2630",
  "0a3fbb18f15d": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2650/s/SPT_C11CD77201",
  "309398eb8e1f": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2650/s/SPT_C11CD77201",
  "d3b374e2ecd9": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2650",
  "c5304458b08f": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2660/s/SPT_C11CE33201",
  "aec68d5f3d09": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2660/s/SPT_C11CE33201",
  "277af8929b4f": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2660",
  "55b25145e6d0": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2750/s/SPT_C11CF76201",
  "5ce3e14c20d6": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2750/s/SPT_C11CF76201",
  "3e4b98839217": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2750",
  "f2637fe971ed": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2760/s/SPT_C11CF77201",
  "bd51190aa4c4": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2760/s/SPT_C11CF77201",
  "16689db981d7": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2760",
  "c55a5bc4bf10": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2830/s/SPT_C11CG30201",
  "b1b5b29098bd": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2830/s/SPT_C11CG30201",
  "2b1f344ea5f7": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2830",
  "c84e71e5964d": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2850/s/SPT_C11CG31201",
  "be388dcea7ea": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2850/s/SPT_C11CG31201",
  "62e57b261496": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2850",
  "1c7c14ddfe5d": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2860/s/SPT_C11CG28201",
  "494c6b992ae9": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2860/s/SPT_C11CG28201",
  "361c26542426": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2860",
  "ba174d4636c0": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2930/s/SPT_C11CK63201",
  "0443e4f47d76": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2930/s/SPT_C11CK63201",
  "49e05e0043be": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2930",
  "7469836a56f4": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2940/s/SPT_C11CK63203",
  "b42497ad8cbd": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2940/s/SPT_C11CK63203",
  "851df1c9495d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2940",
  "66c63e5b7243": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2950/s/SPT_C11CK62201",
  "9e948ab271ee": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2950/s/SPT_C11CK62201",
  "c1d1da1e53bb": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2950",
  "3e185a00d715": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2960/s/SPT_C11CK60201",
  "bf2257ea1e77": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2960/s/SPT_C11CK60201",
  "197f0861b96b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2960",
  "fb8e7ace71bc": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2970/s/SPT_C11CK62203",
  "5be25a3c59b1": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2970/s/SPT_C11CK62203",
  "ff5c758c01ef": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2970",
  "0cecbeec4be9": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2990/s/SPT_C11CK60203",
  "a00859e576fb": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-2990/s/SPT_C11CK60203",
  "9e1a25d9ad81": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-2990",
  "f06069310d5c": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3520/s/SPT_C11CC33201",
  "6c09d3f6af44": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3520/s/SPT_C11CC33201",
  "306bb754a66e": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-3520",
  "42fac06a8db0": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3530/s/SPT_C11CC32201",
  "09689be8cef7": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3530/s/SPT_C11CC32201",
  "187f3a6a6111": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-3530",
  "ea1a68943be1": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3540/s/SPT_C11CC31201",
  "ee2509f3c365": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3540/s/SPT_C11CC31201",
  "66bba1ce26b3": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-3540",
  "db44be789ea1": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3620/s/SPT_C11CD19201",
  "71fc3449db3a": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3620/s/SPT_C11CD19201",
  "779837d261b3": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-3620",
  "3cf24d4f3ea3": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3640/s/SPT_C11CD16201",
  "560eb0e99466": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-3640/s/SPT_C11CD16201",
  "0023f5c2f5e3": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-3640",
  "deb8a25751ee": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7010",
  "d76103c2637c": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7110",
  "b321b5f69f4d": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7210",
  "53a265887e99": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7510/s/SPT_C11CA96201",
  "7af2744e9429": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7510/s/SPT_C11CA96201",
  "47040812c079": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7510",
  "55de06ad60ef": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7520/s/SPT_C11CB58201",
  "fd72bc824ee7": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7520/s/SPT_C11CB58201",
  "605dd3e398fd": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7520",
  "43f0bdf0ddda": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7610/s/SPT_C11CC98201",
  "74d17f37d912": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7610/s/SPT_C11CC98201",
  "387247ed0b41": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7610",
  "322055ea8228": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7620/s/SPT_C11CC97201",
  "a90190c5a607": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7620/s/SPT_C11CC97201",
  "a6c1e11280a9": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7620",
  "3e94551d4ead": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7710/s/SPT_C11CG36201",
  "506f827d4a4a": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7710/s/SPT_C11CG36201",
  "b1c38444f15b": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7710",
  "b8ee4121edd0": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7720/s/SPT_C11CG37201",
  "d1afeba25ebc": "https://epson.ca/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-7720/s/SPT_C11CG37201",
  "dd729aecc441": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-7720",
  "5222e377d659": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-M1030",
  "346db8a2905d": "https://epson.com/Support/Printers/All-In-Ones/WorkForce-Series/Epson-WorkForce-WF-M1560/s/SPT_C11CC80201",
  "e870a5526a35": "https://www.epson.co.uk/en_GB/support/search?searchText=WorkForce%20WF-M1560",
  "7ccdec709bc5": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-200/s/SPT_C11CC48201",
  "b8d9b843b4a1": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-200/s/SPT_C11CC48201",
  "963e2833ef38": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-200",
  "4cd67361166e": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-300/s/SPT_C11CC01201",
  "1b1ff3c9c6cf": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-300/s/SPT_C11CC01201",
  "105c090ad899": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-300",
  "d6586b628163": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-310/s/SPT_C11CC88201",
  "40b78aea0cc6": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-310/s/SPT_C11CC88201",
  "886264647506": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-310",
  "2a93375f8d8f": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-320/s/SPT_C11CD87201",
  "05c0915663d8": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-320/s/SPT_C11CD87201",
  "afeeb0be3767": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-320",
  "263aa796562b": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-330/s/SPT_C11CE60201",
  "0fc6cca0814a": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-330/s/SPT_C11CE60201",
  "68553aae2cfc": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-330",
  "2a720a2b05c0": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-340/s/SPT_C11CF28201",
  "be1fd5419686": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-340/s/SPT_C11CF28201",
  "1e3f4bfd65f6": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-340",
  "d762e46fa32b": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-400/s/SPT_C11CC07201",
  "1c7619a6c96c": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-400/s/SPT_C11CC07201",
  "553cfeede0b8": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-400",
  "e119fecd7e1c": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-410/s/SPT_C11CC87201",
  "529285561976": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-410/s/SPT_C11CC87201",
  "92a48cf0986c": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-410",
  "b4f596473dc5": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-420/s/SPT_C11CD86201",
  "954d630543fd": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-420/s/SPT_C11CD86201",
  "2c5da20abeba": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-420",
  "d7e1e9636cc1": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-424/s/SPT_C11CD86202",
  "c830190a954b": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-424/s/SPT_C11CD86202",
  "8c9cd0cb38fc": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-424",
  "d6bb6f2a7e87": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-430/s/SPT_C11CE59201",
  "acf7068e4576": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-430/s/SPT_C11CE59201",
  "33018bfa5c56": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-430",
  "f6e3e9395759": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-434/s/SPT_C11CE59202",
  "b4ed58bf2d3b": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-434/s/SPT_C11CE59202",
  "1a2e2fb7254a": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-434",
  "b05c4fbb45d7": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-440/s/SPT_C11CF27201",
  "14a46f15d6f0": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-440/s/SPT_C11CF27201",
  "af1a9b41db01": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-440",
  "8f5d889f7143": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-446/s/SPT_C11CF27202",
  "280a2b5e99de": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-446/s/SPT_C11CF27202",
  "b0f2f093b879": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-446",
  "3f1e612e6eab": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-520/s/SPT_C11CE02201",
  "413d14d47569": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-520/s/SPT_C11CE02201",
  "c0aade20a750": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-520",
  "cc202211ca0a": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-530/s/SPT_C11CE81201",
  "59b2e447b4bf": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-530/s/SPT_C11CE81201",
  "39a4c14ff18b": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-530",
  "5fa68e35df01": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-600/s/SPT_C11CC47201",
  "9b0713706516": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-600/s/SPT_C11CC47201",
  "776f53406608": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-600",
  "df0889303788": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-610/s/SPT_C11CD31201",
  "43ddb1565b9e": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-610/s/SPT_C11CD31201",
  "ce1e80c21cd6": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-610",
  "b8b371f31fcc": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-620/s/SPT_C11CE01201",
  "3b91efbc1d56": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-620/s/SPT_C11CE01201",
  "e21a23d2cb86": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-620",
  "7229fb4812b9": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-630/s/SPT_C11CE79201",
  "9ece0393d280": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-630/s/SPT_C11CE79201",
  "0fde6955a729": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-630",
  "1f4e89b0229c": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-640/s/SPT_C11CF50201",
  "113c26e9719e": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-640/s/SPT_C11CF50201",
  "f57154c7c68b": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-640",
  "ae3fdfa52d04": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-800/s/SPT_C11CC45201",
  "723d3882735e": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-800/s/SPT_C11CC45201",
  "1798a4731846": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-800",
  "5ace5f3acfa8": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-810/s/SPT_C11CD29201",
  "7747dbe1e964": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-810/s/SPT_C11CD29201",
  "8436eefbd04b": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-810",
  "edb32625234f": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-820/s/SPT_C11CD99201",
  "63fb91d956ac": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-820/s/SPT_C11CD99201",
  "59d5bf3feaac": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-820",
  "a56ba7f272fc": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-830/s/SPT_C11CE78201",
  "3470840570d3": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-830/s/SPT_C11CE78201",
  "be3606533795": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-830",
  "fe6fceac1f09": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-850/s/SPT_C11CC41201",
  "6df70aac96db": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-850/s/SPT_C11CC41201",
  "f8a0984b3fc9": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-850",
  "cb4f2316d315": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-860/s/SPT_C11CD95201",
  "ed99e49eedd7": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-860/s/SPT_C11CD95201",
  "aa7cbbb59894": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-860",
  "203e76c60c94": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-950/s/SPT_C11CD28201",
  "96d99e3f5f8f": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-950/s/SPT_C11CD28201",
  "193d76005852": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-950",
  "a82279181ff5": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-960/s/SPT_C11CE82201",
  "ce4d4c6cb00c": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-960/s/SPT_C11CE82201",
  "c07fd763ab4a": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-960",
  "d310be5c330f": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-970/s/SPT_C11CH45201",
  "69aaf3b2fe7b": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-970/s/SPT_C11CH45201",
  "2eae471c0b61": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-970",
  "eb186b0411e1": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-980/s/SPT_C11CL95201",
  "3bdd2214eb82": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-980/s/SPT_C11CL95201",
  "048ee1d9b5cf": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-980",
  "c5b217651f09": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4100/s/SPT_C11CG33201",
  "c38a03ff53ae": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4100/s/SPT_C11CG33201",
  "62c085d96339": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-4100",
  "8405ca86afba": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4105/s/SPT_C11CG33202",
  "250bf3e5e85c": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4105/s/SPT_C11CG33202",
  "f108130b8bc6": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-4105",
  "dd01a89e49ee": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4200/s/SPT_C11CK65201",
  "c37e4801fc45": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4200/s/SPT_C11CK65201",
  "ff22b94f18fc": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-4200",
  "dc0ce5de29c7": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4205/s/SPT_C11CK65202",
  "842e3a283c56": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4205/s/SPT_C11CK65202",
  "d1157b72d2e9": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-4205",
  "fcbb8c62f1fd": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4250/s/SPT_C11CK65205",
  "4b3f6720aa77": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4250/s/SPT_C11CK65205",
  "c5dd21d648f8": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-4250",
  "86f608cf991d": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4255/s/SPT_C11CK65206",
  "1616e6dab6c1": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-4255/s/SPT_C11CK65206",
  "1a56a27eb579": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-4255",
  "dad229afbcb6": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-5100/s/SPT_C11CG29201",
  "8987a8d294e0": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-5100/s/SPT_C11CG29201",
  "2b9fda66ccbb": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-5100",
  "27c1cc68d21e": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-5200/s/SPT_C11CK61201",
  "d744eabe3990": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-5200/s/SPT_C11CK61201",
  "d26f41fe3d90": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-5200",
  "7b3689c67a4c": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-5250/s/SPT_C11CK61203",
  "8310b6a65da7": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-5250/s/SPT_C11CK61203",
  "bcad0d91a605": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-5250",
  "d8b10cbd22b0": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-6000/s/SPT_C11CG18201",
  "df30e4befaa6": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-6000/s/SPT_C11CG18201",
  "6f8f450cd20c": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-6000",
  "42c323c83185": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-6100/s/SPT_C11CG97201",
  "c05ac7efcb79": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-6100/s/SPT_C11CG97201",
  "39e6dfb44f01": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-6100",
  "ed931516cbd6": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-7100/s/SPT_C11CH03201",
  "7377c35d40fd": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-7100/s/SPT_C11CH03201",
  "3c7210aef32f": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-7100",
  "8b9851080d54": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8500/s/SPT_C11CG17201",
  "6315e2458973": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8500/s/SPT_C11CG17201",
  "007c220fb531": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-8500",
  "be1321de5470": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8600/s/SPT_C11CH47201",
  "95291575ff78": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8600/s/SPT_C11CH47201",
  "1eacf29c2d94": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-8600",
  "45033245bdf2": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8700/s/SPT_C11CK46201",
  "23b42cfbbd5c": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8700/s/SPT_C11CK46201",
  "7eb24697cd53": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-8700",
  "c160a786de2e": "https://epson.com/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8800/s/SPT_C11CL73201",
  "39f93da54b96": "https://epson.ca/Support/Printers/All-In-Ones/XP-Series/Epson-XP-8800/s/SPT_C11CL73201",
  "e1670108211a": "https://www.epson.co.uk/en_GB/support/search?searchText=XP-8800",
  "2b3e2e840472": "https://support.brother.com/g/b/productsearch.aspx?c=us&content=dl&lang=en",
  "18095b480ea3": "https://support.brother.com/g/b/productsearch.aspx?c=ca&lang=en",
  "94025da07cb2": "https://support.brother.com/g/b/productsearch.aspx?c=gb&content=dl&lang=en",
  "dde75a759ca2": "https://support.brother.com/g/b/productsearch.aspx?c=au&content=dl&lang=en",
  "2b668df62d08": "https://support.brother.com/g/b/producttop.aspx?c=us&lang=en&prod=dcpl2550dw_us",
  "4f7c231f0707": "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hll2350dw_us_eu_as",
  "4ecd12549fa4": "https://support.brother.com/g/b/downloadtop.aspx?c=ca&lang=en&prod=hll2350dw_us_eu_as",
  "e48f0a6f4288": "https://support.brother.com/g/b/downloadtop.aspx?c=au&lang=en&prod=hll2350dw_us_eu_as",
  "6c076d9ec82a": "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hll2370dw_us",
  "88138c1fd25c": "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=hll2395dw_us_as",
  "b6dbd592a8b7": "https://support.brother.com/g/b/downloadtop.aspx?c=au&lang=en&prod=hll2395dw_us_as",
  "54b315fc71ba": "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=mfcj1010dw_us_eu_as",
  "3360e22fccc9": "https://support.brother.com/g/b/downloadtop.aspx?c=ca&lang=en&prod=mfcj1010dw_us_eu_as",
  "17c61f59e953": "https://support.brother.com/g/b/downloadtop.aspx?c=gb&lang=en&prod=mfcj1010dw_us_eu_as",
  "8918cb29d416": "https://support.brother.com/g/b/producttop.aspx?c=us&faqid=faq00100544&lang=en&prod=mfcj4335dw_us_eu",
  "00172f0abc00": "https://support.brother.com/g/b/producttop.aspx?c=us&lang=en&prod=mfcj4535dw_us_eu",
  "d7880d538c7c": "https://support.brother.com/g/b/downloadtop.aspx?c=us&lang=en&prod=mfcl2710dw_us_eu_as",
  "fd36bf7b48da": "https://support.brother.com/g/b/downloadtop.aspx?c=ca&lang=en&prod=mfcl2710dw_us_eu_as",
  "d6f24d5aff5e": "https://support.brother.com/g/b/downloadtop.aspx?c=gb&lang=en&prod=mfcl2710dw_us_eu_as",
  "bca23b938610": "https://support.brother.com/g/b/downloadtop.aspx?c=au&lang=en&prod=mfcl2710dw_us_eu_as",
  "8efd6374d4fd": "https://support.brother.com/g/b/producttop.aspx?c=us&lang=en&pfs=1&prod=mfcl3780cdw_us_as",
  "caa70eca519b": "https://support.hp.com/us-en/drivers",
  "58655f53fc5d": "https://www.epson.co.uk/en_GB/support",
  "6ed5e83a70ea": "https://support.brother.com/g/b/productsearch.aspx?c=us&lang=en",
  "f2b314352742": "https://support.hp.com/gb-en/document/ish_4839960-4840167-16",
  "b5317aed6cb5": "https://support.usa.canon.com/kb/index?id=FAQ100626&page=content",
  "5aa2a926bf54": "https://epson.com/Support/Printers/All-In-Ones/ET-Series/sh/s101",
  "13e43eb232cc": "https://support.microsoft.com/windows",
  "fd7edefbb7a0": "https://support.apple.com/guide/mac-help/welcome/mac",
  "c2bb475f1c6b": "https://epson.com/Support/sl/s",
  "abd4b65dc710": "https://epson.com/Support/Printers/sh/s1",
  "d37d43220732": "https://support.hp.com/us-en/contact",
  "9855c0c4cc3d": "https://iplocate.io/",
  "89cd718cba33": "https://www.geojs.io/privacy/"
};
