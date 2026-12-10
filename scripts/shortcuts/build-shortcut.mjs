import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUTPUT_DIR = "src/assets/shortcuts";
const OUTPUT_FILE = "wallpaper-garden.shortcut";
const LINK_FILE = "wallpaper-garden-link.txt";
const ATTACHMENT_CHAR = "￼";
const MIN_IMAGE_KB = "1";

const id = () => randomUUID().toUpperCase();

const shortcutInput = { Value: { Type: "ExtensionInput" }, WFSerializationType: "WFTextTokenAttachment" };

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
  inputGroup: id(),
  inputText: id(),
  ifResult: id(),
  linkText: id(),
  image: id(),
  poster: id(),
  sizeGroup: id(),
  png: id(),
};

const actions = [
  action("is.workflow.actions.conditional", {
    GroupingIdentifier: ids.inputGroup,
    WFControlFlowMode: 0,
    WFCondition: 100,
    WFInput: { Type: "Variable", Variable: shortcutInput },
  }),
  action("is.workflow.actions.detect.text", { WFInput: shortcutInput, CustomOutputName: "Link", UUID: ids.inputText }),
  action("is.workflow.actions.documentpicker.save", {
    WFInput: output(ids.inputText, "Link"),
    WFAskWhereToSave: false,
    WFSaveFileOverwrite: true,
    WFFileDestinationPath: LINK_FILE,
  }),
  action("is.workflow.actions.conditional", { GroupingIdentifier: ids.inputGroup, WFControlFlowMode: 1 }),
  action("is.workflow.actions.documentpicker.open", {
    WFGetFilePath: LINK_FILE,
    WFShowFilePicker: false,
    WFFileErrorIfNotFound: true,
  }),
  action("is.workflow.actions.conditional", {
    GroupingIdentifier: ids.inputGroup,
    WFControlFlowMode: 2,
    UUID: ids.ifResult,
  }),
  action("is.workflow.actions.detect.text", { WFInput: output(ids.ifResult, "If Result"), UUID: ids.linkText }),
  action("is.workflow.actions.downloadurl", {
    WFURL: textWithOutput(ids.linkText, "Text"),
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
  WFWorkflowImportQuestions: [],
  WFWorkflowTypes: [],
  WFQuickActionSurfaces: [],
  WFWorkflowHasShortcutInputVariables: true,
  WFWorkflowHasOutputFallback: false,
  WFWorkflowInputContentItemClasses: ["WFStringContentItem", "WFURLContentItem"],
  WFWorkflowOutputContentItemClasses: [],
  WFWorkflowActions: actions,
};

const workDir = mkdtempSync(join(tmpdir(), "wallpaper-garden-shortcut-"));
const unsigned = join(workDir, "unsigned.shortcut");
writeFileSync(unsigned, JSON.stringify(workflow));
execFileSync("plutil", ["-convert", "binary1", unsigned]);

mkdirSync(OUTPUT_DIR, { recursive: true });
execFileSync("shortcuts", ["sign", "--mode", "anyone", "--input", unsigned, "--output", join(OUTPUT_DIR, OUTPUT_FILE)], {
  stdio: "inherit",
});
console.log(`Signed shortcut written to ${join(OUTPUT_DIR, OUTPUT_FILE)}`);
