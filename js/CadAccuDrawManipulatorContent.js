class CadAccuDrawManipulatorContent {
  static getMeta() {
    return {
      kicker: 'Direct-3D Interaction & Smart Rigging',
      title: '15. AccuDrawManipulator: 3D Move, Rotate, Resize & IK',
      subtitle: 'How Library/AccuDrawManipulator.js spreads contextual 3D planes, plane-bias hints, axial gestures, multi-axis dials, base-grounded scaling, and 2-bone IK across Human, Pleasure & Pain, and Workshop.'
    };
  }

  static manifest() {
    return [
      {
        section: 'manip_lab',
        partLabel: 'Chapter 15 • Live Interactive Lab',
        title: 'Live 3D Manipulator & IK Tracking Laboratory',
        blocks: [
          { id: 'comp_accudraw_manipulator_lab', type: 'component', component: 'CadAccuDrawManipulatorLab' },
          { id: 'p_manip_intro_1', type: 'p' }
        ]
      },
      {
        section: 'manip_primitives',
        partLabel: 'Chapter 15 • Core Instruments',
        title: 'The Four Direct-3D Manipulation Modalities & Plane Hints',
        blocks: [
          { id: 'p_manip_modes_1', type: 'p' },
          { id: 'sidebar_manip_classes', type: 'sidebar', kicker: 'Library/AccuDrawManipulator.js', title: 'Component Architecture, Plane Bias & Smart Grounding' }
        ]
      },
      {
        section: 'manip_spreading',
        partLabel: 'Chapter 15 • Multi-App Deployment',
        title: 'Spreading AccuDraw Across Human, Pleasure & Pain, and Workshop',
        blocks: [
          { id: 'p_manip_apps_1', type: 'p' },
          { id: 'sidebar_manip_workshop_smart', type: 'sidebar', kicker: 'Workshop Smart Props', title: 'Red Luxo Lamp IK & Desk Calibration Block' },
          { id: 'p_manip_attach_recipe', type: 'p' }
        ]
      }
    ];
  }

  static p_manip_intro_1() {
    return [
      "While `accuCad` provides a full CAD drafting workstation, other 3D apps—such as posing limbs in **Human**, positioning neural lattices in **Pleasure & Pain**, or manipulating smart props in **Workshop**—need lightweight, direct-in-3D manipulation without loading a full drafting command loop.",
      "`Library/AccuDrawManipulator.js` distills AccuDraw's spatial intelligence into a zero-dependency Three.js Lego module (`CadModules.loadSlices(['manipulator'])`). Any `Object3D` can declare `userData.accuDrawHints` or call `AccuDrawManipulator.attach(...)` to gain view-ranked plane flipping with declarative plane-bias hints, screen-inferred axis sliding, multi-axis dial rotation, base-grounded 3D resizing, and analytical 2-bone IK."
    ];
  }

  static p_manip_modes_1() {
    return [
      "Every manipulator mode stays synchronized to a shared `RelativeFrame3D` (supporting world, parent-relative, or joint-relative orthonormal frames) and automatically adjusts its visual handle scale based on camera distance (`autoScaleWithCamera`) so handles remain crisp whether zoomed onto a tiny desk prop or wide across a room.",
      "Objects resting on a desk or floor can also pass `defaultPlane: 'top'` (or `planeBias: { y: 0.65 }`), biasing `RelativeFrame3D.rankPlanesForView()` toward the horizontal **TOP (Horiz)** plane even from low eye-level camera angles—so dragging slides across the surface by default, while clicking the disc or pressing `Space` flips to **FRONT (XY)** or **SIDE (YZ)** whenever you want to lift vertically."
    ];
  }

  static sidebar_manip_classes() {
    return [
      "Direct-3D Primitives in `Library/AccuDrawManipulator.js`:\n" +
      "• `PlaneFlipper3D` (`mode: 'planeFlip'`, hotkey `1`/`M`): Ranks construction planes (`TOP (Horiz)`, `FRONT (XY)`, `SIDE (YZ)`) by camera alignment + optional `defaultPlane` / `planeBias` hints (ignoring bias if edge-on `< 0.14`). Stays on the dragged plane after release; clicking the disc or pressing `Space` flips cleanly between planes.\n" +
      "• `AxisGesture3D` (`mode: 'axisGesture'`, hotkey `2`/`A`): Infers which 3D axis (`X`, `Y`, `Z`) you intend from a short screen stroke, with pause-to-reanchor support.\n" +
      "• `Dial3D` (`mode: 'dial'`, hotkey `3`/`R`): Renders a graduated 3D protractor with sweep wedge and `Shift` 15° snapping. Clicking the inner hub (or pressing `Space`) cycles rotation axis (`Y` Yaw → `X` Pitch → `Z` Roll).\n" +
      "• `ScaleHandles3D` (`mode: 'scale'`, hotkey `4`/`S`): Draws a bounding-box cage with gold uniform corner handles and R/G/B axial stretch handles. With `keepGrounded: true` / `groundY`, resizing automatically re-seats `Box3.min.y` onto the desk or floor so objects grow upward rather than sinking through surfaces.\n" +
      "• `TwoBoneIKSolver3D`: Analytical two-bone IK solver (`solve` + `solveHumanLimb`) shared by Human arms/legs and robotic articulated props."
    ];
  }

  static p_manip_apps_1() {
    return [
      "This unified manipulator layer is now spreading across our 3D ecosystem:\n" +
      "• **Human**: Uses `RelativeFrame3D`, `PlaneFlipper3D`, `AxisGesture3D`, `Dial3D`, and `TwoBoneIKSolver3D` for direct limb/joint manipulation and wrist/ankle IK dragging.\n" +
      "• **Pleasure & Pain**: Uses `AccuDrawManipulator` to stage and orient 3D machine assemblies cleanly inside the workspace.\n" +
      "• **Workshop (`Workshop/CyberpunkWorkshop.js`)**: Attaches `AccuDrawManipulator` with a compact floating HUD onto the **Red Luxo Lamp** and a new **Desk Calibration Block** (`[0.22, 0.895, -1.80]`)."
    ];
  }

  static sidebar_manip_workshop_smart() {
    return [
      "Smart Workshop Props Powered by `AccuDrawManipulator`:\n" +
      "• **Desk Calibration Block (`DeskCalibrationBlock`)**: A multi-part machined test object seated flush on the main workbench (`y = 0.895`, `defaultPlane: 'top'`). Supports Move (`planeFlip`), Axis (`axisGesture`), Rotate (`dial`), and Base-Grounded Resize (`scale`—uniform or X/Y/Z stretch), plus `⬇ Drop` and `↺ Reset`.\n" +
      "• **Red Luxo Lamp (`WorkshopLuxoRedLamp`)**: Supports two smart control modes:\n" +
      "  1. **IK Aim Mode**: Dragging the 3D handle at the shade drives `solveLuxoIK(worldPos)` so the swivel base, parallel-bar lower arm, upper arm, and head reach smoothly in 3D, while Dial mode pitches/swivels the shade.\n" +
      "  2. **Base & Size Mode**: Moves and resizes the entire lamp while keeping its weighted base flush on the workbench (`y = 0.895`, `defaultPlane: 'top'`).\n" +
      "  3. **🎯 Track Desk Block**: Toggling tracking makes the Luxo Lamp continuously pivot and aim its spotlight toward the Calibration Block as you move or resize it!"
    ];
  }

  static p_manip_attach_recipe() {
    return [
      "Adding full 3D Move (defaulting to the desk/floor plane), Rotate, and Grounded Resize to any Three.js object requires a single declarative call:\n" +
      "`await CadModules.mountManipulator(threeApp, { targetObject, mode: 'planeFlip', defaultPlane: 'top', keepGrounded: true, groundY: 0.895, showHud: true });`"
    ];
  }
}

globalThis.CadAccuDrawManipulatorContent = CadAccuDrawManipulatorContent;
if (typeof module !== 'undefined' && module.exports) module.exports = CadAccuDrawManipulatorContent;