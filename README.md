# CustomSizedMCBE – Player Body Size Customizer Add-On

CustomSizedMCBE is a Minecraft Bedrock Edition add-on that lets each player individually resize their own body parts — head, torso, arms and legs — from 50% up to 200% of normal size. It is a complete Behavior Pack plus Resource Pack solution built on the Minecraft Script API (`@minecraft/server`): an in-game menu stores every player's chosen sizes as player tags, and looping Molang animations in the resource pack scale the corresponding player bones (`head`, `body`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg`) live in real time, similar in spirit to More Player Models body customization.

## Install

1. Copy or import the two pack folders (`BodySizeCustomizer_BP` and `BodySizeCustomizer_RP`) into your `development_behavior_packs` and `development_resource_packs` folders, or use the combined `.mcaddon` file to install both at once.
2. Open your world settings and activate the **Behavior Pack** under "Behavior Packs".
3. Activate the **Resource Pack** under "Resource Packs".
4. Enable **Cheats** on the world so the chat command and UI forms work.
5. Make sure **Beta APIs / Script API experiments** are enabled if your version requires it (the behavior pack uses the `@minecraft/server` script module).

## Use

1. Join the world with both packs active.
2. Type `!bodysize` in chat to open the Body Size Customizer menu.
3. The menu shows buttons for **Head**, **Torso**, **Arms**, **Legs** with your current scale in percent, plus a **Reset all** button.
4. Choose a body part. A slider appears, ranging from 50 to 200 percent in steps of 25.
5. Pick a value and confirm. The behavior pack stores it as a player tag (for example `bps.head.150`), removes any conflicting tag for that part, and the resource pack immediately scales that bone.
6. Run `!bodysize` again any time to change sizes, or choose "Reset all" to return every part to 100%.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/b41fd5d9-556f-4bed-8933-1eeb1fca0ab3?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=b41fd5d9-556f-4bed-8933-1eeb1fca0ab3
