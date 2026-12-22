import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUTPUT_DIR = "src/assets/shortcuts";
const OUTPUT_FILES = { v1: "daily-wallpaper.shortcut", v2: "Daily Wallpaper (V2).shortcut" };
const VERSION = process.argv[2] ?? "v2";
const OUTPUT_FILE = OUTPUT_FILES[VERSION];
const TRIGGER_TIME = "2026-01-01T06:00:00Z";
const ATTACHMENT_CHAR = "￼";
const MIN_IMAGE_KB = "1";
const LINK_QUESTION = "Paste your Daily Wallpaper link";

if (!OUTPUT_FILE) {
  throw new Error(`Unknown shortcut version "${VERSION}". Use ${Object.keys(OUTPUT_FILES).join(" or ")}.`);
}

const id = () => randomUUID().toUpperCase();

function output(uuid, name, aggrandizements) {
  const value = { Type: "ActionOutput", OutputUUID: uuid, OutputName: name };
  return {
    Value: aggrandizements ? { ...value, Aggrandizements: aggrandizements } : value,
    WFSerializationType: "WFTextTokenAttachment",
  };
}

function textWithOutput(uuid, name) {
  return {
    Value: {
      string: ATTACHMENT_CHAR,
      attachmentsByRange: { "{0, 1}": { Type: "ActionOutput", OutputUUID: uuid, OutputName: name } },
    },
    WFSerializationType: "WFTextTokenString",
  };
}

function action(identifier, parameters) {
  return { WFWorkflowActionIdentifier: identifier, WFWorkflowActionParameters: parameters };
}

const ids = {
  link: id(),
  image: id(),
  poster: id(),
  sizeGroup: id(),
  png: id(),
};

const actions = [
  action("is.workflow.actions.gettext", { WFTextActionText: "", CustomOutputName: "Link", UUID: ids.link }),
  action("is.workflow.actions.downloadurl", {
    WFURL: textWithOutput(ids.link, "Link"),
    WFHTTPMethod: "GET",
    CustomOutputName: "Wallpaper",
    UUID: ids.image,
  }),
  action("is.workflow.actions.posters.get", {
    WFPosterType: "Current",
    CustomOutputName: "Current wallpaper",
    UUID: ids.poster,
  }),
  action("is.workflow.actions.conditional", {
    GroupingIdentifier: ids.sizeGroup,
    WFControlFlowMode: 0,
    WFCondition: 2,
    WFInput: {
      Type: "Variable",
      Variable: output(ids.image, "Wallpaper", [{ Type: "WFPropertyVariableAggrandizement", PropertyName: "File Size" }]),
    },
    WFMeasurement: { Value: { Unit: "kB", Magnitude: MIN_IMAGE_KB }, WFSerializationType: "WFQuantityFieldValue" },
  }),
  action("is.workflow.actions.image.convert", {
    WFInput: output(ids.image, "Wallpaper"),
    WFImageFormat: "PNG",
    CustomOutputName: "Lock screen",
    UUID: ids.png,
  }),
  action("is.workflow.actions.wallpaper.set", {
    WFInput: output(ids.png, "Lock screen"),
    WFWallpaperLocation: "Lock Screen",
    WFWallpaperShowPreview: false,
    WFWallpaperSmartCrop: false,
    WFSelectedPoster: output(ids.poster, "Current wallpaper"),
  }),
  action("is.workflow.actions.conditional", { GroupingIdentifier: ids.sizeGroup, WFControlFlowMode: 2 }),
];

const workflow = {
  WFWorkflowClientVersion: "4046.0.2.1.102",
  WFWorkflowMinimumClientVersion: 1106,
  WFWorkflowMinimumClientVersionString: "1106",
  WFWorkflowIcon: { WFWorkflowIconStartColor: 4282601983, WFWorkflowIconGlyphNumber: 59511 },
  WFWorkflowImportQuestions: [
    {
      ActionIndex: 0,
      Category: "Parameter",
      ParameterKey: "WFTextActionText",
      Text: LINK_QUESTION,
      DefaultValue: "",
    },
  ],
  WFWorkflowTypes: [],
  WFQuickActionSurfaces: [],
  WFWorkflowHasShortcutInputVariables: false,
  WFWorkflowHasOutputFallback: false,
  WFWorkflowInputContentItemClasses: [],
  WFWorkflowOutputContentItemClasses: [],
  WFWorkflowActions: actions,
};

const workDir = mkdtempSync(join(tmpdir(), "daily-wallpaper-shortcut-"));
const unsigned = join(workDir, "unsigned.shortcut");
writeFileSync(unsigned, JSON.stringify(workflow));
execFileSync("plutil", ["-convert", "binary1", unsigned]);

if (VERSION === "v2") {
  const trigger = { WFTriggerIdentifier: "WFTimeOfDayTrigger", WFTriggerUUID: id(), WFTriggerSerializedParameters: {} };
  execFileSync("plutil", ["-insert", "WFWorkflowTriggers", "-json", JSON.stringify([trigger]), unsigned]);
  execFileSync("plutil", ["-insert", "WFWorkflowTriggers.0.WFTriggerSerializedParameters.WFTime", "-date", TRIGGER_TIME, unsigned]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
execFileSync("shortcuts", ["sign", "--mode", "anyone", "--input", unsigned, "--output", join(OUTPUT_DIR, OUTPUT_FILE)], {
  stdio: "inherit",
});
console.log(`Signed shortcut written to ${join(OUTPUT_DIR, OUTPUT_FILE)}`);
