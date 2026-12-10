# Habitlings

A pocket habit tracker where every habit is a little pixel creature living in your home.

Hatch a habitling for each habit, set how often it needs feeding (per day, week or month), and feed it each time you do the habit. Keep up and it grows from Kid to Teen to Adult; fall behind and it can shrink back. It stays content while there's still time and only turns sad when the goal is at risk: when skipping today would leave no spare day to reach it (for a daily goal, no spare hour before midnight). For example, 3 times a week with nothing done turns sad on Thursday. Weeks run Monday to Sunday.

## Play

Open `index.html` in any modern browser. It's a single page with no build step; progress is saved in the browser. The 3D house loads three.js from a CDN.

### Offline and on your phone

When the game is served over https (for example GitHub Pages), a service worker (`sw.js`) keeps a copy of the page, its icons and three.js after the first visit, so it then opens with no connection. Online, the page is always fetched fresh, so updates arrive by themselves.

On a phone, use the browser's Add to Home Screen to install it as an app (`manifest.webmanifest` and the `icon-*.png` files). Offline support doesn't work when `index.html` is opened as a local file.

## Features

- Hatch wizard: name, habit, hunger and look
- 3D house with high ceilings that you can turn and zoom. Edit house has two views:
  - Furniture: drag pieces around the floor or along the walls, turn them, add them by room (Bedroom, Living room, Bathroom, Kitchen, and Decoration for plants, pictures, rugs, lamps and mats)
  - Building: floors, walls, windows, doors, stairs and floor blocks, with the furniture faded to 20%. Wall objects hang on room walls, on the sides of blocks and partition walls, and on the sides of stairs, and move with what they hang on. Doors cut a real opening in room walls and partition walls that habitlings walk through. Windows cut an opening too and sit centred in the wall; leave a window's panes unpainted so you can see through it. Floor blocks, walls and half walls are pattern blocks added from + like any piece; tap one to set its width, depth, height and pattern. Floor blocks (from 1 voxel up to the whole floor) stack on each other, join side by side at any height, or attach to a wall at height as a mezzanine, and furniture can stand on them. Stairs can hang on a wall at any height to reach a mezzanine. The house is 24×24 voxels and 28 tall (two 14-voxel storeys). Tap the floor or a room wall to pick its pattern; drag any piece or block onto the bar at the bottom to remove it. Leaving Decorate asks whether to save your changes or put the house back the way it was
- The house floor is a slab one voxel thick, so rugs sunk into it stay hidden. Walls and half walls one voxel thick are drawn half a voxel thick, and doors sit centred in their wall, so a 1-voxel door frame shows on both sides
- Light and shadow: every surface is shaded by the way it faces, and darkens where it meets the floor, a wall or a piece beside it. Each window lets in soft sky light, so the room is brighter near its windows, and sunlit patches bounce their own warm colour onto what faces them. Shadows and the edges of light patches soften the further the light travels from the window. The house is drawn in high range: bright light glows (bloom) and highlights roll off softly, while ordinary colours stay as painted. From 7:00 to 21:00 the sun crosses the sky, coming from the left in the morning, from behind at noon and from the right in the evening; at night the moon follows the same path with a dim cool light. The room behaves as if it had a roof, so this light comes in only through the open panes of windows in the room walls: warm patches on any surface it reaches, and soft shafts of light in the air from windows that face it, with dust drifting in them. The window's frame and bars, furniture, partitions and walking habitlings cast shadows in it. After dusk, lamps (pieces named lamp, light, candle or lantern) light the room around them, with their own shadows. By day the rest of the room is slightly darker
- Sky: the house floats in a pixel sky that turns with the room and follows the time of day: dawn pink, day blue, dusk orange and night blue, with the sun where the window light comes from, a crescent moon and stars at night, and a darker band below the horizon. The same sky shows through the windows
- Habitlings find their way around the room, climbing stairs onto blocks and mezzanines, and swimming in bathtubs and ofuros (furniture with the Bath role), kept inside the tub so they never poke through its sides, half their body under the water. If the surface under one is moved or removed, it lands on the nearest free spot on the floor or on something no taller than 4 voxels
- Voxel furniture: build pieces from voxels in 3D, then paint each side's 4×4-pixel voxel faces; only the painted pixels show in the house. Drag the pencil or eraser to add or remove many voxels (a tap with the eraser removes just one, and a drag clears the surface it passes over without digging deeper; erase again to go further in); the brush size (¼, ½ or 1 voxel) draws or erases cubes that small, snapped to a grid of their size, for thin panels and fine steps (erasing forgets the colour, so anything drawn again in that spot starts unpainted; undo still brings it back); two fingers turn and zoom. The Selection tool drags a box to select voxels to move, copy and paste. When painting a side, the Depth slider looks further into the piece to reach hidden faces, such as the inside of a bathtub
- Saving over a model asks first; Replace updates it in the collection and every copy placed in your houses
- Starter pieces for every room, including a shower, towel rail, bath mat, laundry basket, bathroom cabinet and ofuro, a dining table, kitchen chair, upper cabinet, microwave, trash bin and plant pot, and a fence
- Warm palette: every starter piece is painted by material in warm pixel-art colours (walnut wood, cream fabric, teal upholstery, olive plants, terracotta pots, porcelain, grey appliances) with dark brown outlines; the room has orange walls, a cream partition and light wood plank floors. Pieces, walls and floors you hadn't repainted yourself take the new paint when the game updates
- The starting house and collection are stored in the page (`#defHome`): a decorated two-storey house with a mezzanine and 48 pieces. When this default was set it replaced every player's house and collection once (habitlings were kept); older copies in the cloud are removed on the next sync
- Collection of habitling looks, furniture, building pieces and textures, with edit, duplicate and delete; the editor's category picker groups Furniture and Building categories
- Pixel sprite editor with layers, animation preview, flood fill, colour picking, a colour wheel and swatches of the colours you use
- Selection tool: drag a box or draw a freehand area; drawing and filling stay inside it, and Move carries just the selected pixels. Copy takes the selection; Paste lands on top of the current layer, so you can copy between layers. Tap Move or Selection again to turn it off
- Pencil mode (palm rejection): turns on by itself the first time a stylus touches the editor; then only the stylus draws, fingers pan and zoom, and a resting palm is ignored. It can be turned off in the editor's Actions
- QuickShape: hold at the end of a stroke to snap it to a line, arc, ellipse, rectangle, triangle or polygon; a second finger makes it perfect
- JSON sharing: copy or download any object or your whole collection as JSON, and import by pasting or choosing a file. Imports only add; a name already in use gets the next free number (Sofa 2, Sofa 3)
- Save and load your whole game as a JSON file: habits, collection, house and settings
- Settings: sound effects, music and habitling size (1× to 3×)
- Synthesized sound effects and generative ambient music, all made with Web Audio
- Double-tap the floor or any furniture top and everyone comes running
- Habitlings jump on and off furniture (higher as they grow), sit on seats, sleep in beds at night, eat at tables and swim in baths. Each piece's role is guessed from its name (sofa, chair, bed, table, bathtub, ofuro…) and can be changed in the editor
