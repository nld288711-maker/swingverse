// Colliders the streets bring (the parked cars), by tile: each tile takes
// its own as it comes and lets them go with it. None is kept for a tile
// that is not here: whoever lends them makes a tile's again when asked.
//
// tiles: the tiles here, by key. admit(tile, collider): a collider joins
// the grid as the tile's, and leaves with it.
export function kerb(tiles,admit) {
  const lent = []
  return {
    // A tile that has come takes what was lent, in the order it was lent,
    // and from then on takes at once what is lent later (curbed).
    curb(tile) {
      for (const at of lent) for (const c of at(tile.key)) admit(tile,c)
      tile.curbed = true
    },
    // Lend colliders ([x,y,z,w,h,d,yaw] with a tag and grip) that come and
    // go with the tile under each: at(key) makes a tile's, the same every
    // time, and keys are the tiles that have any. A tile already here takes
    // its own now, in the order of keys.
    lend(keys,at) {
      lent.push(at)
      for (const key of keys) {
        const tile = tiles.get(key)
        if (tile?.curbed) for (const c of at(key)) admit(tile,c)
      }
    },
  }
}
