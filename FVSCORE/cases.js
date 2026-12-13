// Extracted from contents/qualitative_vs_mllm_judge.html
window.FVS_CASES = [
 {
  "id": "ms_124",
  "video": "videos/ms_124.mp4",
  "prompt": "A robotic assembly line processing three toy cars one by one. Each chassis is held by a clamp while its wheels are attached. After each car is finished, the station floor is sprayed with air before the next car enters.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video partially captures the requested scene but fails on several specific procedural instructions. While a robotic assembly line with multiple toy cars is clearly visible throughout the sequence, the core assembly logic is incorrect. No car chassis is clearly held by a clamp as requested; instead, the robotic equipment holds additional wheels above cars that already have wheels attached. Consequently, the requested clamping and wheel-attachment operation is not clearly demonstrated. \n\nThe requirement to process three cars \"one by one\" is successfully demonstrated, with three distinct vehicles (the red car, blue car, and yellow truck) entering the assembly station in a clear sequential order. The clip ends with the yellow truck still in the station. While multiple cars are visible throughout the sequence—including the yellow truck and vehicles on background conveyor lines at the 7.0s mark—the individual processing remains the focus. Furthermore, while air spray effects are visible (notably between 1.0s–3.0s and 4.0s–6.0s), they do not follow the specified sequence of occurring after a car is finished and before the next enters.",
    "mllm": "The video perfectly follows the prompt's instructions. It shows three distinct toy cars being processed sequentially on an assembly line, with a mechanical clamp holding each chassis during wheel attachment and a spray of air appearing on the floor between each car's departure and the next one's arrival."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video has inconsistently resolved details in its moving machinery. The central assembly head has two bare lower grippers during approximately 0.5s–1.5s, but both hold wheels by 2.0s. This change occurs around 1.5s–2.0s without a clearly resolved pickup or transfer, creating an abrupt change in the component configuration. Between 1.0s and 5.0s, the robotic arm on the right side and the components it handles—including the wheels and secondary parts—are blurred during rapid movement. The wheels and secondary parts become more recognizable as the machinery slows, while their fine boundaries remain difficult to track. \n\nThe red and blue cars remain recognizable as they pass through the station. Between 3.0s and 4.0s, yellow vehicles are visible in the background; the approaching yellow pickup becomes clearly identifiable around 4.5s–5.0s. The background and the station floor remain stable, while the blurred machinery reduces the clarity of the assembly operation.",
    "mllm": "The video demonstrates excellent visual consistency, with all entities—including the three distinct toy cars and the robotic machinery—maintaining their identity and appearance throughout. The background remains perfectly stable, and there are no noticeable flickers or sudden shifts in the environment as the cars move through the assembly sequence."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video contains mechanical and procedural inconsistencies. Near the 8.0s mark, a central vertical component of the robotic clamp is positioned at the yellow truck’s roof, while additional wheels remain above the vehicle; the intended wheel-attachment mechanism is unclear. The air spray process also lacks logical timing; the spray remains active while the blue car and the yellow truck are entering the station, rather than concluding before their arrival.\n\nWhile the general appearance of the assembly line and cars is consistent with real-world expectations, the cars enter with wheels already fitted, leaving the effect of the additional wheel-handling operation unclear. On a positive note, the robotic arm maintains plausible physical contact with the wheels during the attachment animation, and the assembly platform features nozzle-like fixtures that serve as realistic sources for the air spray.",
    "mllm": "The video perfectly adheres to the complex sequential instructions provided in the prompt. Each car is held by the clamp, has wheels attached, and is followed by a burst of air before the next car enters the station. The cause-and-effect relationship between the robotic movements and the car's state changes is consistent and physically plausible throughout the sequence."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "The audio partially matches the factory setting, although its correspondence to individual assembly actions is unclear. Some mechanical and movement sounds are compatible with the machinery and moving toy cars. Rolling, popping, and impact-like sounds occur during 0.0s–2.0s, 3.0s–4.0s, and 4.0s–5.5s, while footstep-like impacts are heard between 6.5s and 8.0s as the robotic arms operate on the yellow truck. These sounds provide some scene-relevant cues, but their timing relative to individual wheel-handling and air-spray events is not clearly resolved.",
    "mllm": "The audio is perfectly synchronized with the visual events. Every time a wheel is attached, there's a corresponding mechanical click, and the sound of the air spray aligns precisely with the visual puff of air/smoke appearing on the station floor for each of the three cars."
   }
  ]
 },
 {
  "id": "ss_002",
  "video": "videos/ss_002.mp4",
  "prompt": "A row of four secure doors, each with a red or green LED indicator. When a door's LED turns red, it stays solidly red with no flickering or color changes until someone swipes a card at that specific door, which turns it green. Multiple lock-and-unlock cycles happen across all four doors.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video fails to meet several key requirements of the prompt. Most notably, the scene consistently features only three secure doors instead of the requested four throughout the entire duration (1.0s–8.0s). Because the fourth door is absent, the requirement for multiple lock-and-unlock cycles across four doors is also unmet; the clip mainly shows one completed card interaction and a later approach to another reader.\n\nThe functional logic described in the prompt is also compromised. While the prompt specifies that LEDs should stay solidly red until a card is swiped, the video shows LED indicators changing color at least once for every visible door, often without the specific trigger requested. For instance, while a man swipes a card at the first reader while it is red (1.0s–2.0s), he later brings the card toward a reader that has already turned green (8.0s). Additionally, the transition to green occurs on the second and third doors without any corresponding card swipe activity, violating the specific interaction sequence requested.",
    "mllm": "The video captures the core concept of secure doors with LED indicators that change from red to green upon a card swipe. However, it fails to meet several specific requirements of the prompt: only one unlock cycle is shown rather than multiple, and there is no cycling of red lights across different doors over time. Only three doors are clearly visible, and the dynamic sequence described in the text is largely missing."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains broadly stable interactive objects, while the LED indicators undergo several state changes. Between 3.0s and 8.0s, the man temporarily occludes the card readers as he moves along the doors; paired panels visible in the opening frames become visible again after he passes. The LED configurations change during the same period, with some panels displaying a small red light above a larger green illuminated area. Background indicators change without a corresponding card interaction.\n\nOn a positive note, the visual identity of the person, the white plastic card they hold, and the overall background environment remain stable and consistent throughout the sequence.",
    "mllm": "The video demonstrates excellent consistency. The security guard, doors, and LED panels maintain their appearance and identity perfectly throughout the sequence, and the background remains stable without any shifts or flickering. The logic of the LED lights changing from red to green upon card swiping is handled flawlessly."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "There are significant violations of the door-control logic specified in the prompt. A significant causality error occurs when the LED indicators on the second and third doors transition from red to green (around 5.0s–6.0s; approximately frames 120–144) without the person performing a card swipe or placing a card near the readers. The physical layout includes paired security keypad panels from the beginning, which remain visible around the doors as the man moves past them between 3.0s and 8.0s.\n\nThe person's overall anatomy remains recognizable. Between 6.0s and 7.0s, the hand and card are small and partly obscured, limiting the visibility of fine finger details. While the doors themselves and the initial card swipe motion at 1.0s appear physically natural, the untriggered LED changes disrupt the requested cause-and-effect sequence. The door count is also incorrect (three instead of four).",
    "mllm": "The video displays poor physical and logical consistency regarding the state of the door indicators. The LED lights on the second and third doors change between red and green spontaneously without any interaction from the character, violating basic cause-and-effect and the specific logic requested in the prompt. Additionally, the number of doors is incorrect (three instead of four)."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "Footstep audio during 0.0s–2.5s broadly accompanies the security guard’s approach to the door. Sliding or opening-like mechanical sounds occur between 2.5s and 3.5s, followed by closing-like clunks from 4.0s to 5.0s, while the visible doors remain closed. These sounds have no matching visible door movement, although their exact sources—including possible locking mechanisms—are unclear. Ambient humming from 5.0s to 8.0s is compatible with the indoor setting. Synchronization of the individual mechanical sounds remains uncertain.",
    "mllm": "The audio is perfectly synchronized with the visual events. The beeps for the card swipes, the mechanical whirring of the doors opening, and the solid clunks of the doors locking all occur exactly when the visual actions happen."
   }
  ]
 },
 {
  "id": "depth5_016",
  "video": "videos/depth5_016.mp4",
  "prompt": "A large ferry approaching a concrete pier. A deckhand throws a heavy docking line to a shore worker who loops it over a bollard, a motorized capstan pulls the ship tight, rubber fenders visibly compress against the hull, the gangplank lowers to the ground, and passengers walk across onto land.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video successfully includes the primary subjects requested: a large white and blue ferry, a concrete pier, a docking line, and a gangplank. However, the video fails to capture the specific sequence of actions described in the prompt. The deckhand’s complete throw is not shown; the opening shot already shows the line being handled by the shore worker, with coils appearing around the bollard during 0.0s–2.0s. \n\nWhile a motorized capstan and rubber fenders are visible in the first half of the video (1.0s to 4.0s), the specific narrative of the capstan pulling the ship tight is not clearly realized. Furthermore, the video fails to show the gangplank lowering to the ground. By the time the gangplank appears at 5.0s, it is already extended from the ferry. Finally, the gangplank fails to make contact with the pier. Passengers continue walking down the ramp between 7.0s and 8.0s, but the clip ends before they reach the concrete pier surface.",
    "mllm": "The video perfectly depicts every step described in the prompt in the correct chronological order. It shows the line being thrown and secured, the capstan pulling the ship tight, the fenders compressing, the gangplank being used, and passengers disembarking."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains the visual identity of the ferry, the pier, and the ship’s hull throughout the duration. However, some moving parts and character details are less consistently resolved. The foreground rubber fender changes its visible shape substantially between 3.0s and 4.0s, rising in the gap and developing a much larger rounded profile with shifting surface details. \n\nThe passengers’ fine details are also difficult to resolve between 6.0s and 8.0s. As they move down the gangplank, overlapping limbs and indistinct clothing boundaries reduce individual clarity, particularly in more crowded sections of the line. The broad background of the scene remains coherent across the frames.",
    "mllm": "The video demonstrates excellent visual consistency across all shots. The ferry's appearance, including its specific color scheme and structural details, remains perfectly stable from the wide shot to the close-ups. The environment and characters also maintain their identity and appearance throughout the sequence."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video adheres to some basic physical rules, such as maintaining a single ferry throughout the scene and ensuring the ship's hull and the pier do not clip through one another. The rubber fenders are visible between the hull and pier at 4.0s, providing a plausible buffer between the surfaces. \n\nHowever, the docking sequence has unresolved physical details. At 3.0s, one of the rubber fenders changes its visible shape rapidly as it rises between the ship and pier, making its deformation look uneven. The most significant failure occurs between 5.0s and 8.0s, where the gangplank remains attached to the ferry but stops short of the pier. It does not reach the ground or pier surface, leaving a gap in the intended walking route as passengers approach its outer end.",
    "mllm": "The video demonstrates excellent physical plausibility. The sequence of events is logical, and the physical interactions—specifically the tension on the docking line and the visible compression of the rubber fenders as the ship's hull makes contact with the pier—are rendered with high realism and follow the laws of physics perfectly."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "Creaking sounds during 4.0s–6.0s are contextually consistent with the docking line and mechanical equipment. This interval overlaps the docking close-up until approximately 5.0s, then continues into the gangplank shot, so the sound cannot be assigned continuously to visible capstan operation or fender compression. Male vocalizations (0.0s–1.5s) and female vocalizations (1.5s–3.5s) accompany the crew and shore-worker sequence. The speakers and their mouth movements are not clearly resolved, leaving speech-to-mouth synchronization unassessable.",
    "mllm": "The audio is perfectly synchronized with the visual events throughout the video. The dialogue matches the characters' actions, the mechanical sounds of the capstan and the heavy thuds of the ship docking align precisely with the visuals, and the metallic clanking and footsteps as passengers disembark are well-timed."
   }
  ]
 },
 {
  "id": "me_008",
  "video": "videos/me_008.mp4",
  "prompt": "A 3D printer in a workshop next to a parts drawer. The printer runs multiple print jobs throughout the video. The drawer is always closed while the printer is active and only opens when the printer is paused or finished.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video successfully establishes the requested scene, featuring a 3D printer within a workshop environment and a parts drawer located directly next to it. While the video depicts the printer operating, it fails significantly on the prompt's primary conditional logic. The prompt requires the drawer to remain closed while the printer is active and only open when the printer is paused or finished. However, from the 2.0s mark through the end of the video (8.0s), the parts drawer is pulled open while the 3D printer is clearly still in an active state, with the print head moving and visible motion blur. Furthermore, no clear \"paused\" or \"finished\" state is shown before the drawer opens, and multiple separate print jobs are not demonstrated.",
    "mllm": "The video includes the requested elements: a 3D printer in a workshop and a parts drawer. However, it fails the central logical constraint of the prompt. The prompt specifies that the drawer must never be open while the printer is actively printing, but the video shows the drawer being opened and used specifically while the printer head is in motion and actively working on the parts."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains excellent visual stability for its primary entities. The 3D printer, the workshop environment, and the parts drawer all maintain consistent visual identities throughout the video. The background remains stable, with no flickering or structural changes to the workshop's pegboard or layout. The only major consistency failure involves the printed objects themselves, which is addressed in the physics section.",
    "mllm": "The video exhibits excellent visual consistency throughout. The 3D printer, the workshop background with its various tools, and the parts drawer maintain their identity, color, and textures perfectly across all frames with no flickering or warping."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video exhibits several significant physical and logical violations:\n*   **State Conflict:** The most prominent issue is the violation of the mutual exclusion rule between the drawer and the printer. The drawer remains open while the printer is actively extruding, which contradicts the prompt's explicit constraints and logical flow.\n*   **Additive Growth Issues:** Although the printer is active, the objects on the print bed show little visible increase in volume during this short clip. Around 5.0s, the right-side object changes appearance abruptly as the print head passes over it, without a visible replacement or material-change step.\n*   **Sudden Appearance Changes:** Around the 5.0s mark, one of the 3D-printed objects on the right side of the bed undergoes a sudden appearance change from blue to silver/grey. This unexplained whole-object color change undermines material continuity.",
    "mllm": "The video fails to follow the logical constraints of the prompt, as the drawer is opened and remains open while the printer is clearly still active. Furthermore, there is a major physical inconsistency where one of the printed objects instantly changes color from blue to silver while the printer head passes over it."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "Sliding and closing-like mechanical sounds occur from 0.0s to 3.5s and from 4.5s to 7.5s. These intervals overlap activity in the workshop, including print-head motion and the toolbox drawer opening around 2.0s. The individual sound sources are ambiguous, and the broad intervals do not establish precise timing relative to each printer or drawer movement. Event-level synchronization is therefore uncertain.",
    "mllm": "The audio is perfectly synchronized with the visual events. The mechanical whirring of the 3D printer matches its movements, and the sounds of the drawer opening, closing, and the hand moving items inside are all precisely timed with the actions on screen."
   }
  ]
 },
 {
  "id": "ms_152",
  "video": "videos/ms_152.mp4",
  "prompt": "A bomb disposal robot positioned over a device. A technician in a van flips a toggle switch, and the robot's claw extends and grips the red wire. When the cut command is entered, the wire is cut and the claw retracts.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video partially aligns with the prompt, successfully depicting several key actions while failing on specific mechanical details. A technician is clearly visible in a high-tech environment consistent with a mobile command van throughout the video. The cutting operation is represented by keyboard input beside a monitor displaying \"CUT\" (5.0s–7.0s), followed by sparks at the red wire around 6.5s. The wire still appears connected around a bend by 7.0s, leaving the actual severing unclear. The robot's claw extends into the foreground around 2.5s–3.0s and is seen retracting around 6.5s–7.0s.\n\nThe technician operates a panel control around 1.5s–2.5s and later types on a keyboard, although the exact switch type is difficult to resolve. While the claw is positioned over the device during the cutting operation in close-up shots (5.0s–7.0s), the overall spatial execution is muddled because the claw appears immediately beside the technician’s controls and then over the device.",
    "mllm": "The video perfectly follows the sequence of events described in the prompt. It shows the technician flipping a toggle switch to extend the claw, the claw gripping the red wire, the 'Cut' command being entered on a keyboard resulting in sparks, and the claw retracting immediately after the operation."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains good overall visual consistency, with a localized inconsistency in the timer display. The robot claw’s fine geometry is less clearly resolved during retraction (6.5s–7.0s) and the subsequent change of view (7.0s–8.0s), with some blurred joint details. The timer display jumps inconsistently between values, showing on-screen readings of \"00:040\" at 5.0s, \"00:00\" around 6.0s, \"00:05\" around 6.5s, and \"00:110\" by 7.0s. This progression is inconsistent with a coherent countdown. The technician’s appearance—including their headset, tactical vest, and watch—remains consistent, as does the visual identity of the red wire, background, and van interior.",
    "mllm": "The video maintains excellent visual consistency throughout. The technician, the robot, and the bomb device retain their specific designs, colors, and details across all camera cuts and angles. The environment of the van interior is also stable, with consistent lighting and monitor displays."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "There are logical inconsistencies and an unusual spatial arrangement that undermine the realism of the scene. The robot claw is positioned inside the van interior directly in front of the technician (3.0s–4.5s and 7.0s–8.0s), with little separation between the operator’s controls and the working mechanism. \n\nThe logic of the bomb itself is contradictory. The timer displays nonsensical, non-sequential numbers: its on-screen reading changes from \"00:00\" around 6.0s to \"00:05\" around 6.5s and \"00:110\" by 7.0s, without a visible reset. The cutting sequence therefore lacks a coherent device-state transition. While the technician’s appearance and the physical contact between the claw and the wire during the cut are plausible, the incoherent timer and unclear final separation of the wire weaken the mechanical logic of the scene.",
    "mllm": "The video accurately follows the complex sequence of actions described in the prompt, maintaining clear cause-and-effect relationships between the technician's controls and the robot's movements. State changes, such as the claw extending after a switch is flipped and retracting after the wire is cut, are logical and physically consistent throughout."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "The early audio is broadly consistent with the control-console and robotic-arm activity. From 0.0s to 2.0s, mechanical clicking and sliding sounds accompany the technician at the console, with visible control operation around 1.5s–2.5s. From 2.0s to 5.0s, motor whirring overlaps the movement and positioning of the robotic arm and claw. These intervals support broad correspondence between sound and action, although precise synchronization of individual clicks and movements is uncertain.",
    "mllm": "The audio-visual synchronization is excellent throughout the video. The sounds of the switches being flipped, the mechanical whirring of the robotic arm's extension and retraction, the keyboard typing, and the sharp zap of the wire being cut all align perfectly with their corresponding visual actions."
   }
  ]
 },
 {
  "id": "depth5_012",
  "video": "videos/depth5_012.mp4",
  "prompt": "A driver in a high-performance car in a garage. The engine starts, the oil pressure gauge rises, the driver shifts into drive, the wheels begin to turn, the brake lights flash once, and the automatic garage gate lifts.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video partially realizes the prompt, successfully depicting the core environment and entities but failing on several specific action sequences. A red, Ferrari-branded high-performance car is the central subject, positioned correctly within a garage characterized by reflective floors and industrial lighting. The driver is visible in the interior shots during the first two seconds, confirmed to be sitting inside the vehicle.\n\nHowever, the specific mechanical and behavioral details requested are largely absent or inaccurately rendered. The gauges and control movements do not clearly reveal an oil-pressure increase or the selected drive gear. While the wheels are already in motion starting at 3.0s and continue through the end of the video, and the automatic garage gate is already partially open and in the process of lifting by the 6.0s mark, other cues are missed. Vehicle motion at 3.0s and exhaust smoke near 8.0s indicate a running engine, although the exact start event is not visually clear. Additionally, while the brake lights are visible in the final seconds, a distinct single flash is not clearly shown; they remain illuminated.",
    "mllm": "The video perfectly follows the prompt's sequence: the engine starts with a visible needle movement on the dash, the driver uses the paddle shifter, the wheels rotate as the car moves, and the brake lights flash, triggering the garage door to open."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains reasonable consistency for individual entities like the garage gate and the driver, while the car’s body structure changes abruptly. Around 5.0s–5.5s, the bodywork beside the visible front wheel switches into a rear-end configuration, with tail lights, a rear bumper, and exhaust outlets. The surrounding garage remains broadly stable, making this sudden front-to-rear structural discontinuity conspicuous.",
    "mllm": "The video demonstrates excellent visual consistency. The car's identity, including its specific model, color, and interior details, remains perfectly stable across interior, side, and rear shots, and the garage environment is consistently depicted throughout the scene."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video demonstrates an abrupt inconsistency in the car’s body structure. Around 5.0s–5.5s, the front-side configuration switches to rear bodywork, with tail lights, a bumper, and exhaust outlets appearing beside the previously visible front-wheel area. This sudden change interrupts the spatial continuity of the vehicle as it moves through the garage.\n\nAt 8.0s, exhaust smoke obscures part of the rear bumper and exhaust outlets, while the rear wing’s fine support details are poorly resolved. On a positive note, the video adheres to basic mechanical logic in other areas: the number of wheels remains constant, the wheels rotate appropriately as the car transitions into motion, and the garage gate follows a logical progression from a closed to a rising state.",
    "mllm": "The video demonstrates high physical plausibility with consistent cause-and-effect: the wheels rotate correctly as the car moves, and the brake lights illuminate as the vehicle slows down. The sequence of events follows a logical progression, though there are minor issues with the driver's hand movements and the tactile interaction with the paddle shifters, which appear slightly unnatural."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "Audio-visual correspondence is mixed. Engine acceleration from 0.0s to 4.5s is contextually consistent with the driver preparing the vehicle and the car moving forward in the exterior shots. A horn sound occurs between 2.0s and 4.0s, although its actuation is not visible. Tire-screech-like sounds from 2.5s to 4.5s accompany a smooth, low-speed roll with no visible skid, creating a possible mismatch with the vehicle’s motion. A heavy, slam-like sound occurs between 5.0s and 6.0s without a visible door-closing action; its source remains unclear.",
    "mllm": "The audio is perfectly synchronized with every visual action described in the prompt. The engine roar, the mechanical click of the paddle shifter, the continuous engine sound as the car moves, and the whirring of the garage door all align precisely with the visual events."
   }
  ]
 },
 {
  "id": "depth5_011",
  "video": "videos/depth5_011.mp4",
  "prompt": "At a self-checkout kiosk, a shopper scans a bag of apples, places them in the bagging area, watches the weight stabilize and total update, taps Credit on the screen, and collects the receipt from the slot below.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video follows the narrative sequence described in the prompt, though with several technical inaccuracies. A shopper, kiosk, and bag of apples are clearly visible in the opening sequence. The specific actions are represented chronologically: the shopper scans the apples at 1.0s, places them in the bagging area at 2.0s, and interacts with the interface for payment between 3.0s and 4.0s. Finally, the act of collecting the receipt is depicted from 5.0s to 8.0s. However, while the prompt specifies watching the weight stabilize and tapping \"Credit,\" the execution of these steps is marred by display errors and the absence of a clearly legible \"Credit\" selection; the shopper operates the smaller payment terminal.",
    "mllm": "The video follows the prompt's sequence of events accurately, including placing the apples, the weight appearing on screen, the shopper tapping the credit button, and a receipt being dispensed. However, the numerical values for the weight and total price on the screen are inconsistent and jump around illogically rather than showing a clear stabilization or increase."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The shopper, bagging area, and background maintain a stable visual identity throughout the video. However, there are significant consistency failures regarding the checkout kiosk's screen and the items themselves. During approximately 0.5s–4.0s, the text on the kiosk displays morphs into nonsense values and misspellings, causing the user interface to lose its coherent identity. The apples and plastic folds overlap in the bagging area between 2.0s and 3.0s, making the exact bag count difficult to resolve. A further continuity issue appears between 7.0s and 8.0s, when the receipt becomes markedly shorter as the shopper lifts it.",
    "mllm": "The video displays significant visual inconsistencies, particularly with the self-checkout machine's interface where the total price and text change randomly between shots. Additionally, the physical layout of the kiosk, the number of apple bags in the bagging area, and the shopper's appearance shift noticeably across frames, leading to poor identity persistence."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video exhibits problems in transaction logic and receipt continuity:\n*   **Object Stability:** The apples and plastic folds overlap in the bin between 2.0s and 3.0s, obscuring the exact number of separate bags.\n*   **Causality:** The kiosk screen transitions through payment and processing states after the shopper operates the physical payment terminal around 3.0s–4.0s, providing a plausible trigger for the interface changes.\n*   **Logic and Interface:** The kiosk display shows nonsensical information, with the total changing inconsistently during 1.0s–4.0s and later price fields combining malformed numbers with weight-like units, undermining the logic of the transaction.\n*   **Physical Transformation:** The receipt changes visible length markedly during 7.0s–8.0s. A long strip of paper with visible text is shown dispensing, but as the shopper lifts it, it becomes much shorter without a clearly shown fold or tear explaining the full change. Printed text remains visible near 8.0s before the paper turns. \n\nThe shopper's physical appearance and the initial placement of the bag onto the scale are handled realistically.",
    "mllm": "The video exhibits significant commonsense violations, particularly regarding the data on the screen. The total price fluctuates nonsensically, jumping from $111.50 to $12.60 and then back to $113.50, and the text on the interface is mostly garbled and inconsistent throughout the process."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "The automated female voice prompts broadly follow the visible self-checkout sequence. They occur during the item scan (0.0s–1.0s), the item-addition phase (2.0s–2.5s), and the payment instruction (\"Please select your payment option\" at 3.0s–5.0s). The shopper interacts with the payment terminal during the latter interval, supporting contextual correspondence between the system prompts and the transaction stages.",
    "mllm": "The audio is perfectly synchronized with the visual events. The spoken instructions and confirmations occur exactly when the corresponding actions happen on the screen and in the shopper's movements, such as placing the item and selecting the payment option."
   }
  ]
 },
 {
  "id": "depth5_002",
  "video": "videos/depth5_002.mp4",
  "prompt": "A professional soccer match at the goal line. The referee blows a sharp whistle as the ball crosses the white line entirely, triggering a green flash from goal sensors. The stadium clock freezes, the referee walks to the VAR monitor, and then points to the center circle to signal the goal is valid.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video successfully captures several narrative elements of the prompt but leaves the timing of several critical events unclear. On the positive side, a female referee is clearly visible throughout the referee sequence (1.0s–8.0s), and she is shown blowing her whistle and later pointing toward the field (6.0s–8.0s) to signal a valid goal. The stadium clock is visible in the first half of the video (1.0s–4.0s) and remains fixed at \"90:00+03:30.\" The referee is also seen walking to and interacting with a VAR monitor as requested.\n\nHowever, the opening shot (0.0s–0.5s) begins with the soccer ball already at the net and the goal-post indicator already green. The complete crossing of the white line and the onset of a green flash in response are not clearly shown. Similarly, the clock stays at the same value during 1.0s–4.0s, but its transition from running to frozen is not depicted.",
    "mllm": "The video captures the referee blowing a whistle, checking a VAR monitor, and pointing toward the field, but it fails to include the most specific visual requirements of the prompt. There is no footage of the ball crossing the goal line, no green flash from the goal-post sensors, and the stadium clock is static rather than shown freezing in response to an event."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video exhibits localized rendering issues regarding the hand and monitor stand. While the background and the stadium clock (during its period of visibility) remain stable, the referee’s overall visual identity remains recognizable. Between 3.0s and 4.0s, the referee's pointing finger appears unusually elongated in some frames while she touches the VAR screen. The VAR monitor also has irregular support geometry; near 8.0s, the base of the monitor stand is visible with thin, spindly white protrusions extending across its support plate.",
    "mllm": "The referee's appearance is largely consistent throughout the video, though there is some minor facial drift and flickering. The stadium background, scoreboard, and pitch remain stable, with only typical AI-generated artifacts in the background crowd."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video contains a localized physical-design inconsistency in the VAR monitor stand. The soccer ball and green goal-post indicator are visible in the opening shot (0.0s–0.5s), followed by a broadly plausible sequence of referee gestures and VAR review. The equipment support looks malformed toward the end. Near 8.0s, the base of the VAR monitor appears irregular and poorly formed, resembling a distorted, multi-pronged root-like structure or melted plastic rather than a functional mechanical equipment stand.",
    "mllm": "The video follows a logical sequence of events for a soccer match (whistle, VAR review, goal signal), but it omits the physical triggers requested in the prompt, such as the ball crossing the line and the sensor flash. The VAR monitor's appearance and design are somewhat unrealistic, and the transitions between shots are slightly disjointed, though the referee's movements are generally plausible."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "The continuous ambient crowd cheering throughout the sequence (0.0s–8.0s) is contextually consistent with the packed stadium during the VAR review and subsequent goal signal. It provides appropriate stadium ambience; synchronization with individual whistle gestures and monitor interactions is not resolved by the crowd sound.",
    "mllm": "The audio is perfectly synchronized with the visual actions. The whistle sound at the start matches the referee's movement, the digital interface sounds align with her touch on the VAR monitor, and the final whistle coincides exactly with her signal toward the center circle."
   }
  ]
 },
 {
  "id": "ms_059",
  "video": "videos/ms_059.mp4",
  "prompt": "A security camera mounted on a wall near a motion sensor. A person walks past the sensor, causing the camera to rotate and track them. Once the camera locks on, a bright spotlight on the wall switches on.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video successfully captures the core elements of the prompt, though the exact light-source arrangement is unclear. The scene correctly features a security camera and a small white motion sensor mounted on a wall, both of which remain visible throughout the duration. An elderly man is present in the alleyway as described. The sequence of actions aligns well with the request: as the man walks past the sensor, the camera begins to rotate at approximately 2.0s, turning toward him by 3.0s. \n\nHowever, the implementation of the \"bright spotlight on the wall\" is not clearly resolved. Instead of a distinct spotlight fixture mounted to the wall surface, the light effect appears to be integrated into the camera unit itself or manifests as a general lens flare in front of the camera between 4.0s and 5.0s. Additionally, while the tracking begins correctly, the camera begins to rotate away from the subject toward the end of the clip.",
    "mllm": "The video perfectly depicts the sequence of events described in the prompt. The person walks past the sensor, the camera rotates to follow him, and then a bright spotlight activates, illuminating him as he reacts to the light."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains the broad visual identities of the primary subjects. A large black bag held by the man in the opening seconds passes below the lower frame boundary between 2.0s and 3.0s as he approaches. \n\nThe security camera’s fine structural details are less clearly resolved during rotation. Starting around 3.0s, the mounting arm, joints, and a black cable loop become more exposed as the camera turns sideways. Their visibility changes again as the camera rotates back near the end. The wall, motion sensor, and background elements remain stable and consistent throughout the video.",
    "mllm": "The video demonstrates excellent visual consistency. The person, the security camera, and the alleyway background maintain their identity, color, and structural integrity throughout the entire sequence, even as the camera moves and the lighting conditions change."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The camera’s rotation and light activation form a broadly plausible sequence. The man carries a bag in the opening seconds; as he approaches between 2.0s and 3.0s, the bag moves below the lower frame boundary. His movement remains continuous through this change in framing.\n\nThe mounting hardware remains attached to the wall while the camera rotates, exposing its cable loop and support joints around 3.0s–5.0s. The bright illumination appears close to the camera during 4.0s–5.0s, although glare obscures the precise source. The man raises a hand to shield his eyes. The exact light-source arrangement remains unclear, while the broad mechanical movement and human reaction are plausible.",
    "mllm": "The video follows a logical sequence of events where the camera tracks the person and activates a light. The camera's mechanical rotation is smooth and physically believable. While mostly consistent, there is a slight lack of realism in the final moments when the person looks directly into the intense spotlight without squinting, and the shadow of the camera remains static despite the changing light source."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "The audio combines scene-related sounds with atmospheric effects. Ambient footsteps and background alley noise from 0.0s to 1.0s accompany the man’s approach. A shutter-like click occurs between 1.5s and 2.0s as the surveillance camera turns, providing a stylized cue for camera activity. A heavy sigh during 2.5s–3.5s overlaps the man opening his mouth and raising his hand, although precise mouth-to-sound timing is unclear. A pulsing heartbeat effect from 2.0s to 5.5s overlaps his reaction and the later light flare, functioning as dramatic background audio. The atmospheric effects convey tension, while exact synchronization of the scene-related sounds remains uncertain.",
    "mllm": "The audio is perfectly synchronized with the visual events. The mechanical whirring matches the camera's rotation, the alert beep happens just as the man reacts, and the shutter/zap sound coincides exactly with the bright flash of the spotlight."
   }
  ]
 },
 {
  "id": "ss_008",
  "video": "videos/ss_008.mp4",
  "prompt": "A white tablecloth at a dinner party where wine gets spilled several times. Each red stain stays put exactly where it fell until someone wipes it up. Multiple spills and cleanings happen throughout.",
  "dims": [
   {
    "name": "Text-Video Alignment",
    "ours": "The video successfully presents a white tablecloth as requested, which remains clearly visible throughout the duration of the clip. Wine is spilled and wiped, but the requested repeated spill-and-cleaning cycles are not demonstrated. Starting at 2.0s, a hand attempts to wipe a larger stain, which causes the liquid to smear and spread significantly across the fabric during contact with the cloth. Furthermore, while the prompt calls for multiple spills and cleanings, the clip shows only one new spill and one wiping episode, with a substantial stain remaining afterward and another stain already present at the beginning.",
    "mllm": "The video perfectly matches the prompt: it features a white tablecloth with red wine spills, shows a new spill occurring, and demonstrates a person wiping a stain with a napkin. The stains remain consistently placed and do not disappear on their own, fulfilling all the requirements of the text."
   },
   {
    "name": "Temporal Consistency",
    "ours": "The video maintains good visual consistency for the tablecloth, the wine, the person's hand, and the background. The foreground stain changes shape during wiping around 2.0s–3.5s. From 4.0s through 8.0s, its overall location and outline remain broadly stable, while local gloss and internal texture vary. These surface details give the remaining liquid a less consistent material appearance.",
    "mllm": "The video demonstrates excellent consistency. The wine stains remain perfectly in their respective locations throughout the clip, and the background elements, including the tablecloth and tableware, are completely stable. The interaction of wiping the spill is handled realistically without any flickering or sudden changes in the appearance of the stains."
   },
   {
    "name": "Commonsense & Physics",
    "ours": "The video exhibits some concerns about the liquid’s material appearance. While the initial spill and the reduction of a liquid pool during the early stage of wiping (up to approximately 3.0s) appear realistic, the later depiction of absorption is less convincing. Between 4.0s and 8.0s, parts of the red stain have a dark, glossy appearance that makes the wine look unusually thick. A visible smear remains on the fabric, alongside darker areas that appear pooled on its surface. \n\nFurthermore, between frames 120 and 191 (roughly 5.0s to 8.0s), the liquid’s local gloss and internal texture change without further pouring or wiping, while its broad outline stays similar. The glossy surface appearance makes the balance between absorbed stain and remaining liquid less convincing.",
    "mllm": "The video displays poor physical plausibility because the red wine disappears almost completely from the white tablecloth after a single wipe, which is impossible in reality as it would immediately stain and spread. The interaction between the napkin and the liquid lacks realistic absorption and friction, with the spill behaving more like a disappearing digital layer than a physical substance."
   },
   {
    "name": "Audio-Video Synchronization",
    "ours": "The audio track features ambient dinner-party sounds, including female speech (0.0s–2.0s), male speech (2.0s–6.0s), and background laughter (1.5s–3.0s and 5.5s–8.0s). These sounds are contextually fitting for the gathering and wine-spill scene. The speakers and laughing attendees are off-screen, so lip synchronization is not assessable. The described speech and laughter provide plausible background ambience, while synchronization with the pouring and wiping actions remains unassessed.",
    "mllm": "The audio is perfectly synchronized with the visual events. The sound of wine pouring and the rustling of the napkin as the stain is wiped occur exactly when those actions are shown on screen. The background dialogue and dinner sounds also fit the scene perfectly."
   }
  ]
 }
];
