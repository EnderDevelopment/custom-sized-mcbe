import { world, system, ActionFormData, ModalFormData } from "@minecraft/server";

// Tag format: bps.<part>.<scale in percent>, e.g. bps.head.150 = head at 150%
// The resource pack animation reads these tags with query.has_tag() Molang.
const PARTS = [
  ["head", "Head"],
  ["body", "Torso"],
  ["arms", "Arms"],
  ["legs", "Legs"]
];
const SCALES = [50, 75, 100, 125, 150, 200];

world.afterEvents.chatSend.subscribe((event) => {
  if (event.message.trim().toLowerCase() !== "!bodysize") return;
  const player = event.sender;
  system.run(() => showPartForm(player));
});

function clearPartTags(player, part) {
  for (const tag of player.getTags()) {
    if (tag.startsWith("bps." + part + ".")) {
      player.removeTag(tag);
    }
  }
}

function setPartScale(player, part, percent) {
  clearPartTags(player, part);
  if (percent !== 100) {
    player.addTag("bps." + part + "." + percent);
  }
  player.sendMessage("§aSet " + part + " size to " + percent + "%.");
}

function showPartForm(player) {
  const form = new ActionFormData()
    .title("Body Size Customizer")
    .body("Which body part do you want to resize?\nRun !bodysize in chat to reopen.");
  PARTS.forEach(([part, label]) => {
    const current = currentScale(player, part);
    form.button(label + " (" + current + "%)");
  });
  form.button("Reset all");
  form.show(player).then((response) => {
    if (response.canceled) return;
    if (response.selection < PARTS.length) {
      showScaleForm(player, PARTS[response.selection][0]);
    } else {
      PARTS.forEach(([part]) => clearPartTags(player, part));
      player.sendMessage("§aAll body part sizes reset to 100%.");
    }
  });
}

function showScaleForm(player, part) {
  const form = new ModalFormData()
    .title(part[0].toUpperCase() + part.slice(1) + " Size")
    .slider("Scale (percent)", 50, 200, { valueStep: 25, defaultValue: currentScale(player, part) });
  form.show(player).then((response) => {
    if (response.canceled || response.formValues[0] === undefined) return;
    const percent = Math.round(response.formValues[0]);
    setPartScale(player, part, percent);
  });
}

function currentScale(player, part) {
  const prefix = "bps." + part + ".";
  for (const tag of player.getTags()) {
    if (tag.startsWith(prefix)) {
      const value = parseInt(tag.slice(prefix.length), 10);
      if (!isNaN(value)) return value;
    }
  }
  return 100;
}
