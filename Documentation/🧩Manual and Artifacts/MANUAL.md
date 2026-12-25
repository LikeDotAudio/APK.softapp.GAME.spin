# Spin — player manual

← [Repo README](../../README.md)

## Purpose

Spin is a prize drum or wheel. It picks one line from your list.

## Before you start

- Open the game from the OS **Games** menu, or open `index.html` in a browser.

## The screen

![The prize drum with a random list of 1 to 48 and the configuration panel](../%F0%9F%93%B8Shots/prize-drum.png)

The left panel has the list and the buttons. The drum is on the right. The box above the drum shows the line under the pointer. The picture shows the page after **Random 1-48**.

## Spin

1. Type one entry on each line, or press a built-in list button.
2. Press **Update Wheel**.
3. Drag up or down on the drum, then let go.
4. As an alternative, press **Auto Spin**.
5. Read the winner above the drum.

## Change the view

- Press **SWITCH TO FLAT MODE** for a flat wheel.
- Press **Game Mode** for chase lights.
- Press **Unmute Sound** to hear the tick.
- Press **Hide Config** to hide the panel.

## Troubleshooting

| Problem | Cause | Action |
|---|---|---|
| No tick | Sound is muted at the start | Press **Unmute Sound**. |
| `unsupported_browser` | No Web Audio | Use a current browser. |
| `out_of_range` | The list has more than 100 lines | Make the list shorter. |
| A name shows two or more times | The list has fewer than 48 lines | This is normal. The list repeats. |
| The wheel does not change | You did not press **Update Wheel** | Press it. |

## Limits

- The wheel has 48 to 100 slices.
- The game saves nothing.
- The page does not record results.
