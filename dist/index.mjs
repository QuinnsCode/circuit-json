// src/units/index.ts
import { parseAndConvertSiUnit } from "format-si-unit";
import { z } from "zod";
import {
  parseAndConvertSiUnit as parseAndConvertSiUnit2
} from "format-si-unit";
var MM_PER_SCHEMATIC_UNIT = 10.16 / 1.1;
var LEGACY_SCHEMATIC_LENGTH_UNIT = "9.236363636363636mm";
var schematic_length_unit = z.enum([
  "mm",
  "in",
  LEGACY_SCHEMATIC_LENGTH_UNIT
]);
var DEFAULT_SCHEMATIC_LENGTH_UNIT = LEGACY_SCHEMATIC_LENGTH_UNIT;
var resistance = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v, "\u03A9").value);
var capacitance = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v, "F").value).transform((value) => {
  return Number.parseFloat(value.toPrecision(12));
});
var inductance = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v, "H").value);
var voltage = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v, "V").value);
var length = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v).value);
var frequency = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v, "Hz").value);
var distance = length;
var current = z.string().or(z.number()).transform((v) => parseAndConvertSiUnit(v, "A").value);
var duration_ms = z.string().or(z.number()).transform((v, context) => {
  try {
    const { value, unitOfValue } = parseAndConvertSiUnit(v);
    if ((unitOfValue === null || unitOfValue === "ms") && Number.isFinite(value)) {
      return value;
    }
  } catch {
  }
  context.addIssue({
    code: z.ZodIssueCode.custom,
    message: "Expected a finite number of milliseconds or a time unit"
  });
  return z.NEVER;
});
var time = duration_ms;
var ms = duration_ms;
var timestamp = z.string().datetime();
var rotation = z.string().or(z.number()).transform((arg) => {
  if (typeof arg === "number") return arg;
  if (arg.endsWith("deg")) {
    return Number.parseFloat(arg.split("deg")[0]);
  }
  if (arg.endsWith("rad")) {
    return Number.parseFloat(arg.split("rad")[0]) * 180 / Math.PI;
  }
  return Number.parseFloat(arg);
});
var battery_capacity = z.number().or(z.string().endsWith("mAh")).transform((v) => {
  if (typeof v === "string") {
    const valString = v.replace("mAh", "");
    const num = Number.parseFloat(valString);
    if (Number.isNaN(num)) {
      throw new Error("Invalid capacity");
    }
    return num;
  }
  return v;
}).describe("Battery capacity in mAh");

// src/common/point.ts
import { z as z2 } from "zod";

// src/utils/expect-types-match.ts
var expectTypesMatch = (shouldBe) => {
};
expectTypesMatch("extra props b");
expectTypesMatch("missing props b");
expectTypesMatch(true);
expectTypesMatch("mismatched prop types: a");
var expectStringUnionsMatch = (shouldBe) => {
};
expectStringUnionsMatch(true);
expectStringUnionsMatch(
  'T1 has extra: "c", T2 has extra: "d"'
);
expectStringUnionsMatch('T1 has extra: "c"');
expectStringUnionsMatch('T2 has extra: "c"');
expectStringUnionsMatch(
  'T1 has extra: "d", T2 has extra: "c"'
);
expectStringUnionsMatch(true);

// src/common/point.ts
var point = z2.object({
  x: distance,
  y: distance
});
var position = point;
expectTypesMatch(true);
expectTypesMatch(true);

// src/common/point3.ts
import { z as z3 } from "zod";
var point3 = z3.object({
  x: distance,
  y: distance,
  z: distance
});
var position3 = point3;
expectTypesMatch(true);

// src/common/size.ts
import { z as z4 } from "zod";
var size = z4.object({
  width: z4.number(),
  height: z4.number()
});
expectTypesMatch(true);

// src/common/shape.ts
import { z as z5 } from "zod";
var finite_distance = distance.pipe(z5.number().finite());
var positive_distance = distance.pipe(z5.number().finite().positive());
var circle_shape = z5.object({
  shape: z5.literal("circle"),
  x: finite_distance,
  y: finite_distance,
  radius: positive_distance
}).strict();
var rect_shape = z5.object({
  shape: z5.literal("rect"),
  x: finite_distance,
  y: finite_distance,
  width: positive_distance,
  height: positive_distance
}).strict();
var rotated_rect_shape = rect_shape.extend({
  shape: z5.literal("rotated_rect"),
  ccw_rotation: rotation.pipe(z5.number().finite())
});
var polygon_shape = z5.object({
  shape: z5.literal("polygon"),
  points: z5.array(point.extend({ x: finite_distance, y: finite_distance })).min(3).refine((points) => {
    const twice_area = points.reduce((sum, point2, index) => {
      const next = points[(index + 1) % points.length];
      return sum + point2.x * next.y - next.x * point2.y;
    }, 0);
    return Number.isFinite(twice_area) && twice_area !== 0;
  }, "Polygon boundary must enclose a nonzero area")
}).strict();
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
var standard_shape = z5.discriminatedUnion("shape", [
  circle_shape,
  rect_shape,
  rotated_rect_shape,
  polygon_shape
]);
expectTypesMatch(true);

// src/common/getZodPrefixedIdWithDefault.ts
import { z as z6 } from "zod";
var randomId = (length4) => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from(
    { length: length4 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
};
var getZodPrefixedIdWithDefault = (prefix) => {
  return z6.string().optional().default(() => `${prefix}_${randomId(10)}`);
};

// src/common/NinePointAnchor.ts
import { z as z7 } from "zod";
var ninePointAnchor = z7.enum([
  "top_left",
  "top_center",
  "top_right",
  "center_left",
  "center",
  "center_right",
  "bottom_left",
  "bottom_center",
  "bottom_right"
]);
expectTypesMatch(true);

// src/common/PcbRenderLayer.ts
import { z as z8 } from "zod";
var pcbRenderLayer = z8.enum([
  "top_silkscreen",
  "bottom_silkscreen",
  "top_copper",
  "bottom_copper",
  "top_soldermask",
  "bottom_soldermask",
  "top_fabrication_note",
  "bottom_fabrication_note",
  "top_user_note",
  "bottom_user_note",
  "top_courtyard",
  "bottom_courtyard",
  "inner1_copper",
  "inner2_copper",
  "inner3_copper",
  "inner4_copper",
  "inner5_copper",
  "inner6_copper",
  "inner7_copper",
  "inner8_copper",
  "edge_cuts",
  "drill"
]);
expectTypesMatch(true);

// src/common/asset.ts
import { z as z9 } from "zod";
var asset = z9.object({
  project_relative_path: z9.string(),
  url: z9.string(),
  mimetype: z9.string()
});
expectTypesMatch(true);

// src/common/kicadFootprintMetadata.ts
import { z as z10 } from "zod";
var kicadAt = point.extend({
  rotation: rotation.optional()
});
expectTypesMatch(true);
var kicadFont = z10.object({
  size: point.optional(),
  thickness: distance.optional()
});
expectTypesMatch(true);
var kicadEffects = z10.object({
  font: kicadFont.optional()
});
expectTypesMatch(true);
var kicadProperty = z10.object({
  value: z10.string(),
  at: kicadAt.optional(),
  layer: z10.string().optional(),
  uuid: z10.string().optional(),
  hide: z10.boolean().optional(),
  effects: kicadEffects.optional()
});
expectTypesMatch(true);
var kicadFootprintPropertiesSchema = z10.object({
  Reference: kicadProperty.optional(),
  Value: kicadProperty.optional(),
  Datasheet: kicadProperty.optional(),
  Description: kicadProperty.optional()
}).catchall(kicadProperty.optional());
var kicadFootprintProperties = kicadFootprintPropertiesSchema;
expectTypesMatch(
  true
);
var kicadFootprintAttributes = z10.object({
  through_hole: z10.boolean().optional(),
  smd: z10.boolean().optional(),
  exclude_from_pos_files: z10.boolean().optional(),
  exclude_from_bom: z10.boolean().optional()
});
expectTypesMatch(
  true
);
var kicadFootprintPad = z10.object({
  name: z10.string(),
  type: z10.string(),
  shape: z10.string().optional(),
  at: kicadAt.optional(),
  size: point.optional(),
  drill: distance.optional(),
  layers: z10.array(z10.string()).optional(),
  removeUnusedLayers: z10.boolean().optional(),
  uuid: z10.string().optional()
});
expectTypesMatch(true);
var kicadFootprintModel = z10.object({
  path: z10.string(),
  offset: point3.optional(),
  scale: point3.optional(),
  rotate: point3.optional()
});
expectTypesMatch(true);
var kicadFootprintMetadata = z10.object({
  footprintName: z10.string().optional(),
  version: z10.union([z10.number(), z10.string()]).optional(),
  generator: z10.string().optional(),
  generatorVersion: z10.union([z10.number(), z10.string()]).optional(),
  layer: z10.string().optional(),
  properties: kicadFootprintProperties.optional(),
  attributes: kicadFootprintAttributes.optional(),
  pads: z10.array(kicadFootprintPad).optional(),
  embeddedFonts: z10.boolean().optional(),
  model: kicadFootprintModel.optional()
});
expectTypesMatch(true);

// src/common/kicadSymbolMetadata.ts
import { z as z11 } from "zod";
var kicadSymbolPinNumbers = z11.object({
  hide: z11.boolean().optional()
});
expectTypesMatch(true);
var kicadSymbolPinNames = z11.object({
  offset: distance.optional(),
  hide: z11.boolean().optional()
});
expectTypesMatch(true);
var kicadSymbolEffects = z11.object({
  font: kicadFont.optional(),
  justify: z11.union([z11.string(), z11.array(z11.string())]).optional(),
  hide: z11.boolean().optional()
});
expectTypesMatch(true);
var kicadSymbolProperty = z11.object({
  value: z11.string(),
  id: z11.union([z11.number(), z11.string()]).optional(),
  at: kicadAt.optional(),
  effects: kicadSymbolEffects.optional()
});
expectTypesMatch(true);
var kicadSymbolPropertiesSchema = z11.object({
  Reference: kicadSymbolProperty.optional(),
  Value: kicadSymbolProperty.optional(),
  Footprint: kicadSymbolProperty.optional(),
  Datasheet: kicadSymbolProperty.optional(),
  Description: kicadSymbolProperty.optional(),
  ki_keywords: kicadSymbolProperty.optional(),
  ki_fp_filters: kicadSymbolProperty.optional()
}).catchall(kicadSymbolProperty.optional());
var kicadSymbolProperties = kicadSymbolPropertiesSchema;
expectTypesMatch(true);
var kicadSymbolMetadata = z11.object({
  symbolName: z11.string().optional(),
  extends: z11.string().optional(),
  pinNumbers: kicadSymbolPinNumbers.optional(),
  pinNames: kicadSymbolPinNames.optional(),
  excludeFromSim: z11.boolean().optional(),
  inBom: z11.boolean().optional(),
  onBoard: z11.boolean().optional(),
  properties: kicadSymbolProperties.optional(),
  embeddedFonts: z11.boolean().optional()
});
expectTypesMatch(true);

// src/base_circuit_json_error.ts
import { z as z12 } from "zod";
var base_circuit_json_error = z12.object({
  error_type: z12.string(),
  message: z12.string(),
  is_fatal: z12.boolean().optional()
});
expectTypesMatch(true);

// src/source/source_simple_capacitor.ts
import { z as z15 } from "zod";

// src/pcb/properties/supplier_name.ts
import { z as z13 } from "zod";
var supplier_name = z13.enum([
  "jlcpcb",
  "macrofab",
  "pcbway",
  "digikey",
  "mouser",
  "lcsc"
]);
expectTypesMatch(true);

// src/source/base/source_component_base.ts
import { z as z14 } from "zod";
var source_component_base = z14.object({
  type: z14.literal("source_component"),
  ftype: z14.string().optional(),
  source_component_id: z14.string(),
  name: z14.string(),
  manufacturer_part_number: z14.string().optional(),
  supplier_part_numbers: z14.partialRecord(supplier_name, z14.array(z14.string())).optional(),
  display_value: z14.string().optional(),
  display_name: z14.string().optional(),
  are_pins_interchangeable: z14.boolean().optional(),
  internally_connected_source_port_ids: z14.array(z14.array(z14.string())).optional(),
  source_group_id: z14.string().optional(),
  subcircuit_id: z14.string().optional()
});
expectTypesMatch(true);

// src/source/source_simple_capacitor.ts
var source_simple_capacitor = source_component_base.extend({
  ftype: z15.literal("simple_capacitor"),
  capacitance,
  max_voltage_rating: voltage.optional(),
  display_capacitance: z15.string().optional(),
  max_decoupling_trace_length: distance.optional()
});
expectTypesMatch(true);

// src/source/source_simple_resistor.ts
import { z as z16 } from "zod";
var source_simple_resistor = source_component_base.extend({
  ftype: z16.literal("simple_resistor"),
  resistance,
  display_resistance: z16.string().optional()
});
expectTypesMatch(true);

// src/source/source_simple_diode.ts
import { z as z17 } from "zod";
var source_simple_diode = source_component_base.extend({
  ftype: z17.literal("simple_diode")
});
expectTypesMatch(true);

// src/source/source_simple_fiducial.ts
import { z as z18 } from "zod";
var source_simple_fiducial = source_component_base.extend({
  ftype: z18.literal("simple_fiducial")
});
expectTypesMatch(true);

// src/source/source_simple_led.ts
import { z as z19 } from "zod";
var source_simple_led = source_simple_diode.extend({
  ftype: z19.literal("simple_led"),
  color: z19.string().optional(),
  wavelength: z19.string().optional()
});
expectTypesMatch(true);

// src/source/source_simple_ground.ts
import { z as z20 } from "zod";
var source_simple_ground = source_component_base.extend({
  ftype: z20.literal("simple_ground")
});
expectTypesMatch(true);

// src/source/source_simple_chip.ts
import { z as z21 } from "zod";
var source_simple_chip = source_component_base.extend({
  ftype: z21.literal("simple_chip")
});
expectTypesMatch(true);

// src/source/source_printed_part.ts
import { z as z22 } from "zod";
var source_printed_part = source_component_base.extend({
  ftype: z22.literal("printedpart"),
  material: z22.enum(["pla", "petg", "nylon"]).optional(),
  color: z22.string().trim().min(1).optional()
});
expectTypesMatch(true);

// src/source/source_sticker.ts
import { z as z23 } from "zod";
var source_sticker = source_component_base.extend({
  ftype: z23.literal("sticker")
});
expectTypesMatch(true);

// src/source/source_subassembly.ts
import { z as z24 } from "zod";
var source_subassembly = source_component_base.extend({
  ftype: z24.literal("subassembly")
});
expectTypesMatch(true);

// src/source/source_motor.ts
import { z as z25 } from "zod";
var source_motor = source_component_base.extend({
  ftype: z25.literal("motor")
});
expectTypesMatch(true);

// src/source/source_simple_power_source.ts
import { z as z26 } from "zod";
var source_simple_power_source = source_component_base.extend({
  ftype: z26.literal("simple_power_source"),
  voltage
});
expectTypesMatch(true);

// src/source/source_simple_current_source.ts
import { z as z27 } from "zod";
var source_simple_current_source = source_component_base.extend({
  ftype: z27.literal("simple_current_source"),
  current,
  frequency: frequency.optional(),
  peak_to_peak_current: current.optional(),
  wave_shape: z27.enum(["sine", "square", "triangle", "sawtooth", "dc"]).optional().default("dc"),
  phase: z27.number().optional(),
  duty_cycle: z27.number().min(0).max(1).optional()
});
expectTypesMatch(
  true
);

// src/source/source_simple_fuse.ts
import { z as z28 } from "zod";
var source_simple_fuse = source_component_base.extend({
  ftype: z28.literal("simple_fuse"),
  current_rating_amps: z28.number().describe("Nominal current in amps the fuse is rated for"),
  voltage_rating_volts: z28.number().describe("Voltage rating in volts, e.g. \xB15V would be 5")
});
expectTypesMatch(true);

// src/source/source_simple_ammeter.ts
import { z as z29 } from "zod";
var source_simple_ammeter = source_component_base.extend({
  ftype: z29.literal("simple_ammeter")
});
expectTypesMatch(true);

// src/source/properties/source_pin_attributes.ts
import { z as z30 } from "zod";
var pin_voltage = z30.union([
  z30.number(),
  z30.string().trim().regex(
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?\s*(?:[fpnumkKMGTµμ]?V?|V)?$/,
    "Expected a scalar voltage, optionally with SI units"
  )
]).pipe(voltage).pipe(z30.number().finite());
var source_pin_attributes = z30.object({
  is_input: z30.boolean().optional(),
  is_output: z30.boolean().optional(),
  is_bidirectional: z30.boolean().optional(),
  is_passive: z30.boolean().optional(),
  can_use_tri_state: z30.boolean().optional(),
  is_using_tri_state: z30.boolean().optional(),
  can_use_open_collector: z30.boolean().optional(),
  is_using_open_collector: z30.boolean().optional(),
  can_use_open_emitter: z30.boolean().optional(),
  is_using_open_emitter: z30.boolean().optional(),
  is_gpio: z30.boolean().optional(),
  highlight_color: z30.string().optional(),
  must_be_connected: z30.boolean().optional(),
  provides_power: z30.boolean().optional(),
  requires_power: z30.boolean().optional(),
  provides_ground: z30.boolean().optional(),
  requires_ground: z30.boolean().optional(),
  provides_voltage: pin_voltage.optional(),
  requires_voltage: pin_voltage.optional(),
  required_voltage_tolerance: z30.number().finite().min(0).max(1).optional(),
  do_not_connect: z30.boolean().optional(),
  include_in_board_pinout: z30.boolean().optional(),
  can_use_internal_pullup: z30.boolean().optional(),
  is_using_internal_pullup: z30.boolean().optional(),
  needs_external_pullup: z30.boolean().optional(),
  can_use_internal_pulldown: z30.boolean().optional(),
  is_using_internal_pulldown: z30.boolean().optional(),
  needs_external_pulldown: z30.boolean().optional(),
  can_use_open_drain: z30.boolean().optional(),
  is_using_open_drain: z30.boolean().optional(),
  can_use_push_pull: z30.boolean().optional(),
  is_using_push_pull: z30.boolean().optional(),
  should_have_decoupling_capacitor: z30.boolean().optional(),
  recommended_decoupling_capacitor_capacitance: z30.union([z30.string(), z30.number()]).optional(),
  is_configured_for_i2c_sda: z30.boolean().optional(),
  is_configured_for_i2c_scl: z30.boolean().optional(),
  is_configured_for_spi_mosi: z30.boolean().optional(),
  is_configured_for_spi_miso: z30.boolean().optional(),
  is_configured_for_spi_sck: z30.boolean().optional(),
  is_configured_for_spi_cs: z30.boolean().optional(),
  is_configured_for_uart_tx: z30.boolean().optional(),
  is_configured_for_uart_rx: z30.boolean().optional(),
  supports_i2c_sda: z30.boolean().optional(),
  supports_i2c_scl: z30.boolean().optional(),
  supports_spi_mosi: z30.boolean().optional(),
  supports_spi_miso: z30.boolean().optional(),
  supports_spi_sck: z30.boolean().optional(),
  supports_spi_cs: z30.boolean().optional(),
  supports_uart_tx: z30.boolean().optional(),
  supports_uart_rx: z30.boolean().optional()
});
expectTypesMatch(true);

// src/source/any_source_component.ts
import { z as z61 } from "zod";

// src/source/source_simple_battery.ts
import { z as z31 } from "zod";
var source_simple_battery = source_component_base.extend({
  ftype: z31.literal("simple_battery"),
  capacity: battery_capacity
});
expectTypesMatch(true);

// src/source/source_simple_inductor.ts
import { z as z32 } from "zod";
var source_simple_inductor = source_component_base.extend({
  ftype: z32.literal("simple_inductor"),
  inductance,
  display_inductance: z32.string().optional(),
  max_current_rating: z32.number().optional()
});
expectTypesMatch(true);

// src/source/source_simple_push_button.ts
import { z as z33 } from "zod";
var source_simple_push_button = source_component_base.extend({
  ftype: z33.literal("simple_push_button")
});
expectTypesMatch(true);

// src/source/source_simple_potentiometer.ts
import { z as z34 } from "zod";
var source_simple_potentiometer = source_component_base.extend({
  ftype: z34.literal("simple_potentiometer"),
  max_resistance: resistance,
  display_max_resistance: z34.string().optional()
});
expectTypesMatch(
  true
);

// src/source/source_simple_crystal.ts
import { z as z35 } from "zod";
var source_simple_crystal = source_component_base.extend({
  ftype: z35.literal("simple_crystal"),
  frequency: frequency.describe("Frequency in Hz"),
  display_frequency: z35.string().optional(),
  load_capacitance: capacitance.optional().describe("Load capacitance in pF"),
  display_load_capacitance: z35.string().optional(),
  pin_variant: z35.enum(["two_pin", "four_pin"]).optional()
});
expectTypesMatch(true);

// src/source/source_simple_pin_header.ts
import { z as z36 } from "zod";
var source_simple_pin_header = source_component_base.extend({
  ftype: z36.literal("simple_pin_header"),
  pin_count: z36.number(),
  gender: z36.enum(["male", "female"]).optional().default("male")
});
expectTypesMatch(true);

// src/source/source_simple_connector.ts
import { z as z37 } from "zod";
var source_simple_connector_standards = [
  "usb_c",
  "m2",
  "jst_sh",
  "jst_gh",
  "jst_zh",
  "jst_ph",
  "jst_xh",
  "jst_vh"
];
var source_simple_connector = source_component_base.extend({
  ftype: z37.literal("simple_connector"),
  standard: z37.enum(source_simple_connector_standards).optional(),
  pin_count: z37.number().int().positive().optional()
});
expectTypesMatch(true);

// src/source/source_simple_pinout.ts
import { z as z38 } from "zod";
var source_simple_pinout = source_component_base.extend({
  ftype: z38.literal("simple_pinout")
});
expectTypesMatch(true);

// src/source/source_simple_resonator.ts
import { z as z39 } from "zod";
var source_simple_resonator = source_component_base.extend({
  ftype: z39.literal("simple_resonator"),
  load_capacitance: capacitance,
  equivalent_series_resistance: resistance.optional(),
  frequency
});
expectTypesMatch(true);

// src/source/source_simple_transistor.ts
import { z as z40 } from "zod";
var source_simple_transistor = source_component_base.extend({
  ftype: z40.literal("simple_transistor"),
  transistor_type: z40.enum(["npn", "pnp"])
});
expectTypesMatch(true);

// src/source/source_simple_test_point.ts
import { z as z41 } from "zod";
var source_simple_test_point = source_component_base.extend({
  ftype: z41.literal("simple_test_point"),
  footprint_variant: z41.enum(["pad", "through_hole"]).optional(),
  pad_shape: z41.enum(["rect", "circle"]).optional(),
  pad_diameter: z41.union([z41.number(), z41.string()]).optional(),
  hole_diameter: z41.union([z41.number(), z41.string()]).optional(),
  width: z41.union([z41.number(), z41.string()]).optional(),
  height: z41.union([z41.number(), z41.string()]).optional()
});
expectTypesMatch(true);

// src/source/source_simple_mosfet.ts
import { z as z42 } from "zod";
var source_simple_mosfet = source_component_base.extend({
  ftype: z42.literal("simple_mosfet"),
  channel_type: z42.enum(["n", "p"]),
  mosfet_mode: z42.enum(["enhancement", "depletion"])
});
expectTypesMatch(true);

// src/source/source_simple_op_amp.ts
import { z as z43 } from "zod";
var source_simple_op_amp = source_component_base.extend({
  ftype: z43.literal("simple_op_amp")
});
expectTypesMatch(true);

// src/source/source_simple_switch.ts
import { z as z44 } from "zod";
var source_simple_switch = source_component_base.extend({
  ftype: z44.literal("simple_switch")
});
expectTypesMatch(true);

// src/source/source_project_metadata.ts
import { z as z45 } from "zod";
var source_project_metadata = z45.object({
  type: z45.literal("source_project_metadata"),
  name: z45.string().optional(),
  software_used_string: z45.string().optional(),
  project_url: z45.string().optional(),
  source_filesystem_md5_hash: z45.string().optional(),
  created_at: timestamp.optional()
});
expectTypesMatch(true);

// src/source/source_missing_property_error.ts
import { z as z46 } from "zod";
var source_missing_property_error = base_circuit_json_error.extend({
  type: z46.literal("source_missing_property_error"),
  source_missing_property_error_id: getZodPrefixedIdWithDefault(
    "source_missing_property_error"
  ),
  source_component_id: z46.string(),
  property_name: z46.string(),
  subcircuit_id: z46.string().optional(),
  error_type: z46.literal("source_missing_property_error").default("source_missing_property_error")
}).describe("The source code is missing a property");
expectTypesMatch(true);

// src/source/source_failed_to_create_component_error.ts
import { z as z47 } from "zod";
var source_failed_to_create_component_error = base_circuit_json_error.extend({
  type: z47.literal("source_failed_to_create_component_error"),
  schematic_length_unit: schematic_length_unit.optional(),
  source_failed_to_create_component_error_id: getZodPrefixedIdWithDefault(
    "source_failed_to_create_component_error"
  ),
  error_type: z47.literal("source_failed_to_create_component_error").default("source_failed_to_create_component_error"),
  component_name: z47.string().optional(),
  subcircuit_id: z47.string().optional(),
  parent_source_component_id: z47.string().optional(),
  pcb_center: z47.object({
    x: z47.number().optional(),
    y: z47.number().optional()
  }).optional(),
  schematic_center: z47.object({
    x: z47.number().optional(),
    y: z47.number().optional()
  }).optional()
}).describe("Error emitted when a component fails to be constructed");
expectTypesMatch(true);

// src/source/source_invalid_component_property_error.ts
import { z as z48 } from "zod";
var source_invalid_component_property_error = base_circuit_json_error.extend({
  type: z48.literal("source_invalid_component_property_error"),
  source_invalid_component_property_error_id: getZodPrefixedIdWithDefault(
    "source_invalid_component_property_error"
  ),
  source_component_id: z48.string(),
  property_name: z48.string(),
  property_value: z48.unknown().optional(),
  expected_format: z48.string().optional(),
  subcircuit_id: z48.string().optional(),
  error_type: z48.literal("source_invalid_component_property_error").default("source_invalid_component_property_error")
}).describe("The source component property is invalid");
expectTypesMatch(true);

// src/source/source_trace_not_connected_error.ts
import { z as z49 } from "zod";
var source_trace_not_connected_error = base_circuit_json_error.extend({
  type: z49.literal("source_trace_not_connected_error"),
  source_trace_not_connected_error_id: getZodPrefixedIdWithDefault(
    "source_trace_not_connected_error"
  ),
  error_type: z49.literal("source_trace_not_connected_error").default("source_trace_not_connected_error"),
  subcircuit_id: z49.string().optional(),
  source_group_id: z49.string().optional(),
  source_trace_id: z49.string().optional(),
  connected_source_port_ids: z49.array(z49.string()).optional(),
  selectors_not_found: z49.array(z49.string()).optional()
}).describe("Occurs when a source trace selector does not match any ports");
expectTypesMatch(true);

// src/source/source_property_ignored_warning.ts
import { z as z50 } from "zod";
var source_property_ignored_warning = z50.object({
  type: z50.literal("source_property_ignored_warning"),
  source_property_ignored_warning_id: getZodPrefixedIdWithDefault(
    "source_property_ignored_warning"
  ),
  source_component_id: z50.string(),
  property_name: z50.string(),
  subcircuit_id: z50.string().optional(),
  error_type: z50.literal("source_property_ignored_warning").default("source_property_ignored_warning"),
  message: z50.string()
}).describe("The source property was ignored");
expectTypesMatch(true);

// src/source/source_pin_missing_trace_warning.ts
import { z as z51 } from "zod";
var source_pin_missing_trace_warning = z51.object({
  type: z51.literal("source_pin_missing_trace_warning"),
  source_pin_missing_trace_warning_id: getZodPrefixedIdWithDefault(
    "source_pin_missing_trace_warning"
  ),
  warning_type: z51.literal("source_pin_missing_trace_warning").default("source_pin_missing_trace_warning"),
  message: z51.string(),
  source_component_id: z51.string(),
  source_port_id: z51.string(),
  subcircuit_id: z51.string().optional()
}).describe(
  "Warning emitted when a source component pin is missing a trace connection"
);
expectTypesMatch(true);

// src/source/source_missing_manufacturer_part_number_warning.ts
import { z as z52 } from "zod";
var source_missing_manufacturer_part_number_warning = z52.object({
  type: z52.literal("source_missing_manufacturer_part_number_warning"),
  source_missing_manufacturer_part_number_warning_id: getZodPrefixedIdWithDefault(
    "source_missing_manufacturer_part_number_warning"
  ),
  warning_type: z52.literal("source_missing_manufacturer_part_number_warning").default("source_missing_manufacturer_part_number_warning"),
  message: z52.string(),
  source_component_id: z52.string(),
  standard: z52.string().optional(),
  subcircuit_id: z52.string().optional()
}).describe(
  "Warning emitted when a source component is missing its manufacturer part number"
);
expectTypesMatch(true);

// src/source/source_refdes_convention_warning.ts
import { z as z53 } from "zod";
var source_refdes_convention_warning = z53.object({
  type: z53.literal("source_refdes_convention_warning"),
  source_refdes_convention_warning_id: getZodPrefixedIdWithDefault(
    "source_refdes_convention_warning"
  ),
  warning_type: z53.literal("source_refdes_convention_warning").default("source_refdes_convention_warning"),
  message: z53.string(),
  source_component_id: z53.string(),
  refdes: z53.string(),
  source_component_ftype: z53.string(),
  expected_prefixes: z53.array(z53.string()),
  actual_prefix: z53.string().optional(),
  subcircuit_id: z53.string().optional()
}).describe(
  "Warning emitted when a source component reference designator does not match the component type convention"
);
expectTypesMatch(true);

// src/source/source_component_availability_warning.ts
import { z as z54 } from "zod";
var source_component_availability_warning = z54.object({
  type: z54.literal("source_component_availability_warning"),
  source_component_availability_warning_id: getZodPrefixedIdWithDefault(
    "source_component_availability_warning"
  ),
  warning_type: z54.literal("source_component_availability_warning").default("source_component_availability_warning"),
  message: z54.string(),
  source_component_id: z54.string(),
  subcircuit_id: z54.string().optional(),
  supplier_name,
  supplier_part_numbers: z54.tuple([z54.string()], z54.string())
}).describe(
  "Warning emitted when no supplier alternative can be confirmed in stock. Availability may be unknown or change over time."
);
expectTypesMatch(true);

// src/source/source_simple_voltage_probe.ts
import { z as z55 } from "zod";
var source_simple_voltage_probe = source_component_base.extend({
  ftype: z55.literal("simple_voltage_probe")
});
expectTypesMatch(
  true
);

// src/source/source_interconnect.ts
import { z as z56 } from "zod";
var source_interconnect = source_component_base.extend({
  ftype: z56.literal("interconnect")
});
expectTypesMatch(true);

// src/source/source_i2c_misconfigured_error.ts
import { z as z57 } from "zod";
var source_i2c_misconfigured_error = base_circuit_json_error.extend({
  type: z57.literal("source_i2c_misconfigured_error"),
  source_i2c_misconfigured_error_id: getZodPrefixedIdWithDefault(
    "source_i2c_misconfigured_error"
  ),
  error_type: z57.literal("source_i2c_misconfigured_error").default("source_i2c_misconfigured_error"),
  source_port_ids: z57.array(z57.string())
}).describe(
  "Error emitted when incompatible I2C pins (e.g. SDA and SCL) are connected to the same net"
);
expectTypesMatch(true);

// src/source/source_component_misconfigured_error.ts
import { z as z58 } from "zod";
var source_component_misconfigured_error = base_circuit_json_error.extend({
  type: z58.literal("source_component_misconfigured_error"),
  source_component_misconfigured_error_id: getZodPrefixedIdWithDefault(
    "source_component_misconfigured_error"
  ),
  error_type: z58.literal("source_component_misconfigured_error").default("source_component_misconfigured_error"),
  source_component_ids: z58.array(z58.string()),
  source_port_ids: z58.array(z58.string()).optional()
}).describe(
  "Error emitted when one or more source components have an invalid or conflicting configuration"
);
expectTypesMatch(true);

// src/source/source_simple_voltage_source.ts
import { z as z59 } from "zod";
var source_simple_voltage_source = source_component_base.extend({
  ftype: z59.literal("simple_voltage_source"),
  voltage,
  frequency: frequency.optional(),
  peak_to_peak_voltage: voltage.optional(),
  wave_shape: z59.enum(["sinewave", "square", "triangle", "sawtooth"]).optional(),
  phase: rotation.optional(),
  duty_cycle: z59.number().optional().describe("Duty cycle as a fraction (0 to 1)"),
  pulse_delay: ms.optional(),
  rise_time: ms.optional(),
  fall_time: ms.optional(),
  pulse_width: ms.optional(),
  period: ms.optional()
});
expectTypesMatch(
  true
);

// src/source/source_datasheet.ts
import { z as z60 } from "zod";
var source_datasheet = z60.object({
  type: z60.literal("source_datasheet"),
  source_datasheet_id: z60.string(),
  manufacturer_part_number: z60.string(),
  datasheet_pdf_urls: z60.array(z60.string().url()),
  description: z60.string().optional()
});
expectTypesMatch(true);

// src/source/any_source_component.ts
var any_source_component = z61.union([
  source_datasheet,
  source_simple_resistor,
  source_simple_capacitor,
  source_simple_diode,
  source_simple_fiducial,
  source_simple_led,
  source_simple_ground,
  source_simple_chip,
  source_printed_part,
  source_subassembly,
  source_motor,
  source_sticker,
  source_simple_power_source,
  source_simple_current_source,
  source_simple_ammeter,
  source_simple_battery,
  source_simple_inductor,
  source_simple_push_button,
  source_simple_potentiometer,
  source_simple_crystal,
  source_simple_pin_header,
  source_simple_connector,
  source_simple_pinout,
  source_simple_resonator,
  source_simple_switch,
  source_simple_transistor,
  source_simple_test_point,
  source_simple_mosfet,
  source_simple_op_amp,
  source_simple_fuse,
  source_simple_voltage_probe,
  source_interconnect,
  source_simple_voltage_source,
  source_project_metadata,
  source_missing_property_error,
  source_invalid_component_property_error,
  source_failed_to_create_component_error,
  source_trace_not_connected_error,
  source_property_ignored_warning,
  source_pin_missing_trace_warning,
  source_missing_manufacturer_part_number_warning,
  source_refdes_convention_warning,
  source_component_availability_warning,
  source_i2c_misconfigured_error,
  source_component_misconfigured_error
]);
expectTypesMatch(true);

// src/source/source_port.ts
import { z as z62 } from "zod";
var source_port = z62.object({
  type: z62.literal("source_port"),
  pin_number: z62.number().optional(),
  port_hints: z62.array(z62.string()).optional(),
  name: z62.string(),
  source_port_id: z62.string(),
  source_component_id: z62.string().optional(),
  source_group_id: z62.string().optional(),
  most_frequently_referenced_by_name: z62.string().optional(),
  subcircuit_id: z62.string().optional(),
  subcircuit_connectivity_map_key: z62.string().optional()
}).merge(source_pin_attributes);
expectTypesMatch(true);

// src/source/source_component_internal_connection.ts
import { z as z63 } from "zod";
var source_component_internal_connection = z63.object({
  type: z63.literal("source_component_internal_connection"),
  source_component_internal_connection_id: z63.string(),
  source_component_id: z63.string(),
  source_port_ids: z63.array(z63.string()),
  subcircuit_id: z63.string().optional()
});
expectTypesMatch(true);

// src/source/source_trace.ts
import { z as z64 } from "zod";
var source_trace = z64.object({
  type: z64.literal("source_trace"),
  source_trace_id: z64.string(),
  connected_source_port_ids: z64.array(z64.string()),
  connected_source_net_ids: z64.array(z64.string()),
  subcircuit_id: z64.string().optional(),
  subcircuit_connectivity_map_key: z64.string().optional(),
  max_length: z64.number().optional(),
  max_via_count: z64.number().int().nonnegative().optional(),
  name: z64.string().optional(),
  min_trace_thickness: z64.number().optional(),
  display_name: z64.string().optional()
});
expectTypesMatch(true);

// src/source/source_group.ts
import { z as z65 } from "zod";
var source_group = z65.object({
  type: z65.literal("source_group"),
  source_group_id: z65.string(),
  subcircuit_id: z65.string().optional(),
  parent_subcircuit_id: z65.string().optional(),
  parent_source_group_id: z65.string().optional(),
  is_subcircuit: z65.boolean().optional(),
  default_schematic_length_unit: schematic_length_unit.optional(),
  show_as_schematic_box: z65.boolean().optional(),
  name: z65.string().optional(),
  was_automatically_named: z65.boolean().optional()
});
expectTypesMatch(true);

// src/source/source_net.ts
import { z as z66 } from "zod";
var source_net = z66.object({
  type: z66.literal("source_net"),
  source_net_id: z66.string(),
  name: z66.string(),
  member_source_group_ids: z66.array(z66.string()),
  is_power: z66.boolean().optional(),
  is_ground: z66.boolean().optional(),
  is_digital_signal: z66.boolean().optional(),
  is_analog_signal: z66.boolean().optional(),
  is_positive_voltage_source: z66.boolean().optional(),
  trace_width: z66.number().optional(),
  min_trace_clearance: z66.number().finite().nonnegative().optional(),
  subcircuit_id: z66.string().optional(),
  subcircuit_connectivity_map_key: z66.string().optional()
});
expectTypesMatch(true);

// src/source/source_board.ts
import { z as z67 } from "zod";
var source_board = z67.object({
  type: z67.literal("source_board"),
  source_board_id: z67.string(),
  source_group_id: z67.string(),
  title: z67.string().optional()
}).describe("Defines a board in the source domain");
expectTypesMatch(true);

// src/source/source_ambiguous_port_reference.ts
import { z as z68 } from "zod";
var source_ambiguous_port_reference = base_circuit_json_error.extend({
  type: z68.literal("source_ambiguous_port_reference"),
  source_ambiguous_port_reference_id: getZodPrefixedIdWithDefault(
    "source_ambiguous_port_reference"
  ),
  error_type: z68.literal("source_ambiguous_port_reference").default("source_ambiguous_port_reference"),
  source_port_id: z68.string().optional(),
  source_component_id: z68.string().optional()
}).describe(
  "Error emitted when a port hint matches multiple non-overlapping pads, making the port reference ambiguous"
);
expectTypesMatch(true);

// src/source/source_pcb_ground_plane.ts
import { z as z69 } from "zod";
var source_pcb_ground_plane = z69.object({
  type: z69.literal("source_pcb_ground_plane"),
  source_pcb_ground_plane_id: z69.string(),
  source_group_id: z69.string(),
  source_net_id: z69.string(),
  subcircuit_id: z69.string().optional()
}).describe("Defines a ground plane in the source domain");
expectTypesMatch(true);

// src/source/source_manually_placed_via.ts
import { z as z71 } from "zod";

// src/pcb/properties/layer_ref.ts
import { z as z70 } from "zod";
var all_layers = [
  "top",
  "bottom",
  "inner1",
  "inner2",
  "inner3",
  "inner4",
  "inner5",
  "inner6",
  "inner7",
  "inner8"
];
var layer_string = z70.enum(all_layers);
var layer_ref = layer_string.or(
  z70.object({
    name: layer_string
  })
).transform((layer) => {
  if (typeof layer === "string") {
    return layer;
  }
  return layer.name;
});
expectTypesMatch(true);
var visible_layer = z70.enum(["top", "bottom"]);

// src/source/source_manually_placed_via.ts
var source_manually_placed_via = z71.object({
  type: z71.literal("source_manually_placed_via"),
  source_manually_placed_via_id: z71.string(),
  source_group_id: z71.string(),
  source_net_id: z71.string().min(1).optional(),
  subcircuit_id: z71.string().optional(),
  source_trace_id: z71.string().optional()
}).describe("Defines a via that is manually placed in the source domain");
expectTypesMatch(true);

// src/source/source_laser_engraving_text.ts
import { z as z72 } from "zod";
var source_laser_engraving_text = z72.object({
  type: z72.literal("source_laser_engraving_text"),
  source_laser_engraving_text_id: z72.string().min(1),
  source_component_id: z72.string().min(1).describe("Source component ID of the part that is engraved."),
  name: z72.string().trim().min(1).optional().describe("Name of the engraving, unique within the engraved part."),
  text: z72.string().refine((value) => value.trim().length > 0, "Text must not be blank").describe("The text to engrave."),
  engraving_depth: distance.pipe(z72.number().finite().positive()).optional().describe(
    "Depth of material removed, in millimeters. Omission means a surface mark with no specified depth."
  ),
  subcircuit_id: z72.string().optional()
}).describe(
  "A manufacturing step that laser engraves text onto an assembly part. It records what is engraved and how; where the text sits in 3D is in the linked cad_laser_engraving_text."
);
expectTypesMatch(true);

// src/source/source_unnamed_trace_warning.ts
import { z as z73 } from "zod";
var source_unnamed_trace_warning = z73.object({
  type: z73.literal("source_unnamed_trace_warning"),
  source_unnamed_trace_warning_id: getZodPrefixedIdWithDefault(
    "source_unnamed_trace_warning"
  ),
  warning_type: z73.literal("source_unnamed_trace_warning").default("source_unnamed_trace_warning"),
  message: z73.string(),
  source_trace_id: z73.string(),
  subcircuit_id: z73.string().optional()
}).describe("Warning emitted when a source trace is missing a name");
expectTypesMatch(
  true
);

// src/source/source_no_power_pin_defined_warning.ts
import { z as z74 } from "zod";
var source_no_power_pin_defined_warning = z74.object({
  type: z74.literal("source_no_power_pin_defined_warning"),
  source_no_power_pin_defined_warning_id: getZodPrefixedIdWithDefault(
    "source_no_power_pin_defined_warning"
  ),
  warning_type: z74.literal("source_no_power_pin_defined_warning").default("source_no_power_pin_defined_warning"),
  message: z74.string(),
  source_component_id: z74.string(),
  source_port_ids: z74.array(z74.string()),
  subcircuit_id: z74.string().optional()
}).describe(
  "Warning emitted when a chip has no source ports with requires_power=true"
);
expectTypesMatch(true);

// src/source/source_no_ground_pin_defined_warning.ts
import { z as z75 } from "zod";
var source_no_ground_pin_defined_warning = z75.object({
  type: z75.literal("source_no_ground_pin_defined_warning"),
  source_no_ground_pin_defined_warning_id: getZodPrefixedIdWithDefault(
    "source_no_ground_pin_defined_warning"
  ),
  warning_type: z75.literal("source_no_ground_pin_defined_warning").default("source_no_ground_pin_defined_warning"),
  message: z75.string(),
  source_component_id: z75.string(),
  source_port_ids: z75.array(z75.string()),
  subcircuit_id: z75.string().optional()
}).describe(
  "Warning emitted when a chip has no source ports marked as ground pins"
);
expectTypesMatch(true);

// src/source/source_component_pins_underspecified_warning.ts
import { z as z76 } from "zod";
var source_component_pins_underspecified_warning = z76.object({
  type: z76.literal("source_component_pins_underspecified_warning"),
  source_component_pins_underspecified_warning_id: getZodPrefixedIdWithDefault(
    "source_component_pins_underspecified_warning"
  ),
  warning_type: z76.literal("source_component_pins_underspecified_warning").default("source_component_pins_underspecified_warning"),
  message: z76.string(),
  source_component_id: z76.string(),
  source_port_ids: z76.array(z76.string()),
  subcircuit_id: z76.string().optional()
}).describe(
  "Warning emitted when all ports on a source component are underspecified"
);
expectTypesMatch(true);

// src/source/source_pin_must_be_connected_error.ts
import { z as z77 } from "zod";
var source_pin_must_be_connected_error = base_circuit_json_error.extend({
  type: z77.literal("source_pin_must_be_connected_error"),
  source_pin_must_be_connected_error_id: getZodPrefixedIdWithDefault(
    "source_pin_must_be_connected_error"
  ),
  error_type: z77.literal("source_pin_must_be_connected_error").default("source_pin_must_be_connected_error"),
  source_component_id: z77.string(),
  source_port_id: z77.string(),
  subcircuit_id: z77.string().optional()
}).describe(
  "Error emitted when a pin with mustBeConnected attribute is not connected to any trace"
);
expectTypesMatch(true);

// src/source/unknown_error_finding_part.ts
import { z as z78 } from "zod";
var unknown_error_finding_part = base_circuit_json_error.extend({
  type: z78.literal("unknown_error_finding_part"),
  unknown_error_finding_part_id: getZodPrefixedIdWithDefault(
    "unknown_error_finding_part"
  ),
  error_type: z78.literal("unknown_error_finding_part").default("unknown_error_finding_part"),
  source_component_id: z78.string().optional(),
  subcircuit_id: z78.string().optional()
}).describe(
  "Error emitted when an unexpected error occurs while finding a part"
);
expectTypesMatch(true);

// src/source/source_part_not_found_warning.ts
import { z as z79 } from "zod";
var source_part_not_found_warning = z79.object({
  type: z79.literal("source_part_not_found_warning"),
  source_part_not_found_warning_id: getZodPrefixedIdWithDefault(
    "source_part_not_found_warning"
  ),
  warning_type: z79.literal("source_part_not_found_warning").default("source_part_not_found_warning"),
  message: z79.string(),
  source_component_id: z79.string().optional(),
  subcircuit_id: z79.string().optional(),
  supplier_name: supplier_name.optional(),
  manufacturer_part_number: z79.string().optional(),
  supplier_part_number: z79.string().optional(),
  part_name: z79.string().optional()
}).describe("Warning emitted when a requested part can not be found");
expectTypesMatch(
  true
);

// src/source/source_confusing_net_name_warning.ts
import { z as z80 } from "zod";
var source_confusing_net_name_warning = z80.object({
  type: z80.literal("source_confusing_net_name_warning"),
  source_confusing_net_name_warning_id: getZodPrefixedIdWithDefault(
    "source_confusing_net_name_warning"
  ),
  warning_type: z80.literal("source_confusing_net_name_warning").default("source_confusing_net_name_warning"),
  message: z80.string(),
  source_net_ids: z80.array(z80.string()).min(2),
  net_name: z80.string(),
  subcircuit_id: z80.string().optional()
}).describe(
  "Warning emitted when electrically disconnected source nets share a name"
);
expectTypesMatch(true);

// src/source/source_bus.ts
import { z as z81 } from "zod";
var route_length = z81.union([
  z81.number().nonnegative().finite(),
  z81.object({
    reference: z81.literal("longest_manhattan"),
    source_trace_ids: z81.array(z81.string()).min(1).optional(),
    offset: z81.number().finite().optional()
  })
]);
var trace_spacing = z81.union([
  z81.number().positive().finite(),
  z81.object({ width_multiplier: z81.number().positive().finite() })
]);
var source_bus = z81.object({
  type: z81.literal("source_bus"),
  source_bus_id: z81.string(),
  name: z81.string().optional(),
  source_trace_ids: z81.array(z81.string()).min(1),
  max_length_skew: z81.number().nonnegative().finite().optional(),
  target_impedance: z81.number().positive().finite().optional(),
  target_differential_impedance: z81.number().positive().finite().optional(),
  differential_pair: z81.object({
    positive_source_trace_id: z81.string(),
    negative_source_trace_id: z81.string(),
    trace_gap: z81.number().positive().finite().optional(),
    max_uncoupled_length: z81.number().nonnegative().finite().optional()
  }).optional(),
  length_match_source_trace_ids: z81.array(z81.string()).min(1).optional(),
  min_length: route_length.optional(),
  max_length: route_length.optional(),
  target_length: route_length.optional(),
  length_tolerance: z81.number().nonnegative().finite().optional(),
  pcb_trace_spacing: trace_spacing.optional(),
  pcb_spacing_to_other_signals: trace_spacing.optional(),
  target_impedance_min: z81.number().positive().finite().optional(),
  target_impedance_max: z81.number().positive().finite().optional(),
  target_differential_impedance_min: z81.number().positive().finite().optional(),
  target_differential_impedance_max: z81.number().positive().finite().optional(),
  subcircuit_id: z81.string().optional()
});
expectTypesMatch(true);

// src/source/source_runtime_error.ts
import { z as z82 } from "zod";
var source_runtime_error = base_circuit_json_error.pick({ message: true, error_type: true }).extend({
  type: z82.literal("source_runtime_error"),
  source_runtime_error_id: getZodPrefixedIdWithDefault(
    "source_runtime_error"
  ),
  error_type: z82.literal("source_runtime_error").default("source_runtime_error"),
  phase_name: z82.string().optional()
}).describe(
  "An unexpected runtime failure while generating or validating a circuit"
);
expectTypesMatch(true);

// src/schematic/schematic_box.ts
import { z as z83 } from "zod";
var schematic_box = z83.object({
  type: z83.literal("schematic_box"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_sheet_id: z83.string().optional(),
  schematic_component_id: z83.string().optional(),
  schematic_symbol_id: z83.string().optional(),
  width: distance,
  height: distance,
  is_dashed: z83.boolean().default(false),
  x: distance,
  y: distance,
  subcircuit_id: z83.string().optional()
}).describe("Draws a box on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_path.ts
import { z as z84 } from "zod";
var schematic_path = z84.object({
  type: z84.literal("schematic_path"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_path_id: getZodPrefixedIdWithDefault("schematic_path"),
  schematic_sheet_id: z84.string().optional(),
  schematic_component_id: z84.string().optional(),
  schematic_symbol_id: z84.string().optional(),
  fill_color: z84.string().optional(),
  is_filled: z84.boolean().optional(),
  is_dashed: z84.boolean().default(false),
  stroke_width: distance.nullable().optional(),
  stroke_color: z84.string().optional(),
  dash_length: distance.optional(),
  dash_gap: distance.optional(),
  points: z84.array(point),
  subcircuit_id: z84.string().optional()
});
expectTypesMatch(true);

// src/schematic/schematic_component.ts
import { z as z86 } from "zod";

// src/schematic/schematic_symbol.ts
import { z as z85 } from "zod";
var schematicSymbolMetadata = z85.object({
  kicad_symbol: kicadSymbolMetadata.optional()
}).catchall(z85.unknown());
var schematic_symbol = z85.object({
  type: z85.literal("schematic_symbol"),
  schematic_symbol_id: z85.string(),
  name: z85.string().optional(),
  metadata: schematicSymbolMetadata.optional()
}).describe(
  "Defines a named schematic symbol that can be referenced by components."
);
expectTypesMatch(true);

// src/schematic/schematic_component.ts
var schematic_pin_styles = z86.record(
  z86.string(),
  z86.object({
    left_margin: length.optional(),
    right_margin: length.optional(),
    top_margin: length.optional(),
    bottom_margin: length.optional()
  })
);
var schematic_component_port_arrangement_by_size = z86.object({
  left_size: z86.number(),
  right_size: z86.number(),
  top_size: z86.number().optional(),
  bottom_size: z86.number().optional()
});
expectTypesMatch(true);
var schematic_component_port_arrangement_by_sides = z86.object({
  left_side: z86.object({
    pins: z86.array(z86.number()),
    // @ts-ignore
    direction: z86.enum(["top-to-bottom", "bottom-to-top"]).optional()
  }).optional(),
  right_side: z86.object({
    pins: z86.array(z86.number()),
    // @ts-ignore
    direction: z86.enum(["top-to-bottom", "bottom-to-top"]).optional()
  }).optional(),
  top_side: z86.object({
    pins: z86.array(z86.number()),
    // @ts-ignore
    direction: z86.enum(["left-to-right", "right-to-left"]).optional()
  }).optional(),
  bottom_side: z86.object({
    pins: z86.array(z86.number()),
    // @ts-ignore
    direction: z86.enum(["left-to-right", "right-to-left"]).optional()
  }).optional()
});
expectTypesMatch(true);
var port_arrangement = z86.union([
  schematic_component_port_arrangement_by_size,
  schematic_component_port_arrangement_by_sides
]);
var schematic_component = z86.object({
  type: z86.literal("schematic_component"),
  schematic_length_unit: schematic_length_unit.optional(),
  size,
  center: point,
  source_component_id: z86.string().optional(),
  schematic_component_id: z86.string(),
  do_not_place: z86.boolean().optional(),
  schematic_sheet_id: z86.string().optional(),
  schematic_symbol_id: z86.string().optional(),
  metadata: schematicSymbolMetadata.optional(),
  pin_spacing: length.optional(),
  pin_styles: schematic_pin_styles.optional(),
  box_width: length.optional(),
  symbol_name: z86.string().optional(),
  port_arrangement: port_arrangement.optional(),
  port_labels: z86.record(z86.string(), z86.string()).optional(),
  symbol_display_value: z86.string().optional(),
  subcircuit_id: z86.string().optional(),
  schematic_group_id: z86.string().optional(),
  is_schematic_group: z86.boolean().optional(),
  source_group_id: z86.string().optional(),
  is_box_with_pins: z86.boolean().optional().default(true)
});
expectTypesMatch(true);

// src/schematic/schematic_line.ts
import { z as z87 } from "zod";
var schematic_line = z87.object({
  type: z87.literal("schematic_line"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_line_id: getZodPrefixedIdWithDefault("schematic_line"),
  schematic_sheet_id: z87.string().optional(),
  schematic_component_id: z87.string().optional(),
  schematic_symbol_id: z87.string().optional(),
  x1: distance,
  y1: distance,
  x2: distance,
  y2: distance,
  stroke_width: distance.nullable().optional(),
  color: z87.string().default("#000000"),
  is_dashed: z87.boolean().default(false),
  dash_length: distance.optional(),
  dash_gap: distance.optional(),
  subcircuit_id: z87.string().optional()
}).describe("Draws a styled line on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_rect.ts
import { z as z88 } from "zod";
var schematic_rect = z88.object({
  type: z88.literal("schematic_rect"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_rect_id: getZodPrefixedIdWithDefault("schematic_rect"),
  schematic_sheet_id: z88.string().optional(),
  schematic_component_id: z88.string().optional(),
  schematic_symbol_id: z88.string().optional(),
  center: point,
  width: distance,
  height: distance,
  rotation: rotation.default(0),
  stroke_width: distance.nullable().optional(),
  color: z88.string().default("#000000"),
  layer: z88.enum(["background", "foreground"]).optional(),
  is_filled: z88.boolean().default(false),
  fill_color: z88.string().optional(),
  is_dashed: z88.boolean().default(false),
  subcircuit_id: z88.string().optional()
}).describe("Draws a styled rectangle on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_circle.ts
import { z as z89 } from "zod";
var schematic_circle = z89.object({
  type: z89.literal("schematic_circle"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_circle_id: getZodPrefixedIdWithDefault("schematic_circle"),
  schematic_sheet_id: z89.string().optional(),
  schematic_component_id: z89.string().optional(),
  schematic_symbol_id: z89.string().optional(),
  center: point,
  radius: distance,
  stroke_width: distance.nullable().optional(),
  color: z89.string().default("#000000"),
  is_filled: z89.boolean().default(false),
  fill_color: z89.string().optional(),
  is_dashed: z89.boolean().default(false),
  subcircuit_id: z89.string().optional()
}).describe("Draws a styled circle on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_arc.ts
import { z as z90 } from "zod";
var schematic_arc = z90.object({
  type: z90.literal("schematic_arc"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_arc_id: getZodPrefixedIdWithDefault("schematic_arc"),
  schematic_sheet_id: z90.string().optional(),
  schematic_component_id: z90.string().optional(),
  schematic_symbol_id: z90.string().optional(),
  center: point,
  radius: distance,
  start_angle_degrees: rotation,
  end_angle_degrees: rotation,
  direction: z90.enum(["clockwise", "counterclockwise"]).default("counterclockwise"),
  stroke_width: distance.nullable().optional(),
  color: z90.string().default("#000000"),
  is_dashed: z90.boolean().default(false),
  subcircuit_id: z90.string().optional()
}).describe("Draws a styled arc on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_trace.ts
import { z as z91 } from "zod";
var schematic_trace = z91.object({
  type: z91.literal("schematic_trace"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_trace_id: z91.string(),
  schematic_sheet_id: z91.string().optional(),
  source_trace_id: z91.string().optional(),
  junctions: z91.array(
    z91.object({
      x: z91.number(),
      y: z91.number()
    })
  ),
  edges: z91.array(
    z91.object({
      from: z91.object({
        x: z91.number(),
        y: z91.number()
      }),
      to: z91.object({
        x: z91.number(),
        y: z91.number()
      }),
      is_crossing: z91.boolean().optional(),
      from_schematic_port_id: z91.string().optional(),
      to_schematic_port_id: z91.string().optional()
    })
  ),
  subcircuit_id: z91.string().optional(),
  // TODO: make required in a future release
  subcircuit_connectivity_map_key: z91.string().optional()
});
expectTypesMatch(true);

// src/schematic/schematic_text.ts
import { z as z94 } from "zod";

// src/common/FivePointAnchor.ts
import { z as z92 } from "zod";
var fivePointAnchor = z92.enum([
  "center",
  "left",
  "right",
  "top",
  "bottom"
]);
expectTypesMatch(true);

// src/schematic/schematic_text_part.ts
import { z as z93 } from "zod";
var schematic_text_part = z93.object({
  text: z93.string(),
  is_overlined: z93.boolean().optional()
});

// src/schematic/schematic_text.ts
var schematic_text = z94.object({
  type: z94.literal("schematic_text"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_sheet_id: z94.string().optional(),
  schematic_component_id: z94.string().optional(),
  schematic_symbol_id: z94.string().optional(),
  schematic_text_id: z94.string(),
  source_trace_id: z94.string().optional(),
  text: z94.string(),
  text_parts: z94.array(schematic_text_part).min(1).optional(),
  display_superscript: z94.string().optional(),
  font_size: z94.number().default(0.18),
  position: z94.object({
    x: distance,
    y: distance
  }),
  rotation: z94.number().default(0),
  anchor: z94.union([fivePointAnchor.describe("legacy"), ninePointAnchor]).default("center"),
  color: z94.string().default("#000000"),
  subcircuit_id: z94.string().optional()
});
expectTypesMatch(true);

// src/schematic/schematic_port.ts
import { z as z95 } from "zod";
var schematic_port = z95.object({
  type: z95.literal("schematic_port"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_port_id: z95.string(),
  source_port_id: z95.string(),
  schematic_sheet_id: z95.string().optional(),
  schematic_component_id: z95.string().optional(),
  schematic_group_id: z95.string().optional(),
  boundary_position: point.optional(),
  center: point,
  facing_direction: z95.enum(["up", "down", "left", "right"]).optional(),
  distance_from_component_edge: z95.number().optional(),
  side_of_component: z95.enum(["top", "bottom", "left", "right"]).optional(),
  true_ccw_index: z95.number().optional(),
  pin_number: z95.number().optional(),
  display_pin_number: z95.string().optional(),
  display_pin_label: z95.string().optional(),
  display_pin_label_text_parts: z95.array(schematic_text_part).min(1).optional(),
  display_pin_label_font_size: z95.number().positive().finite().optional(),
  subcircuit_id: z95.string().optional(),
  is_connected: z95.boolean().optional(),
  is_internal_circuit_port: z95.boolean().optional(),
  is_overlapping_internal_circuit_port: z95.boolean().optional(),
  has_input_arrow: z95.boolean().optional(),
  has_output_arrow: z95.boolean().optional(),
  is_drawn_with_inversion_circle: z95.boolean().optional()
}).describe("Defines a port on a schematic component");
expectTypesMatch(true);

// src/schematic/schematic_net_label.ts
import { z as z96 } from "zod";
var schematic_net_label = z96.object({
  type: z96.literal("schematic_net_label"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_net_label_id: getZodPrefixedIdWithDefault("schematic_net_label"),
  schematic_sheet_id: z96.string().optional(),
  schematic_trace_id: z96.string().optional(),
  source_trace_id: z96.string().optional(),
  source_net_id: z96.string(),
  center: point,
  anchor_position: point.optional(),
  anchor_side: z96.enum(["top", "bottom", "left", "right"]),
  text: z96.string(),
  font_size: z96.number().positive().finite().optional(),
  display_superscript: z96.string().optional(),
  symbol_name: z96.string().optional(),
  is_movable: z96.boolean().optional(),
  subcircuit_id: z96.string().optional()
});
expectTypesMatch(true);

// src/schematic/schematic_error.ts
import { z as z97 } from "zod";
var schematic_error = base_circuit_json_error.extend({
  type: z97.literal("schematic_error"),
  schematic_error_id: z97.string(),
  // eventually each error type should be broken out into a dir of files
  error_type: z97.literal("schematic_port_not_found").default("schematic_port_not_found"),
  subcircuit_id: z97.string().optional()
}).describe("Defines a schematic error on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_layout_error.ts
import { z as z98 } from "zod";
var schematic_layout_error = base_circuit_json_error.extend({
  type: z98.literal("schematic_layout_error"),
  schematic_layout_error_id: getZodPrefixedIdWithDefault(
    "schematic_layout_error"
  ),
  error_type: z98.literal("schematic_layout_error").default("schematic_layout_error"),
  source_group_id: z98.string(),
  schematic_group_id: z98.string(),
  subcircuit_id: z98.string().optional()
}).describe("Error emitted when schematic layout fails for a group");
expectTypesMatch(true);

// src/schematic/schematic_debug_object.ts
import { z as z99 } from "zod";
var schematic_debug_object_base = z99.object({
  type: z99.literal("schematic_debug_object"),
  schematic_length_unit: schematic_length_unit.optional(),
  label: z99.string().optional(),
  subcircuit_id: z99.string().optional()
});
var schematic_debug_rect = schematic_debug_object_base.extend({
  shape: z99.literal("rect"),
  center: point,
  size
});
var schematic_debug_line = schematic_debug_object_base.extend({
  shape: z99.literal("line"),
  start: point,
  end: point
});
var schematic_debug_point = schematic_debug_object_base.extend({
  shape: z99.literal("point"),
  center: point
});
var schematic_debug_object = z99.discriminatedUnion("shape", [
  schematic_debug_rect,
  schematic_debug_line,
  schematic_debug_point
]);
expectTypesMatch(true);

// src/schematic/schematic_voltage_probe.ts
import { z as z100 } from "zod";
var schematic_voltage_probe = z100.object({
  type: z100.literal("schematic_voltage_probe"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_voltage_probe_id: z100.string(),
  schematic_sheet_id: z100.string().optional(),
  source_component_id: z100.string().optional(),
  name: z100.string().optional(),
  position: point,
  schematic_trace_id: z100.string(),
  voltage: voltage.optional(),
  subcircuit_id: z100.string().optional(),
  color: z100.string().optional(),
  label_alignment: ninePointAnchor.optional()
}).describe("Defines a voltage probe measurement point on a schematic trace");
expectTypesMatch(true);

// src/schematic/schematic_manual_edit_conflict_warning.ts
import { z as z101 } from "zod";
var schematic_manual_edit_conflict_warning = z101.object({
  type: z101.literal("schematic_manual_edit_conflict_warning"),
  schematic_manual_edit_conflict_warning_id: getZodPrefixedIdWithDefault(
    "schematic_manual_edit_conflict_warning"
  ),
  warning_type: z101.literal("schematic_manual_edit_conflict_warning").default("schematic_manual_edit_conflict_warning"),
  message: z101.string(),
  schematic_component_id: z101.string(),
  schematic_group_id: z101.string().optional(),
  subcircuit_id: z101.string().optional(),
  source_component_id: z101.string()
}).describe(
  "Warning emitted when a component has both manual placement and explicit schX/schY coordinates"
);
expectTypesMatch(true);

// src/schematic/schematic_component_overlap_warning.ts
import { z as z102 } from "zod";
var schematic_component_overlap_warning = z102.object({
  type: z102.literal("schematic_component_overlap_warning"),
  schematic_component_overlap_warning_id: getZodPrefixedIdWithDefault(
    "schematic_component_overlap_warning"
  ),
  warning_type: z102.literal("schematic_component_overlap_warning").default("schematic_component_overlap_warning"),
  message: z102.string(),
  schematic_component_ids: z102.tuple([z102.string(), z102.string()]),
  schematic_sheet_id: z102.string().optional()
}).describe(
  "Warning emitted when the rendered bounds of two schematic components overlap"
);
expectTypesMatch(true);

// src/schematic/schematic_component_styling_warning.ts
import { z as z103 } from "zod";
var schematic_component_styling_warning = z103.object({
  type: z103.literal("schematic_component_styling_warning"),
  schematic_component_styling_warning_id: getZodPrefixedIdWithDefault(
    "schematic_component_styling_warning"
  ),
  warning_type: z103.literal("schematic_component_styling_warning").default("schematic_component_styling_warning"),
  message: z103.string(),
  schematic_component_id: z103.string(),
  styling_issue_type: z103.string(),
  schematic_port_ids: z103.array(z103.string()).optional(),
  source_component_id: z103.string().optional(),
  schematic_sheet_id: z103.string().optional(),
  subcircuit_id: z103.string().optional()
}).describe(
  "Warning emitted when a schematic component has a visual styling issue"
);
expectTypesMatch(true);

// src/schematic/schematic_sheet_styling_warning.ts
import { z as z104 } from "zod";
var schematic_sheet_styling_warning = z104.object({
  type: z104.literal("schematic_sheet_styling_warning"),
  schematic_sheet_styling_warning_id: getZodPrefixedIdWithDefault(
    "schematic_sheet_styling_warning"
  ),
  warning_type: z104.literal("schematic_sheet_styling_warning").default("schematic_sheet_styling_warning"),
  message: z104.string(),
  schematic_sheet_id: z104.string(),
  styling_issue_type: z104.literal("non_default_sheet_size"),
  subcircuit_id: z104.string().optional()
}).describe(
  "Style warning emitted when a schematic sheet uses a non-default size"
);
expectTypesMatch(true);

// src/schematic/schematic_element_outside_sheet_warning.ts
import { z as z105 } from "zod";
var schematic_element_outside_sheet_warning = z105.object({
  type: z105.literal("schematic_element_outside_sheet_warning"),
  schematic_element_outside_sheet_warning_id: getZodPrefixedIdWithDefault(
    "schematic_element_outside_sheet_warning"
  ),
  warning_type: z105.literal("schematic_element_outside_sheet_warning").default("schematic_element_outside_sheet_warning"),
  message: z105.string(),
  schematic_sheet_id: z105.string(),
  schematic_element_type: z105.enum([
    "schematic_component",
    "schematic_net_label",
    "schematic_trace"
  ]),
  schematic_element_id: z105.string()
}).describe(
  "Warning emitted when a schematic component, net label, or trace extends outside its schematic sheet"
);
expectTypesMatch(true);

// src/schematic/schematic_graphic.ts
import { z as z106 } from "zod";
var positiveFiniteDistance = distance.pipe(z106.number().positive().finite());
var schematic_graphic = z106.object({
  type: z106.literal("schematic_graphic"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_graphic_id: getZodPrefixedIdWithDefault("schematic_graphic"),
  schematic_sheet_id: z106.string().optional(),
  asset: asset.optional(),
  svg_content: z106.string().optional(),
  width: positiveFiniteDistance.optional(),
  height: positiveFiniteDistance.optional()
}).describe(
  "References a graphic asset or inline SVG content with optional centered layout bounds on a schematic sheet"
).superRefine(({ asset: asset2, svg_content }, ctx) => {
  if (asset2 === void 0 && svg_content === void 0) {
    ctx.addIssue({
      code: z106.ZodIssueCode.custom,
      message: "At least one of asset or svg_content is required"
    });
  }
});
expectTypesMatch(true);

// src/schematic/schematic_group.ts
import { z as z107 } from "zod";
var schematic_group = z107.object({
  type: z107.literal("schematic_group"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_group_id: getZodPrefixedIdWithDefault("schematic_group"),
  schematic_sheet_id: z107.string().optional(),
  source_group_id: z107.string(),
  is_subcircuit: z107.boolean().optional(),
  subcircuit_id: z107.string().optional(),
  width: length,
  height: length,
  center: point,
  schematic_component_ids: z107.array(z107.string()),
  show_as_schematic_box: z107.boolean().optional(),
  show_boundary: z107.boolean().optional(),
  name: z107.string().optional(),
  description: z107.string().optional()
}).describe("Defines a group of components on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_table.ts
import { z as z108 } from "zod";
var schematic_table = z108.object({
  type: z108.literal("schematic_table"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_table_id: getZodPrefixedIdWithDefault("schematic_table"),
  schematic_sheet_id: z108.string().optional(),
  anchor_position: point,
  column_widths: z108.array(distance),
  row_heights: z108.array(distance),
  cell_padding: distance.optional(),
  border_width: distance.optional(),
  subcircuit_id: z108.string().optional(),
  schematic_component_id: z108.string().optional(),
  anchor: ninePointAnchor.optional()
}).describe("Defines a table on the schematic");
expectTypesMatch(true);

// src/schematic/schematic_table_cell.ts
import { z as z109 } from "zod";
var schematic_table_cell = z109.object({
  type: z109.literal("schematic_table_cell"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_table_cell_id: getZodPrefixedIdWithDefault(
    "schematic_table_cell"
  ),
  schematic_sheet_id: z109.string().optional(),
  schematic_table_id: z109.string(),
  start_row_index: z109.number(),
  end_row_index: z109.number(),
  start_column_index: z109.number(),
  end_column_index: z109.number(),
  text: z109.string().optional(),
  center: point,
  width: distance,
  height: distance,
  horizontal_align: z109.enum(["left", "center", "right"]).optional(),
  vertical_align: z109.enum(["top", "middle", "bottom"]).optional(),
  font_size: distance.optional(),
  subcircuit_id: z109.string().optional()
}).describe("Defines a cell within a schematic_table");
expectTypesMatch(true);

// src/schematic/schematic_sheet.ts
import { z as z110 } from "zod";
var schematic_sheet_size = z110.enum(["a4", "ansi_b"]);
var schematic_sheet = z110.object({
  type: z110.literal("schematic_sheet"),
  schematic_length_unit: schematic_length_unit.optional(),
  schematic_sheet_id: getZodPrefixedIdWithDefault("schematic_sheet"),
  name: z110.string().optional(),
  sheet_index: z110.number().optional(),
  sheet_size: schematic_sheet_size.optional(),
  center: point.optional(),
  sheet_width: z110.number().positive().optional(),
  sheet_height: z110.number().positive().optional(),
  subcircuit_id: z110.string().optional(),
  outline_color: z110.string().optional()
}).describe(
  "Defines a schematic sheet or page that components can be placed on"
);
expectTypesMatch(true);

// src/schematic/schematic_missing_sheet_warning.ts
import { z as z111 } from "zod";
var schematic_missing_sheet_warning = z111.object({
  type: z111.literal("schematic_missing_sheet_warning"),
  schematic_missing_sheet_warning_id: getZodPrefixedIdWithDefault(
    "schematic_missing_sheet_warning"
  ),
  warning_type: z111.literal("schematic_missing_sheet_warning").default("schematic_missing_sheet_warning"),
  message: z111.string()
}).describe(
  "Circuit-wide warning emitted when a schematic has no schematic sheet. Display as a banner without attaching it to a component or drawing a target outline or leader line."
);
expectTypesMatch(true);

// src/pcb/pcb_quote_estimate.ts
import { z as z112 } from "zod";
var cost = z112.number().finite().nonnegative();
var pcb_quote_estimate = z112.object({
  type: z112.literal("pcb_quote_estimate"),
  pcb_quote_estimate_id: getZodPrefixedIdWithDefault("pcb_quote_estimate"),
  pcb_board_id: z112.string(),
  supplier_name: z112.string(),
  currency: z112.string().regex(/^[A-Z]{3}$/),
  quantity: z112.number().int().positive(),
  assembled_quantity: z112.number().int().nonnegative().optional(),
  estimated_at: z112.string().datetime({ offset: true }),
  expires_at: z112.string().datetime({ offset: true }).optional(),
  pricing_model_version: z112.string().optional(),
  quote_request_hash: z112.string().regex(/^[a-f0-9]{64}$/).optional(),
  destination_country_code: z112.string().regex(/^[A-Z]{2}$/).optional(),
  shipping_service: z112.string().optional(),
  is_manufacturing_cost_complete: z112.boolean(),
  is_landed_cost_complete: z112.boolean(),
  pcb_fabrication_cost: cost.optional(),
  pcb_setup_cost: cost.optional(),
  assembly_setup_cost: cost.optional(),
  assembly_placement_cost: cost.optional(),
  assembly_labor_cost: cost.optional(),
  stencil_cost: cost.optional(),
  packaging_cost: cost.optional(),
  parts_placement_confirmation_cost: cost.optional(),
  special_components_cost: cost.optional(),
  expedited_build_cost: cost.optional(),
  components_cost: cost.optional(),
  extended_component_loading_cost: cost.optional(),
  component_attrition_cost: cost.optional(),
  component_baking_cost: cost.optional(),
  hand_soldering_cost: cost.optional(),
  x_ray_inspection_cost: cost.optional(),
  small_hole_cost: cost.optional(),
  via_in_pad_cost: cost.optional(),
  via_filling_cost: cost.optional(),
  kelvin_test_cost: cost.optional(),
  impedance_control_cost: cost.optional(),
  surface_finish_cost: cost.optional(),
  panelization_cost: cost.optional(),
  engineering_cost: cost.optional(),
  other_manufacturing_cost: cost.optional(),
  shipping_cost: cost.optional(),
  duties_cost: cost.optional(),
  import_tax_cost: cost.optional(),
  customs_duties_and_taxes_cost: cost.optional(),
  tax_cost: cost.optional(),
  brokerage_cost: cost.optional(),
  discount_cost: cost.optional(),
  manufacturing_cost: cost.optional(),
  total_cost: cost.optional(),
  unit_cost: cost.optional(),
  assumptions: z112.array(z112.string()).optional(),
  warnings: z112.array(z112.string()).optional()
}).superRefine((quote, ctx) => {
  const issue = (message) => ctx.addIssue({ code: z112.ZodIssueCode.custom, message });
  if (quote.customs_duties_and_taxes_cost !== void 0 && (quote.duties_cost !== void 0 || quote.import_tax_cost !== void 0))
    issue(
      "Combined customs costs cannot also contain itemized duty/import tax"
    );
  if (quote.assembled_quantity !== void 0 && quote.assembled_quantity > quote.quantity)
    issue("assembled_quantity exceeds quantity");
  if (quote.is_landed_cost_complete && !quote.is_manufacturing_cost_complete)
    issue("Landed costs require complete manufacturing costs");
  if (!quote.is_landed_cost_complete && (quote.total_cost !== void 0 || quote.unit_cost !== void 0))
    issue("Incomplete landed estimates cannot have total_cost or unit_cost");
  if (quote.expires_at && Date.parse(quote.expires_at) <= Date.parse(quote.estimated_at))
    issue("expires_at must follow estimated_at");
  if (quote.is_landed_cost_complete && (!quote.destination_country_code || !quote.shipping_service || quote.total_cost === void 0))
    issue(
      "Complete landed estimates require destination, shipping service and total_cost"
    );
}).describe(
  "An itemized manufacturing quote estimate, including separately estimated delivery and import costs"
);
expectTypesMatch(true);

// src/pcb/properties/brep.ts
import { z as z113 } from "zod";
var point_with_bulge = z113.object({
  x: distance,
  y: distance,
  bulge: z113.number().optional()
});
expectTypesMatch(true);
var ring = z113.object({
  vertices: z113.array(point_with_bulge)
});
expectTypesMatch(true);
var brep_shape = z113.object({
  outer_ring: ring,
  inner_rings: z113.array(ring).default([])
});
expectTypesMatch(true);

// src/pcb/properties/insertion_direction.ts
import { z as z114 } from "zod";
var insertionDirectionToCanonical = {
  from_left: "from_left",
  from_right: "from_right",
  from_top: "from_top",
  from_bottom: "from_bottom",
  from_above: "from_above",
  from_below: "from_below",
  from_x_neg: "from_left",
  from_x_pos: "from_right",
  from_y_pos: "from_top",
  from_y_neg: "from_bottom",
  from_z_pos: "from_above",
  from_z_neg: "from_below",
  /** @deprecated use `from_top` */
  from_front: "from_top",
  /** @deprecated use `from_bottom` */
  from_back: "from_bottom"
};
var insertionDirectionToVector = {
  from_left: { x: -1, y: 0, z: 0 },
  from_right: { x: 1, y: 0, z: 0 },
  from_top: { x: 0, y: 1, z: 0 },
  from_bottom: { x: 0, y: -1, z: 0 },
  from_above: { x: 0, y: 0, z: 1 },
  from_below: { x: 0, y: 0, z: -1 }
};
var insertion_direction = z114.enum([
  "from_left",
  "from_right",
  "from_top",
  "from_bottom",
  "from_above",
  "from_below",
  "from_x_neg",
  "from_x_pos",
  "from_y_pos",
  "from_y_neg",
  "from_z_pos",
  "from_z_neg",
  // Deprecated, accepted so existing Circuit JSON keeps parsing.
  "from_front",
  "from_back"
]).transform((value) => insertionDirectionToCanonical[value]).describe(
  'The side exposing the receptacle where the cable or mating part is attached, following the 2D PCB diagram convention, not a 3D viewport frame. In project coordinate space, "from_top" is +Y, "from_bottom" -Y, "from_left" -X, "from_right" +X, "from_above" +Z and "from_below" -Z. A receptacle on the +Y edge is "from_top" even though the plug moves in -Y as it seats. Cartesian spellings such as "from_y_pos" are accepted and normalized to the named values, as are the deprecated "from_front" (now "from_top") and "from_back" (now "from_bottom").'
);
expectTypesMatch(true);
expectTypesMatch(
  true
);

// src/pcb/properties/pcb_pin1_location.ts
import { z as z115 } from "zod";
var pcb_pin1_location = z115.enum([
  "leftside_top",
  "leftside_bottom",
  "rightside_top",
  "rightside_bottom",
  "topside_left",
  "topside_right",
  "bottomside_left",
  "bottomside_right"
]);
expectTypesMatch(true);
var pin1LocationRotationCycles = [
  [
    "leftside_top",
    "bottomside_left",
    "rightside_bottom",
    "topside_right"
  ],
  [
    "leftside_bottom",
    "bottomside_right",
    "rightside_top",
    "topside_left"
  ]
];
var getRotationBetweenPcbPin1Locations = (from, to) => {
  for (const cycle of pin1LocationRotationCycles) {
    const fromIndex = cycle.indexOf(from);
    const toIndex = cycle.indexOf(to);
    if (fromIndex !== -1 && toIndex !== -1) {
      return (toIndex - fromIndex + cycle.length) % cycle.length * 90;
    }
  }
  return null;
};

// src/pcb/properties/pcb_route_hints.ts
import { z as z116 } from "zod";
var pcb_route_hint = z116.object({
  x: distance,
  y: distance,
  via: z116.boolean().optional(),
  via_to_layer: layer_ref.optional()
});
var pcb_route_hints = z116.array(pcb_route_hint);
expectTypesMatch(true);
expectTypesMatch(true);

// src/pcb/properties/route_hint_point.ts
import { z as z117 } from "zod";
var route_hint_point = z117.object({
  x: distance,
  y: distance,
  via: z117.boolean().optional(),
  to_layer: layer_ref.optional(),
  trace_width: distance.optional()
});
expectTypesMatch(true);

// src/pcb/properties/manufacturing_drc_properties.ts
import { z as z118 } from "zod";
var manufacturing_drc_properties = z118.object({
  min_trace_width: length.optional(),
  min_board_edge_clearance: length.optional(),
  min_via_hole_edge_to_via_hole_edge_clearance: length.optional(),
  min_plated_hole_drill_edge_to_drill_edge_clearance: length.optional(),
  min_trace_to_pad_edge_clearance: length.optional(),
  min_trace_to_hole_edge_clearance: length.optional().describe(
    "Minimum distance from a trace copper edge to a non-plated hole edge, in mm. No default is applied when omitted."
  ),
  min_pad_edge_to_pad_edge_clearance: length.optional(),
  min_same_net_trace_edge_to_trace_edge_clearance: length.optional(),
  min_different_net_trace_edge_to_trace_edge_clearance: length.optional(),
  min_via_edge_to_pad_edge_clearance: length.optional(),
  min_via_hole_diameter: length.optional(),
  min_via_pad_diameter: length.optional()
});

// src/pcb/pcb_component.ts
import { z as z119 } from "zod";
var pcb_component = z119.object({
  type: z119.literal("pcb_component"),
  pcb_component_id: getZodPrefixedIdWithDefault("pcb_component"),
  source_component_id: z119.string(),
  center: point,
  footprint_origin: point.optional(),
  layer: layer_ref,
  rotation,
  display_offset_x: z119.string().optional().describe(
    "How to display the x offset for this part, usually corresponding with how the user specified it"
  ),
  display_offset_y: z119.string().optional().describe(
    "How to display the y offset for this part, usually corresponding with how the user specified it"
  ),
  width: length,
  height: length,
  do_not_place: z119.boolean().optional(),
  is_allowed_to_be_off_board: z119.boolean().optional(),
  subcircuit_id: z119.string().optional(),
  pcb_group_id: z119.string().optional(),
  position_mode: z119.enum([
    "packed",
    "relative_to_group_anchor",
    "relative_to_another_component",
    "none"
  ]).optional(),
  anchor_position: point.optional(),
  anchor_alignment: ninePointAnchor.optional(),
  positioned_relative_to_pcb_group_id: z119.string().optional(),
  positioned_relative_to_pcb_board_id: z119.string().optional(),
  cable_insertion_center: point.optional(),
  insertion_direction: insertion_direction.optional(),
  pin1_location: pcb_pin1_location.optional().describe(
    "Location of pin 1 on the unrotated, top-view component footprint"
  ),
  supplier_pin1_location_map: z119.partialRecord(supplier_name, pcb_pin1_location).optional().describe(
    "Pin 1 location for each supplier's unrotated, top-view footprint"
  ),
  metadata: z119.object({
    kicad_footprint: kicadFootprintMetadata.optional()
  }).optional(),
  obstructs_within_bounds: z119.boolean().default(true).describe(
    "Does this component take up all the space within its bounds on a layer. This is generally true except for when separated pin headers are being represented by a single component (in which case, chips can be placed between the pin headers) or for tall modules where chips fit underneath"
  )
}).describe("Defines a component on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_debug_object.ts
import { z as z120 } from "zod";
var pcb_debug_object_base = z120.object({
  type: z120.literal("pcb_debug_object"),
  pcb_debug_object_id: getZodPrefixedIdWithDefault("pcb_debug_object"),
  label: z120.string().optional(),
  subcircuit_id: z120.string().optional()
});
var pcb_debug_rect = pcb_debug_object_base.extend({
  shape: z120.literal("rect"),
  center: point,
  size
});
var pcb_debug_line = pcb_debug_object_base.extend({
  shape: z120.literal("line"),
  start: point,
  end: point
});
var pcb_debug_point = pcb_debug_object_base.extend({
  shape: z120.literal("point"),
  center: point
});
var pcb_debug_object = z120.discriminatedUnion("shape", [
  pcb_debug_rect,
  pcb_debug_line,
  pcb_debug_point
]);
expectTypesMatch(true);

// src/pcb/pcb_hole.ts
import { z as z121 } from "zod";
var pcb_hole_circle = z121.object({
  type: z121.literal("pcb_hole"),
  pcb_hole_id: getZodPrefixedIdWithDefault("pcb_hole"),
  pcb_group_id: z121.string().optional(),
  subcircuit_id: z121.string().optional(),
  pcb_component_id: z121.string().optional(),
  hole_shape: z121.literal("circle"),
  hole_diameter: z121.number(),
  x: distance,
  y: distance,
  is_covered_with_solder_mask: z121.boolean().optional(),
  soldermask_margin: z121.number().optional()
});
var pcb_hole_circle_shape = pcb_hole_circle.describe(
  "Defines a circular hole on the PCB"
);
expectTypesMatch(true);
var pcb_hole_rect = z121.object({
  type: z121.literal("pcb_hole"),
  pcb_hole_id: getZodPrefixedIdWithDefault("pcb_hole"),
  pcb_group_id: z121.string().optional(),
  subcircuit_id: z121.string().optional(),
  pcb_component_id: z121.string().optional(),
  hole_shape: z121.literal("rect"),
  hole_width: z121.number(),
  hole_height: z121.number(),
  x: distance,
  y: distance,
  is_covered_with_solder_mask: z121.boolean().optional(),
  soldermask_margin: z121.number().optional()
});
var pcb_hole_rect_shape = pcb_hole_rect.describe(
  "Defines a rectangular (square-capable) hole on the PCB. Use equal width/height for square."
);
expectTypesMatch(true);
var pcb_hole_circle_or_square = z121.object({
  type: z121.literal("pcb_hole"),
  pcb_hole_id: getZodPrefixedIdWithDefault("pcb_hole"),
  pcb_group_id: z121.string().optional(),
  subcircuit_id: z121.string().optional(),
  pcb_component_id: z121.string().optional(),
  hole_shape: z121.enum(["circle", "square"]),
  hole_diameter: z121.number(),
  x: distance,
  y: distance,
  is_covered_with_solder_mask: z121.boolean().optional(),
  soldermask_margin: z121.number().optional()
});
var pcb_hole_circle_or_square_shape = pcb_hole_circle_or_square.describe(
  "Defines a circular or square hole on the PCB"
);
expectTypesMatch(true);
var pcb_hole_oval = z121.object({
  type: z121.literal("pcb_hole"),
  pcb_hole_id: getZodPrefixedIdWithDefault("pcb_hole"),
  pcb_group_id: z121.string().optional(),
  subcircuit_id: z121.string().optional(),
  pcb_component_id: z121.string().optional(),
  hole_shape: z121.literal("oval"),
  hole_width: z121.number(),
  hole_height: z121.number(),
  x: distance,
  y: distance,
  is_covered_with_solder_mask: z121.boolean().optional(),
  soldermask_margin: z121.number().optional()
});
var pcb_hole_oval_shape = pcb_hole_oval.describe(
  "Defines an oval hole on the PCB"
);
expectTypesMatch(true);
var pcb_hole_pill = z121.object({
  type: z121.literal("pcb_hole"),
  pcb_hole_id: getZodPrefixedIdWithDefault("pcb_hole"),
  pcb_group_id: z121.string().optional(),
  subcircuit_id: z121.string().optional(),
  pcb_component_id: z121.string().optional(),
  hole_shape: z121.literal("pill"),
  hole_width: z121.number(),
  hole_height: z121.number(),
  x: distance,
  y: distance,
  is_covered_with_solder_mask: z121.boolean().optional(),
  soldermask_margin: z121.number().optional()
});
var pcb_hole_pill_shape = pcb_hole_pill.describe(
  "Defines a pill-shaped hole on the PCB"
);
expectTypesMatch(true);
var pcb_hole_rotated_pill = z121.object({
  type: z121.literal("pcb_hole"),
  pcb_hole_id: getZodPrefixedIdWithDefault("pcb_hole"),
  pcb_group_id: z121.string().optional(),
  subcircuit_id: z121.string().optional(),
  pcb_component_id: z121.string().optional(),
  hole_shape: z121.literal("rotated_pill"),
  hole_width: z121.number(),
  hole_height: z121.number(),
  x: distance,
  y: distance,
  ccw_rotation: rotation,
  is_covered_with_solder_mask: z121.boolean().optional(),
  soldermask_margin: z121.number().optional()
});
var pcb_hole_rotated_pill_shape = pcb_hole_rotated_pill.describe(
  "Defines a rotated pill-shaped hole on the PCB"
);
expectTypesMatch(true);
var pcb_hole = pcb_hole_circle_or_square.or(pcb_hole_oval).or(pcb_hole_pill).or(pcb_hole_rotated_pill).or(pcb_hole_circle).or(pcb_hole_rect);

// src/pcb/pcb_plated_hole.ts
import { z as z122 } from "zod";
var pcb_plated_hole_circle = z122.object({
  type: z122.literal("pcb_plated_hole"),
  shape: z122.literal("circle"),
  pcb_group_id: z122.string().optional(),
  subcircuit_id: z122.string().optional(),
  outer_diameter: z122.number(),
  hole_diameter: z122.number(),
  is_covered_with_solder_mask: z122.boolean().optional(),
  x: distance,
  y: distance,
  layers: z122.array(layer_ref),
  port_hints: z122.array(z122.string()).optional(),
  pcb_component_id: z122.string().optional(),
  pcb_port_id: z122.string().optional(),
  pcb_plated_hole_id: getZodPrefixedIdWithDefault("pcb_plated_hole"),
  soldermask_margin: z122.number().optional()
});
var pcb_plated_hole_oval = z122.object({
  type: z122.literal("pcb_plated_hole"),
  shape: z122.enum(["oval", "pill"]),
  pcb_group_id: z122.string().optional(),
  subcircuit_id: z122.string().optional(),
  outer_width: z122.number(),
  outer_height: z122.number(),
  hole_width: z122.number(),
  hole_height: z122.number(),
  is_covered_with_solder_mask: z122.boolean().optional(),
  x: distance,
  y: distance,
  ccw_rotation: rotation,
  layers: z122.array(layer_ref),
  port_hints: z122.array(z122.string()).optional(),
  pcb_component_id: z122.string().optional(),
  pcb_port_id: z122.string().optional(),
  pcb_plated_hole_id: getZodPrefixedIdWithDefault("pcb_plated_hole"),
  soldermask_margin: z122.number().optional()
});
var pcb_circular_hole_with_rect_pad = z122.object({
  type: z122.literal("pcb_plated_hole"),
  shape: z122.literal("circular_hole_with_rect_pad"),
  pcb_group_id: z122.string().optional(),
  subcircuit_id: z122.string().optional(),
  hole_shape: z122.literal("circle"),
  pad_shape: z122.literal("rect"),
  hole_diameter: z122.number(),
  rect_pad_width: z122.number(),
  rect_pad_height: z122.number(),
  rect_border_radius: z122.number().optional(),
  hole_offset_x: distance.default(0),
  hole_offset_y: distance.default(0),
  is_covered_with_solder_mask: z122.boolean().optional(),
  x: distance,
  y: distance,
  layers: z122.array(layer_ref),
  port_hints: z122.array(z122.string()).optional(),
  pcb_component_id: z122.string().optional(),
  pcb_port_id: z122.string().optional(),
  pcb_plated_hole_id: getZodPrefixedIdWithDefault("pcb_plated_hole"),
  soldermask_margin: z122.number().optional(),
  rect_ccw_rotation: rotation.optional()
});
var pcb_pill_hole_with_rect_pad = z122.object({
  type: z122.literal("pcb_plated_hole"),
  shape: z122.literal("pill_hole_with_rect_pad"),
  pcb_group_id: z122.string().optional(),
  subcircuit_id: z122.string().optional(),
  hole_shape: z122.literal("pill"),
  pad_shape: z122.literal("rect"),
  hole_width: z122.number(),
  hole_height: z122.number(),
  rect_pad_width: z122.number(),
  rect_pad_height: z122.number(),
  rect_border_radius: z122.number().optional(),
  hole_offset_x: distance.default(0),
  hole_offset_y: distance.default(0),
  is_covered_with_solder_mask: z122.boolean().optional(),
  x: distance,
  y: distance,
  layers: z122.array(layer_ref),
  port_hints: z122.array(z122.string()).optional(),
  pcb_component_id: z122.string().optional(),
  pcb_port_id: z122.string().optional(),
  pcb_plated_hole_id: getZodPrefixedIdWithDefault("pcb_plated_hole"),
  soldermask_margin: z122.number().optional()
});
var pcb_rotated_pill_hole_with_rect_pad = z122.object({
  type: z122.literal("pcb_plated_hole"),
  shape: z122.literal("rotated_pill_hole_with_rect_pad"),
  pcb_group_id: z122.string().optional(),
  subcircuit_id: z122.string().optional(),
  hole_shape: z122.literal("rotated_pill"),
  pad_shape: z122.literal("rect"),
  hole_width: z122.number(),
  hole_height: z122.number(),
  hole_ccw_rotation: rotation,
  rect_pad_width: z122.number(),
  rect_pad_height: z122.number(),
  rect_border_radius: z122.number().optional(),
  rect_ccw_rotation: rotation,
  hole_offset_x: distance.default(0),
  hole_offset_y: distance.default(0),
  is_covered_with_solder_mask: z122.boolean().optional(),
  x: distance,
  y: distance,
  layers: z122.array(layer_ref),
  port_hints: z122.array(z122.string()).optional(),
  pcb_component_id: z122.string().optional(),
  pcb_port_id: z122.string().optional(),
  pcb_plated_hole_id: getZodPrefixedIdWithDefault("pcb_plated_hole"),
  soldermask_margin: z122.number().optional()
});
var pcb_hole_with_polygon_pad = z122.object({
  type: z122.literal("pcb_plated_hole"),
  shape: z122.literal("hole_with_polygon_pad"),
  pcb_group_id: z122.string().optional(),
  subcircuit_id: z122.string().optional(),
  hole_shape: z122.enum(["circle", "oval", "pill", "rotated_pill"]),
  hole_diameter: z122.number().optional(),
  hole_width: z122.number().optional(),
  hole_height: z122.number().optional(),
  pad_outline: z122.array(
    z122.object({
      x: distance,
      y: distance
    })
  ).min(3),
  hole_offset_x: distance.default(0),
  hole_offset_y: distance.default(0),
  is_covered_with_solder_mask: z122.boolean().optional(),
  x: distance,
  y: distance,
  layers: z122.array(layer_ref),
  port_hints: z122.array(z122.string()).optional(),
  pcb_component_id: z122.string().optional(),
  pcb_port_id: z122.string().optional(),
  pcb_plated_hole_id: getZodPrefixedIdWithDefault("pcb_plated_hole"),
  soldermask_margin: z122.number().optional(),
  ccw_rotation: rotation.optional()
});
var pcb_plated_hole = z122.union([
  pcb_plated_hole_circle,
  pcb_plated_hole_oval,
  pcb_circular_hole_with_rect_pad,
  pcb_pill_hole_with_rect_pad,
  pcb_rotated_pill_hole_with_rect_pad,
  pcb_hole_with_polygon_pad
]);
expectTypesMatch(
  true
);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);

// src/pcb/pcb_port.ts
import { z as z123 } from "zod";
var pcb_port = z123.object({
  type: z123.literal("pcb_port"),
  pcb_port_id: getZodPrefixedIdWithDefault("pcb_port"),
  pcb_group_id: z123.string().optional(),
  subcircuit_id: z123.string().optional(),
  source_port_id: z123.string(),
  pcb_component_id: z123.string().optional(),
  x: distance,
  y: distance,
  layers: z123.array(layer_ref),
  is_board_pinout: z123.boolean().optional()
}).describe("Defines a port on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_smtpad.ts
import { z as z124 } from "zod";
var pcb_smtpad_circle = z124.object({
  type: z124.literal("pcb_smtpad"),
  shape: z124.literal("circle"),
  pcb_smtpad_id: getZodPrefixedIdWithDefault("pcb_smtpad"),
  pcb_group_id: z124.string().optional(),
  subcircuit_id: z124.string().optional(),
  x: distance,
  y: distance,
  radius: z124.number(),
  layer: layer_ref,
  port_hints: z124.array(z124.string()).optional(),
  pcb_component_id: z124.string().optional(),
  pcb_port_id: z124.string().optional(),
  is_covered_with_solder_mask: z124.boolean().optional(),
  soldermask_margin: z124.number().optional(),
  solderpaste_margin: z124.number().optional()
});
var pcb_smtpad_rect = z124.object({
  type: z124.literal("pcb_smtpad"),
  shape: z124.literal("rect"),
  pcb_smtpad_id: getZodPrefixedIdWithDefault("pcb_smtpad"),
  pcb_group_id: z124.string().optional(),
  subcircuit_id: z124.string().optional(),
  x: distance,
  y: distance,
  width: z124.number(),
  height: z124.number(),
  rect_border_radius: z124.number().optional(),
  corner_radius: z124.number().optional(),
  layer: layer_ref,
  port_hints: z124.array(z124.string()).optional(),
  pcb_component_id: z124.string().optional(),
  pcb_port_id: z124.string().optional(),
  is_covered_with_solder_mask: z124.boolean().optional(),
  soldermask_margin: z124.number().optional(),
  soldermask_margin_left: z124.number().optional(),
  soldermask_margin_top: z124.number().optional(),
  soldermask_margin_right: z124.number().optional(),
  soldermask_margin_bottom: z124.number().optional(),
  solderpaste_margin: z124.number().optional()
});
var pcb_smtpad_rotated_rect = z124.object({
  type: z124.literal("pcb_smtpad"),
  shape: z124.literal("rotated_rect"),
  pcb_smtpad_id: getZodPrefixedIdWithDefault("pcb_smtpad"),
  pcb_group_id: z124.string().optional(),
  subcircuit_id: z124.string().optional(),
  x: distance,
  y: distance,
  width: z124.number(),
  height: z124.number(),
  rect_border_radius: z124.number().optional(),
  corner_radius: z124.number().optional(),
  ccw_rotation: rotation,
  layer: layer_ref,
  port_hints: z124.array(z124.string()).optional(),
  pcb_component_id: z124.string().optional(),
  pcb_port_id: z124.string().optional(),
  is_covered_with_solder_mask: z124.boolean().optional(),
  soldermask_margin: z124.number().optional(),
  soldermask_margin_left: z124.number().optional(),
  soldermask_margin_top: z124.number().optional(),
  soldermask_margin_right: z124.number().optional(),
  soldermask_margin_bottom: z124.number().optional(),
  solderpaste_margin: z124.number().optional()
});
var pcb_smtpad_pill = z124.object({
  type: z124.literal("pcb_smtpad"),
  shape: z124.literal("pill"),
  pcb_smtpad_id: getZodPrefixedIdWithDefault("pcb_smtpad"),
  pcb_group_id: z124.string().optional(),
  subcircuit_id: z124.string().optional(),
  x: distance,
  y: distance,
  width: z124.number(),
  height: z124.number(),
  radius: z124.number(),
  layer: layer_ref,
  port_hints: z124.array(z124.string()).optional(),
  pcb_component_id: z124.string().optional(),
  pcb_port_id: z124.string().optional(),
  is_covered_with_solder_mask: z124.boolean().optional(),
  soldermask_margin: z124.number().optional(),
  solderpaste_margin: z124.number().optional()
});
var pcb_smtpad_rotated_pill = z124.object({
  type: z124.literal("pcb_smtpad"),
  shape: z124.literal("rotated_pill"),
  pcb_smtpad_id: getZodPrefixedIdWithDefault("pcb_smtpad"),
  pcb_group_id: z124.string().optional(),
  subcircuit_id: z124.string().optional(),
  x: distance,
  y: distance,
  width: z124.number(),
  height: z124.number(),
  radius: z124.number(),
  ccw_rotation: rotation,
  layer: layer_ref,
  port_hints: z124.array(z124.string()).optional(),
  pcb_component_id: z124.string().optional(),
  pcb_port_id: z124.string().optional(),
  is_covered_with_solder_mask: z124.boolean().optional(),
  soldermask_margin: z124.number().optional(),
  solderpaste_margin: z124.number().optional()
});
var pcb_smtpad_polygon = z124.object({
  type: z124.literal("pcb_smtpad"),
  shape: z124.literal("polygon"),
  pcb_smtpad_id: getZodPrefixedIdWithDefault("pcb_smtpad"),
  pcb_group_id: z124.string().optional(),
  subcircuit_id: z124.string().optional(),
  points: z124.array(point),
  layer: layer_ref,
  port_hints: z124.array(z124.string()).optional(),
  pcb_component_id: z124.string().optional(),
  pcb_port_id: z124.string().optional(),
  is_covered_with_solder_mask: z124.boolean().optional(),
  soldermask_margin: z124.number().optional(),
  solderpaste_margin: z124.number().optional()
});
var pcb_smtpad = z124.discriminatedUnion("shape", [
  pcb_smtpad_circle,
  pcb_smtpad_rect,
  pcb_smtpad_rotated_rect,
  pcb_smtpad_rotated_pill,
  pcb_smtpad_pill,
  pcb_smtpad_polygon
]).describe("Defines an SMT pad on the PCB");
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);

// src/pcb/pcb_solder_paste.ts
import { z as z125 } from "zod";
var pcb_solder_paste_circle = z125.object({
  type: z125.literal("pcb_solder_paste"),
  shape: z125.literal("circle"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  x: distance,
  y: distance,
  radius: z125.number(),
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste_rect = z125.object({
  type: z125.literal("pcb_solder_paste"),
  shape: z125.literal("rect"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  x: distance,
  y: distance,
  width: z125.number(),
  height: z125.number(),
  corner_radius: z125.number().optional(),
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste_pill = z125.object({
  type: z125.literal("pcb_solder_paste"),
  shape: z125.literal("pill"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  x: distance,
  y: distance,
  width: z125.number(),
  height: z125.number(),
  radius: z125.number(),
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste_rotated_rect = z125.object({
  type: z125.literal("pcb_solder_paste"),
  shape: z125.literal("rotated_rect"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  x: distance,
  y: distance,
  width: z125.number(),
  height: z125.number(),
  corner_radius: z125.number().optional(),
  ccw_rotation: distance,
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste_rotated_pill = z125.object({
  type: z125.literal("pcb_solder_paste"),
  shape: z125.literal("rotated_pill"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  x: distance,
  y: distance,
  width: z125.number(),
  height: z125.number(),
  radius: z125.number(),
  ccw_rotation: rotation,
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste_oval = z125.object({
  type: z125.literal("pcb_solder_paste"),
  shape: z125.literal("oval"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  x: distance,
  y: distance,
  width: z125.number(),
  height: z125.number(),
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste_polygon = polygon_shape.extend({
  type: z125.literal("pcb_solder_paste"),
  pcb_solder_paste_id: getZodPrefixedIdWithDefault("pcb_solder_paste"),
  pcb_group_id: z125.string().optional(),
  subcircuit_id: z125.string().optional(),
  holes: z125.array(polygon_shape.shape.points).optional(),
  layer: layer_ref,
  pcb_component_id: z125.string().optional(),
  pcb_smtpad_id: z125.string().optional()
});
var pcb_solder_paste = z125.union([
  pcb_solder_paste_circle,
  pcb_solder_paste_rect,
  pcb_solder_paste_pill,
  pcb_solder_paste_rotated_rect,
  pcb_solder_paste_rotated_pill,
  pcb_solder_paste_oval,
  pcb_solder_paste_polygon
]).describe("Defines solderpaste on the PCB");
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(
  true
);
expectTypesMatch(
  true
);
expectTypesMatch(true);
expectTypesMatch(true);

// src/pcb/pcb_soldermask_opening.ts
import { z as z126 } from "zod";
var opening_base = z126.object({
  type: z126.literal("pcb_soldermask_opening"),
  pcb_soldermask_opening_id: getZodPrefixedIdWithDefault(
    "pcb_soldermask_opening"
  ),
  layer: layer_ref.pipe(visible_layer),
  pcb_component_id: z126.string().optional(),
  pcb_group_id: z126.string().optional(),
  subcircuit_id: z126.string().optional()
});
var pcb_soldermask_opening = z126.discriminatedUnion("shape", [
  circle_shape.extend(opening_base.shape),
  rect_shape.extend(opening_base.shape),
  rotated_rect_shape.extend(opening_base.shape),
  polygon_shape.extend(opening_base.shape)
]).describe(
  "An explicit opening in top or bottom solder mask or flex coverlay, independent of pads. Removes mask without adding copper or solder paste."
);
expectTypesMatch(
  true
);

// src/pcb/pcb_text.ts
import { z as z127 } from "zod";
var pcb_text = z127.object({
  type: z127.literal("pcb_text"),
  pcb_text_id: getZodPrefixedIdWithDefault("pcb_text"),
  pcb_group_id: z127.string().optional(),
  subcircuit_id: z127.string().optional(),
  text: z127.string(),
  center: point,
  layer: layer_ref,
  width: length,
  height: length,
  lines: z127.number(),
  // @ts-ignore
  align: z127.enum(["bottom-left"])
}).describe("Defines text on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_trace.ts
import { z as z128 } from "zod";
var positive_width = distance.pipe(z128.number().finite().positive());
var pcb_trace_route_point_wire = z128.object({
  route_type: z128.literal("wire"),
  x: distance,
  y: distance,
  width: distance,
  start_width: positive_width.optional(),
  end_width: positive_width.optional(),
  width_interpolation_mode: z128.enum(["linear", "quadratic"]).optional(),
  copper_pour_id: z128.string().optional(),
  is_inside_copper_pour: z128.boolean().optional(),
  start_pcb_port_id: z128.string().optional(),
  end_pcb_port_id: z128.string().optional(),
  layer: layer_ref
}).superRefine((wire, ctx) => {
  const present = [
    wire.start_width,
    wire.end_width,
    wire.width_interpolation_mode
  ].filter((v) => v !== void 0).length;
  if (present === 0) return;
  if (present !== 3) {
    ctx.addIssue({
      code: z128.ZodIssueCode.custom,
      message: "Wire taper requires start_width, end_width and width_interpolation_mode together"
    });
  }
  if (wire.width !== wire.start_width) {
    ctx.addIssue({
      code: z128.ZodIssueCode.custom,
      path: ["start_width"],
      message: "start_width must equal width"
    });
  }
  if (!Number.isFinite(wire.x) || !Number.isFinite(wire.y)) {
    ctx.addIssue({
      code: z128.ZodIssueCode.custom,
      message: "Tapered wire coordinates must be finite"
    });
  }
});
var pcb_trace_route_point_via = z128.object({
  route_type: z128.literal("via"),
  x: distance,
  y: distance,
  copper_pour_id: z128.string().optional(),
  is_inside_copper_pour: z128.boolean().optional(),
  hole_diameter: distance.optional(),
  outer_diameter: distance.optional(),
  tented_on_top: z128.boolean().optional(),
  tented_on_bottom: z128.boolean().optional(),
  from_layer: layer_ref,
  to_layer: layer_ref
});
var pcb_trace_route_point_through_pad = z128.object({
  route_type: z128.literal("through_pad"),
  start: point,
  end: point,
  width: distance,
  start_layer: layer_ref,
  end_layer: layer_ref,
  pcb_smtpad_id: z128.string().optional(),
  pcb_plated_hole_id: z128.string().optional()
});
var pcb_trace_route_point = z128.union([
  pcb_trace_route_point_wire,
  pcb_trace_route_point_via,
  pcb_trace_route_point_through_pad
]);
var pcb_trace = z128.object({
  type: z128.literal("pcb_trace"),
  source_trace_id: z128.string().optional(),
  pcb_component_id: z128.string().optional(),
  pcb_trace_id: getZodPrefixedIdWithDefault("pcb_trace"),
  pcb_group_id: z128.string().optional(),
  pcb_panel_id: z128.string().optional(),
  subcircuit_id: z128.string().optional(),
  route_thickness_mode: z128.enum(["constant", "interpolated"]).optional(),
  route_order_index: z128.number().optional(),
  should_round_corners: z128.boolean().optional(),
  trace_length: z128.number().optional(),
  is_antenna_trace: z128.boolean().optional(),
  highlight_color: z128.string().optional(),
  route: z128.array(pcb_trace_route_point).superRefine((route, ctx) => {
    for (const [i, wire] of route.entries()) {
      if (wire.route_type !== "wire" || wire.width_interpolation_mode === void 0)
        continue;
      const next = route[i + 1];
      const end = next?.route_type === "through_pad" ? next.start : next;
      const layer = next?.route_type === "wire" ? next.layer : next?.route_type === "via" ? next.from_layer : next?.start_layer;
      const length4 = end ? Math.hypot(end.x - wire.x, end.y - wire.y) : NaN;
      if (!Number.isFinite(length4) || length4 <= 0 || layer !== wire.layer) {
        ctx.addIssue({
          code: z128.ZodIssueCode.custom,
          path: [i],
          message: "Tapered wire must lead to a distinct finite next point on the same layer"
        });
      }
    }
  })
}).describe("Defines a trace on the PCB");
expectTypesMatch(true);
expectTypesMatch(true);

// src/pcb/pcb_trace_warning.ts
import { z as z129 } from "zod";
var pcb_trace_warning = z129.object({
  type: z129.literal("pcb_trace_warning"),
  pcb_trace_warning_id: getZodPrefixedIdWithDefault("pcb_trace_warning"),
  warning_type: z129.literal("pcb_trace_warning").default("pcb_trace_warning"),
  message: z129.string(),
  center: point.optional(),
  pcb_trace_id: z129.string(),
  source_trace_id: z129.string(),
  pcb_component_ids: z129.array(z129.string()),
  pcb_port_ids: z129.array(z129.string()),
  subcircuit_id: z129.string().optional()
}).describe("Defines a trace warning on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_trace_style_warning.ts
import { z as z130 } from "zod";
var pcb_trace_style_warning = z130.object({
  type: z130.literal("pcb_trace_style_warning"),
  pcb_trace_style_warning_id: getZodPrefixedIdWithDefault(
    "pcb_trace_style_warning"
  ),
  warning_type: z130.literal("pcb_trace_style_warning").default("pcb_trace_style_warning"),
  message: z130.string(),
  styling_issue_type: z130.literal("long_segment_at_odd_angle"),
  pcb_trace_id: z130.string(),
  source_trace_id: z130.string().optional(),
  subcircuit_id: z130.string().optional(),
  layer: layer_ref,
  start_route_index: z130.number().int().nonnegative(),
  end_route_index: z130.number().int().nonnegative(),
  segment_start: point,
  segment_end: point,
  center: point,
  segment_length: distance,
  minimum_segment_length: distance,
  angle_degrees: z130.number().min(0).lt(360),
  nearest_allowed_angle_degrees: z130.number().min(0).lt(360).multipleOf(45),
  angle_deviation_degrees: z130.number().min(0).max(22.5),
  angle_tolerance_degrees: z130.number().min(0).lt(22.5)
}).describe(
  "Warning for a long PCB trace segment whose direction deviates from a multiple of 45 degrees"
);
expectTypesMatch(true);

// src/pcb/pcb_copper_pour_isolated_warning.ts
import { z as z131 } from "zod";
var pcb_copper_pour_isolated_warning = z131.object({
  type: z131.literal("pcb_copper_pour_isolated_warning"),
  pcb_copper_pour_isolated_warning_id: getZodPrefixedIdWithDefault(
    "pcb_copper_pour_isolated_warning"
  ),
  warning_type: z131.literal("pcb_copper_pour_isolated_warning").default("pcb_copper_pour_isolated_warning"),
  message: z131.string(),
  pcb_copper_pour_id: z131.string(),
  source_net_id: z131.string().optional(),
  subcircuit_id: z131.string().optional(),
  layer: layer_ref,
  center: point
}).describe(
  "Warning for an isolated PCB copper pour without a same-net pad or via connection"
);
expectTypesMatch(true);

// src/pcb/pcb_trace_too_long_error.ts
import { z as z132 } from "zod";
var pcb_trace_too_long_error = z132.object({
  type: z132.literal("pcb_trace_too_long_error"),
  pcb_trace_too_long_error_id: getZodPrefixedIdWithDefault(
    "pcb_trace_too_long_error"
  ),
  error_type: z132.literal("pcb_trace_too_long_error").default("pcb_trace_too_long_error"),
  message: z132.string(),
  pcb_trace_id: z132.string(),
  source_net_id: z132.string().optional(),
  source_trace_id: z132.string().optional(),
  actual_trace_length: distance,
  maximum_trace_length: distance,
  subcircuit_id: z132.string().optional()
}).describe(
  "Error emitted when a PCB trace is longer than its maximum allowed length"
);
expectTypesMatch(true);

// src/pcb/pcb_bus_length_skew_error.ts
import { z as z133 } from "zod";
var pcb_bus_length_skew_error = base_circuit_json_error.extend({
  type: z133.literal("pcb_bus_length_skew_error"),
  pcb_bus_length_skew_error_id: getZodPrefixedIdWithDefault(
    "pcb_bus_length_skew_error"
  ),
  error_type: z133.literal("pcb_bus_length_skew_error").default("pcb_bus_length_skew_error"),
  source_bus_id: z133.string(),
  source_trace_ids: z133.array(z133.string()),
  pcb_trace_ids: z133.array(z133.string()),
  actual_length_skew: z133.number().nonnegative().finite(),
  maximum_length_skew: z133.number().nonnegative().finite(),
  subcircuit_id: z133.string().optional()
});
expectTypesMatch(true);

// src/pcb/pcb_differential_pair_phase_skew.ts
import { z as z134 } from "zod";
var pcb_differential_pair_phase_skew_segment = z134.object({
  start: point,
  end: point,
  layer: layer_ref,
  width: z134.number().positive().finite(),
  start_length_difference_mm: z134.number().finite(),
  end_length_difference_mm: z134.number().finite()
}).refine(
  ({ start, end }) => [start.x, start.y, end.x, end.y].every(Number.isFinite),
  "Segment endpoints must be finite"
).refine(
  (segment) => segment.start.x !== segment.end.x || segment.start.y !== segment.end.y,
  "Segment start and end must differ"
).refine(
  (segment) => segment.start_length_difference_mm * segment.end_length_difference_mm >= 0,
  "start_length_difference_mm and end_length_difference_mm must not be one positive and one negative"
);
var pcb_differential_pair_phase_skew_trace = z134.object({
  pcb_trace_id: z134.string().trim().min(1),
  segments: z134.array(pcb_differential_pair_phase_skew_segment).min(1)
});
var pcb_differential_pair_phase_skew = z134.object({
  type: z134.literal("pcb_differential_pair_phase_skew"),
  pcb_differential_pair_phase_skew_id: getZodPrefixedIdWithDefault(
    "pcb_differential_pair_phase_skew"
  ),
  source_bus_id: z134.string().trim().min(1),
  positive_trace: pcb_differential_pair_phase_skew_trace,
  negative_trace: pcb_differential_pair_phase_skew_trace,
  subcircuit_id: z134.string().optional()
}).refine(
  (skew) => skew.positive_trace.pcb_trace_id !== skew.negative_trace.pcb_trace_id,
  "Positive and negative traces must be different pcb_traces"
).describe(
  "How far ahead or behind each trace of a differential pair is, in mm, at each point where the two traces run side by side."
);
expectTypesMatch(true);

// src/pcb/pcb_trace_too_long_warning.ts
import { z as z135 } from "zod";
var pcb_trace_too_long_warning = z135.object({
  type: z135.literal("pcb_trace_too_long_warning"),
  pcb_trace_too_long_warning_id: getZodPrefixedIdWithDefault(
    "pcb_trace_too_long_warning"
  ),
  warning_type: z135.literal("pcb_trace_too_long_warning").default("pcb_trace_too_long_warning"),
  message: z135.string(),
  pcb_trace_id: z135.string(),
  source_net_id: z135.string().optional(),
  source_trace_id: z135.string().optional(),
  actual_trace_length: distance,
  maximum_trace_length: distance,
  subcircuit_id: z135.string().optional()
}).describe(
  "Warning emitted when a PCB trace is longer than its maximum allowed length"
);
expectTypesMatch(true);

// src/pcb/pcb_trace_too_many_vias_warning.ts
import { z as z136 } from "zod";
var pcb_trace_too_many_vias_warning = z136.object({
  type: z136.literal("pcb_trace_too_many_vias_warning"),
  pcb_trace_too_many_vias_warning_id: getZodPrefixedIdWithDefault(
    "pcb_trace_too_many_vias_warning"
  ),
  warning_type: z136.literal("pcb_trace_too_many_vias_warning").default("pcb_trace_too_many_vias_warning"),
  message: z136.string(),
  pcb_trace_id: z136.string(),
  source_net_id: z136.string().optional(),
  source_trace_id: z136.string().optional(),
  actual_via_count: z136.number().int().nonnegative(),
  maximum_via_count: z136.number().int().nonnegative(),
  subcircuit_id: z136.string().optional()
}).describe(
  "Warning emitted when a PCB trace has more vias than its maximum allowed count"
);
expectTypesMatch(true);

// src/pcb/pcb_bus_routing_constraint_error.ts
import { z as z137 } from "zod";
var error_base = base_circuit_json_error.extend({
  type: z137.literal("pcb_bus_routing_constraint_error"),
  pcb_bus_routing_constraint_error_id: getZodPrefixedIdWithDefault(
    "pcb_bus_routing_constraint_error"
  ),
  error_type: z137.literal("pcb_bus_routing_constraint_error").default("pcb_bus_routing_constraint_error"),
  source_bus_id: z137.string(),
  source_trace_ids: z137.array(z137.string()).min(1),
  pcb_trace_ids: z137.array(z137.string()),
  subcircuit_id: z137.string().optional()
});
var pcb_bus_routing_constraint_error = z137.discriminatedUnion("routing_rule", [
  error_base.extend({
    routing_rule: z137.literal("length_skew"),
    actual_length_skew: z137.number().nonnegative().finite(),
    maximum_length_skew: z137.number().nonnegative().finite()
  }),
  error_base.extend({
    routing_rule: z137.literal("min_length"),
    actual_trace_length: z137.number().nonnegative().finite(),
    minimum_trace_length: z137.number().finite()
  }),
  error_base.extend({
    routing_rule: z137.literal("max_length"),
    actual_trace_length: z137.number().nonnegative().finite(),
    maximum_trace_length: z137.number().finite()
  }),
  error_base.extend({
    routing_rule: z137.literal("target_length"),
    actual_trace_length: z137.number().nonnegative().finite(),
    target_trace_length: z137.number().finite(),
    length_tolerance: z137.number().nonnegative().finite()
  }),
  error_base.extend({
    routing_rule: z137.literal("pcb_trace_spacing"),
    other_pcb_trace_id: z137.string(),
    other_source_trace_id: z137.string().optional(),
    actual_centerline_spacing: z137.number().nonnegative().finite(),
    minimum_centerline_spacing: z137.number().positive().finite()
  }),
  error_base.extend({
    routing_rule: z137.literal("pcb_spacing_to_other_signals"),
    other_pcb_trace_id: z137.string(),
    other_source_trace_id: z137.string().optional(),
    actual_centerline_spacing: z137.number().nonnegative().finite(),
    minimum_centerline_spacing: z137.number().positive().finite()
  }),
  error_base.extend({
    routing_rule: z137.literal("impedance_target"),
    target_impedance: z137.number().positive().finite(),
    minimum_impedance: z137.number().positive().finite().optional(),
    maximum_impedance: z137.number().positive().finite().optional()
  })
]).superRefine((error, ctx) => {
  if (error.routing_rule !== "impedance_target") return;
  if (error.minimum_impedance === void 0 && error.maximum_impedance === void 0)
    ctx.addIssue({
      code: z137.ZodIssueCode.custom,
      path: ["minimum_impedance"],
      message: "Provide an impedance bound"
    });
  if (error.minimum_impedance !== void 0 && error.maximum_impedance !== void 0 && error.minimum_impedance > error.maximum_impedance)
    ctx.addIssue({
      code: z137.ZodIssueCode.custom,
      path: ["maximum_impedance"],
      message: "Impedance bounds must be ordered"
    });
}).describe(
  "A declared bus or differential-pair routing constraint is violated."
);
expectTypesMatch(true);

// src/pcb/pcb_bus_routing_constraint_warning.ts
import { z as z138 } from "zod";
var warning_base = z138.object({
  type: z138.literal("pcb_bus_routing_constraint_warning"),
  pcb_bus_routing_constraint_warning_id: getZodPrefixedIdWithDefault(
    "pcb_bus_routing_constraint_warning"
  ),
  warning_type: z138.literal("pcb_bus_routing_constraint_warning").default("pcb_bus_routing_constraint_warning"),
  source_bus_id: z138.string(),
  source_trace_ids: z138.array(z138.string()).min(1),
  pcb_trace_ids: z138.array(z138.string()),
  message: z138.string(),
  subcircuit_id: z138.string().optional()
}).describe(
  "A declared bus or pair constraint could not be verified; this is not a pass."
);
var pcb_bus_routing_constraint_warning = z138.discriminatedUnion(
  "routing_rule",
  [
    warning_base.extend({ routing_rule: z138.literal("route_geometry") }),
    warning_base.extend({ routing_rule: z138.literal("reference_geometry") }),
    warning_base.extend({ routing_rule: z138.literal("spacing_geometry") }),
    warning_base.extend({ routing_rule: z138.literal("target_length") }),
    warning_base.extend({ routing_rule: z138.literal("physical_impedance") })
  ]
);
expectTypesMatch(true);

// src/pcb/pcb_trace_error.ts
import { z as z139 } from "zod";
var pcb_trace_error = base_circuit_json_error.extend({
  type: z139.literal("pcb_trace_error"),
  pcb_trace_error_id: getZodPrefixedIdWithDefault("pcb_trace_error"),
  error_type: z139.literal("pcb_trace_error").default("pcb_trace_error"),
  center: point.optional(),
  pcb_trace_id: z139.string(),
  source_trace_id: z139.string(),
  pcb_component_ids: z139.array(z139.string()),
  pcb_port_ids: z139.array(z139.string()),
  subcircuit_id: z139.string().optional()
}).describe("Defines a trace error on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_trace_missing_error.ts
import { z as z140 } from "zod";
var pcb_trace_missing_error = base_circuit_json_error.extend({
  type: z140.literal("pcb_trace_missing_error"),
  pcb_trace_missing_error_id: getZodPrefixedIdWithDefault(
    "pcb_trace_missing_error"
  ),
  error_type: z140.literal("pcb_trace_missing_error").default("pcb_trace_missing_error"),
  center: point.optional(),
  source_trace_id: z140.string(),
  pcb_component_ids: z140.array(z140.string()),
  pcb_port_ids: z140.array(z140.string()),
  subcircuit_id: z140.string().optional()
}).describe(
  "Defines an error when a source trace has no corresponding PCB trace"
);
expectTypesMatch(true);

// src/pcb/pcb_port_not_matched_error.ts
import { z as z141 } from "zod";
var pcb_port_not_matched_error = base_circuit_json_error.extend({
  type: z141.literal("pcb_port_not_matched_error"),
  pcb_error_id: getZodPrefixedIdWithDefault("pcb_error"),
  error_type: z141.literal("pcb_port_not_matched_error").default("pcb_port_not_matched_error"),
  pcb_component_ids: z141.array(z141.string()),
  subcircuit_id: z141.string().optional()
}).describe("Defines a trace error on the PCB where a port is not matched");
expectTypesMatch(true);

// src/pcb/pcb_port_not_connected_error.ts
import { z as z142 } from "zod";
var pcb_port_not_connected_error = base_circuit_json_error.extend({
  type: z142.literal("pcb_port_not_connected_error"),
  pcb_port_not_connected_error_id: getZodPrefixedIdWithDefault(
    "pcb_port_not_connected_error"
  ),
  error_type: z142.literal("pcb_port_not_connected_error").default("pcb_port_not_connected_error"),
  pcb_port_ids: z142.array(z142.string()),
  pcb_component_ids: z142.array(z142.string()),
  subcircuit_id: z142.string().optional()
}).describe("Defines an error when a pcb port is not connected to any trace");
expectTypesMatch(
  true
);

// src/pcb/pcb_net.ts
import { z as z143 } from "zod";
var pcb_net = z143.object({
  type: z143.literal("pcb_net"),
  pcb_net_id: getZodPrefixedIdWithDefault("pcb_net"),
  source_net_id: z143.string().optional(),
  highlight_color: z143.string().optional()
}).describe("Defines a net on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_via.ts
import { z as z144 } from "zod";
var pcb_via = z144.object({
  type: z144.literal("pcb_via"),
  pcb_via_id: getZodPrefixedIdWithDefault("pcb_via"),
  pcb_group_id: z144.string().optional(),
  pcb_panel_id: z144.string().optional(),
  subcircuit_id: z144.string().optional(),
  subcircuit_connectivity_map_key: z144.string().optional(),
  x: distance,
  y: distance,
  outer_diameter: distance.prefault("0.6mm"),
  hole_diameter: distance.prefault("0.25mm"),
  topmost_drill_layer: layer_ref.optional(),
  bottommost_drill_layer: layer_ref.optional(),
  through_hole: z144.boolean().optional(),
  /** @deprecated */
  from_layer: layer_ref.optional(),
  /** @deprecated */
  to_layer: layer_ref.optional(),
  layers: z144.array(layer_ref),
  /** PCB ports belonging to this via, including layer ports and aliases. */
  pcb_port_ids: z144.array(z144.string()).optional(),
  pcb_trace_id: z144.string().optional(),
  source_trace_id: z144.string().optional(),
  source_net_id: z144.string().min(1).optional(),
  net_is_assignable: z144.boolean().optional(),
  net_assigned: z144.boolean().optional(),
  /** @deprecated Use tented_on_top and tented_on_bottom instead. */
  is_tented: z144.boolean().optional(),
  tented_on_top: z144.boolean().optional(),
  tented_on_bottom: z144.boolean().optional()
}).transform(({ is_tented, ...via }) => {
  if (is_tented !== void 0) {
    via.tented_on_top ??= is_tented;
    via.tented_on_bottom ??= is_tented;
  }
  return via;
}).describe("Defines a via on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_board.ts
import { z as z145 } from "zod";
var pcb_board = z145.object({
  type: z145.literal("pcb_board"),
  pcb_board_id: getZodPrefixedIdWithDefault("pcb_board"),
  pcb_panel_id: z145.string().optional(),
  carrier_pcb_board_id: z145.string().optional(),
  is_subcircuit: z145.boolean().optional(),
  subcircuit_id: z145.string().optional(),
  is_mounted_to_carrier_board: z145.boolean().optional(),
  is_via_in_pad_allowed: z145.boolean().optional(),
  default_via_tented_on_top: z145.boolean().optional(),
  default_via_tented_on_bottom: z145.boolean().optional(),
  default_via_plugged: z145.boolean().optional(),
  default_nominal_trace_width: length.optional().describe(
    "Preferred trace width in mm for connections without an explicit width."
  ),
  width: length.optional(),
  height: length.optional(),
  center: point,
  display_offset_x: z145.string().optional().describe(
    "How to display the x offset for this board, usually corresponding with how the user specified it"
  ),
  display_offset_y: z145.string().optional().describe(
    "How to display the y offset for this board, usually corresponding with how the user specified it"
  ),
  thickness: length.optional().default(1.4),
  num_layers: z145.number().optional().default(4),
  allow_blind_and_buried_vias: z145.boolean().optional().describe(
    "Whether autorouters may generate blind and buried vias. False restricts newly generated vias to the full board stack."
  ),
  outline: z145.array(point).optional(),
  shape: z145.enum(["rect", "polygon"]).optional(),
  material: z145.enum(["fr4", "fr1", "flex"]).default("fr4"),
  solder_mask_color: z145.string().optional(),
  silkscreen_color: z145.string().optional(),
  anchor_position: point.optional(),
  anchor_alignment: ninePointAnchor.optional(),
  position_mode: z145.enum(["relative_to_panel_anchor", "none"]).optional()
}).merge(manufacturing_drc_properties).describe("Defines the board outline of the PCB");
expectTypesMatch(true);

// src/pcb/pcb_stackup.ts
import { z as z146 } from "zod";
var positive_length = length.pipe(z146.number().finite().positive());
var nonnegative_length = length.pipe(z146.number().finite().nonnegative());
var positive_number = z146.number().finite().positive();
var nonnegative_number = z146.number().finite().nonnegative();
var pcb_stackup_soldermask_layer = z146.object({
  layer_type: z146.literal("soldermask").describe("Soldermask layer"),
  thickness: positive_length.optional().describe("Soldermask thickness in mm, omitted when unknown"),
  relative_permittivity: positive_number.optional().describe("Soldermask relative permittivity")
});
expectTypesMatch(true);
var pcb_stackup_copper_layer = z146.object({
  layer_type: z146.literal("copper").describe("Copper layer"),
  layer: layer_ref.describe("PCB copper layer, such as top, inner1 or bottom"),
  thickness: positive_length.describe("Copper thickness in mm"),
  electrical_conductivity_s_per_m: positive_number.optional().describe(
    "Electrical conductivity in S/m, consumers may assume 5.8e7 (annealed copper) when omitted"
  ),
  rms_surface_roughness: nonnegative_length.optional().describe("RMS copper surface roughness in mm")
});
expectTypesMatch(true);
var pcb_stackup_dielectric_layer = z146.object({
  layer_type: z146.literal("dielectric").describe("Dielectric layer"),
  dielectric_type: z146.enum(["core", "prepreg"]).optional().describe("Core or prepreg construction"),
  material_name: z146.string().optional().describe("Fabricator material name, such as FR-4 or 7628"),
  thickness: positive_length.describe("Dielectric thickness in mm"),
  relative_permittivity: positive_number.optional().describe("Dielectric relative permittivity, Dk"),
  loss_tangent: nonnegative_number.optional().describe("Dielectric loss tangent, Df"),
  dielectric_properties_frequency_hz: positive_number.optional().describe(
    "Frequency in Hz at which relative_permittivity and loss_tangent were measured"
  )
});
expectTypesMatch(true);
var pcb_stackup_layer = z146.discriminatedUnion("layer_type", [
  pcb_stackup_soldermask_layer,
  pcb_stackup_copper_layer,
  pcb_stackup_dielectric_layer
]);
expectTypesMatch(true);
var pcb_stackup = z146.object({
  type: z146.literal("pcb_stackup"),
  pcb_stackup_id: getZodPrefixedIdWithDefault("pcb_stackup"),
  pcb_board_id: z146.string().describe("Board described by this stackup"),
  subcircuit_id: z146.string().optional(),
  plated_hole_copper_thickness: positive_length.optional().describe("Copper thickness of plated hole and via barrel walls in mm"),
  layers: z146.array(pcb_stackup_layer).min(1).describe("Physical layers ordered from top to bottom")
}).describe("Physical layer construction and material data for a PCB board");
expectTypesMatch(true);

// src/pcb/pcb_bend.ts
import { z as z147 } from "zod";
var finite_point = point.extend({
  x: length.pipe(z147.number().finite()),
  y: length.pipe(z147.number().finite())
});
var pcb_bend = z147.object({
  type: z147.literal("pcb_bend"),
  pcb_bend_id: getZodPrefixedIdWithDefault("pcb_bend"),
  pcb_board_id: z147.string(),
  pcb_group_id: z147.string().optional(),
  subcircuit_id: z147.string().optional(),
  name: z147.string().optional(),
  start: finite_point,
  end: finite_point,
  bend_angle: rotation.pipe(z147.number().finite()),
  bend_radius: length.pipe(z147.number().finite().positive()),
  bend_side: z147.enum(["left", "right"])
}).refine(({ start, end }) => start.x !== end.x || start.y !== end.y, {
  message: "Bend centerline endpoints must be distinct",
  path: ["end"]
}).describe(
  "Defines a finite-radius bend on a flat PCB for runtime CAD folding"
);
expectTypesMatch(true);

// src/pcb/pcb_stiffener.ts
import { z as z148 } from "zod";
var positive_length2 = length.pipe(z148.number().finite().positive());
var finite_point2 = point.extend({
  x: length.pipe(z148.number().finite()),
  y: length.pipe(z148.number().finite())
});
var pcb_stiffener_base = z148.object({
  type: z148.literal("pcb_stiffener"),
  pcb_stiffener_id: getZodPrefixedIdWithDefault("pcb_stiffener"),
  pcb_board_id: z148.string(),
  pcb_group_id: z148.string().optional(),
  subcircuit_id: z148.string().optional(),
  name: z148.string().optional(),
  layer: z148.enum(["top", "bottom"]),
  material: z148.enum(["fr4", "polyimide", "stainless_steel", "aluminum"]),
  thickness: positive_length2,
  adhesive_thickness: length.pipe(z148.number().finite().nonnegative()).optional()
});
var pcb_stiffener_rect = pcb_stiffener_base.extend({
  shape: z148.literal("rect"),
  center: finite_point2,
  rotation: rotation.pipe(z148.number().finite()).optional(),
  width: positive_length2,
  height: positive_length2,
  outline: z148.never().optional()
});
expectTypesMatch(true);
var pcb_stiffener_polygon = pcb_stiffener_base.extend({
  shape: z148.literal("polygon"),
  outline: z148.array(finite_point2).min(3).refine((points) => {
    const twice_area = points.reduce((sum, p, i) => {
      const next = points[(i + 1) % points.length];
      return sum + p.x * next.y - next.x * p.y;
    }, 0);
    return Number.isFinite(twice_area) && twice_area !== 0;
  }, "Stiffener outline must enclose a nonzero area"),
  center: z148.never().optional(),
  rotation: z148.never().optional(),
  width: z148.never().optional(),
  height: z148.never().optional()
});
expectTypesMatch(
  true
);
var pcb_stiffener = z148.discriminatedUnion("shape", [pcb_stiffener_rect, pcb_stiffener_polygon]).describe(
  "Defines bonded mechanical PCB reinforcement without adding copper layers"
);
expectTypesMatch(true);

// src/pcb/pcb_panel.ts
import { z as z149 } from "zod";
var pcb_panel = z149.object({
  type: z149.literal("pcb_panel"),
  pcb_panel_id: getZodPrefixedIdWithDefault("pcb_panel"),
  width: length,
  height: length,
  center: point,
  thickness: length.optional().default(1.4),
  covered_with_solder_mask: z149.boolean().optional().default(true)
}).describe("Defines a PCB panel that can contain multiple boards");
expectTypesMatch(true);

// src/pcb/pcb_placement_error.ts
import { z as z150 } from "zod";
var pcb_placement_error = base_circuit_json_error.extend({
  type: z150.literal("pcb_placement_error"),
  pcb_placement_error_id: getZodPrefixedIdWithDefault("pcb_placement_error"),
  error_type: z150.literal("pcb_placement_error").default("pcb_placement_error"),
  subcircuit_id: z150.string().optional()
}).describe("Defines a placement error on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_packing_error.ts
import { z as z151 } from "zod";
var pcb_packing_error = base_circuit_json_error.extend({
  type: z151.literal("pcb_packing_error"),
  pcb_packing_error_id: getZodPrefixedIdWithDefault("pcb_packing_error"),
  error_type: z151.literal("pcb_packing_error").default("pcb_packing_error"),
  pcb_group_id: z151.string().optional(),
  subcircuit_id: z151.string().optional()
}).describe("Defines a failure to pack PCB components within layout bounds");
expectTypesMatch(true);

// src/pcb/pcb_panelization_placement_error.ts
import { z as z152 } from "zod";
var pcb_panelization_placement_error = base_circuit_json_error.extend({
  type: z152.literal("pcb_panelization_placement_error"),
  pcb_panelization_placement_error_id: getZodPrefixedIdWithDefault(
    "pcb_panelization_placement_error"
  ),
  error_type: z152.literal("pcb_panelization_placement_error").default("pcb_panelization_placement_error"),
  pcb_panel_id: z152.string().optional(),
  pcb_board_id: z152.string().optional(),
  subcircuit_id: z152.string().optional()
}).describe("Defines a panelization placement error on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_trace_hint.ts
import { z as z153 } from "zod";
var pcb_trace_hint = z153.object({
  type: z153.literal("pcb_trace_hint"),
  pcb_trace_hint_id: getZodPrefixedIdWithDefault("pcb_trace_hint"),
  pcb_port_id: z153.string(),
  pcb_component_id: z153.string(),
  route: z153.array(route_hint_point),
  subcircuit_id: z153.string().optional()
}).describe("A hint that can be used during generation of a PCB trace");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_line.ts
import { z as z154 } from "zod";
var pcb_silkscreen_line = z154.object({
  type: z154.literal("pcb_silkscreen_line"),
  pcb_silkscreen_line_id: getZodPrefixedIdWithDefault("pcb_silkscreen_line"),
  pcb_component_id: z154.string(),
  pcb_group_id: z154.string().optional(),
  subcircuit_id: z154.string().optional(),
  stroke_width: distance.prefault("0.1mm"),
  x1: distance,
  y1: distance,
  x2: distance,
  y2: distance,
  layer: visible_layer
}).describe("Defines a silkscreen line on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_path.ts
import { z as z155 } from "zod";
var pcb_silkscreen_path = z155.object({
  type: z155.literal("pcb_silkscreen_path"),
  pcb_silkscreen_path_id: getZodPrefixedIdWithDefault("pcb_silkscreen_path"),
  pcb_component_id: z155.string(),
  pcb_group_id: z155.string().optional(),
  subcircuit_id: z155.string().optional(),
  layer: visible_layer,
  route: z155.array(point),
  stroke_width: length
}).describe("Defines a silkscreen path on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_text.ts
import { z as z156 } from "zod";
var pcb_silkscreen_text = z156.object({
  type: z156.literal("pcb_silkscreen_text"),
  pcb_silkscreen_text_id: getZodPrefixedIdWithDefault("pcb_silkscreen_text"),
  pcb_group_id: z156.string().optional(),
  subcircuit_id: z156.string().optional(),
  font: z156.literal("tscircuit2024").default("tscircuit2024"),
  font_size: distance.prefault("0.2mm"),
  pcb_component_id: z156.string().optional().describe("Owning component, omitted for board- or group-level text"),
  text: z156.string(),
  is_knockout: z156.boolean().optional(),
  knockout_padding: z156.object({
    left: length,
    top: length,
    bottom: length,
    right: length
  }).optional(),
  ccw_rotation: z156.number().optional(),
  layer: layer_ref,
  is_mirrored: z156.boolean().optional(),
  anchor_position: point.default({ x: 0, y: 0 }),
  anchor_alignment: ninePointAnchor.default("center")
}).describe("Defines silkscreen text on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_copper_text.ts
import { z as z157 } from "zod";
var pcb_copper_text = z157.object({
  type: z157.literal("pcb_copper_text"),
  pcb_copper_text_id: getZodPrefixedIdWithDefault("pcb_copper_text"),
  pcb_group_id: z157.string().optional(),
  subcircuit_id: z157.string().optional(),
  font: z157.literal("tscircuit2024").default("tscircuit2024"),
  font_size: distance.prefault("0.2mm"),
  pcb_component_id: z157.string(),
  text: z157.string(),
  is_knockout: z157.boolean().optional(),
  knockout_padding: z157.object({
    left: length,
    top: length,
    bottom: length,
    right: length
  }).optional(),
  ccw_rotation: z157.number().optional(),
  layer: layer_ref,
  is_mirrored: z157.boolean().optional(),
  anchor_position: point.default({ x: 0, y: 0 }),
  anchor_alignment: ninePointAnchor.default("center")
}).describe("Defines copper text on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_rect.ts
import { z as z158 } from "zod";
var pcb_silkscreen_rect = z158.object({
  type: z158.literal("pcb_silkscreen_rect"),
  pcb_silkscreen_rect_id: getZodPrefixedIdWithDefault("pcb_silkscreen_rect"),
  pcb_component_id: z158.string(),
  pcb_group_id: z158.string().optional(),
  subcircuit_id: z158.string().optional(),
  center: point,
  width: length,
  height: length,
  layer: layer_ref,
  stroke_width: length.prefault("1mm"),
  corner_radius: length.optional(),
  is_filled: z158.boolean().optional(),
  has_stroke: z158.boolean().optional(),
  is_stroke_dashed: z158.boolean().optional(),
  ccw_rotation: z158.number().optional()
}).describe("Defines a silkscreen rect on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_circle.ts
import { z as z159 } from "zod";
var pcb_silkscreen_circle = z159.object({
  type: z159.literal("pcb_silkscreen_circle"),
  pcb_silkscreen_circle_id: getZodPrefixedIdWithDefault(
    "pcb_silkscreen_circle"
  ),
  pcb_component_id: z159.string(),
  pcb_group_id: z159.string().optional(),
  subcircuit_id: z159.string().optional(),
  center: point,
  radius: length,
  layer: visible_layer,
  stroke_width: length.prefault("1mm"),
  is_filled: z159.boolean().optional()
}).describe("Defines a silkscreen circle on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_oval.ts
import { z as z160 } from "zod";
var pcb_silkscreen_oval = z160.object({
  type: z160.literal("pcb_silkscreen_oval"),
  pcb_silkscreen_oval_id: getZodPrefixedIdWithDefault("pcb_silkscreen_oval"),
  pcb_component_id: z160.string(),
  pcb_group_id: z160.string().optional(),
  subcircuit_id: z160.string().optional(),
  center: point,
  radius_x: distance,
  radius_y: distance,
  layer: visible_layer,
  ccw_rotation: rotation.optional()
}).describe("Defines a silkscreen oval on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_graphic.ts
import { z as z161 } from "zod";
var pcb_silkscreen_graphic_base = z161.object({
  type: z161.literal("pcb_silkscreen_graphic"),
  pcb_silkscreen_graphic_id: getZodPrefixedIdWithDefault(
    "pcb_silkscreen_graphic"
  ),
  pcb_component_id: z161.string(),
  pcb_group_id: z161.string().optional(),
  subcircuit_id: z161.string().optional(),
  layer: visible_layer,
  image_asset: asset.optional()
});
var pcb_silkscreen_graphic_brep = pcb_silkscreen_graphic_base.extend({
  shape: z161.literal("brep"),
  brep_shape
}).describe("Defines a BRep silkscreen graphic on the PCB");
expectTypesMatch(
  true
);
var pcb_silkscreen_graphic = z161.discriminatedUnion("shape", [pcb_silkscreen_graphic_brep]).describe("Defines a silkscreen graphic on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_silkscreen_pill.ts
import { z as z162 } from "zod";
var pcb_silkscreen_pill = z162.object({
  type: z162.literal("pcb_silkscreen_pill"),
  pcb_silkscreen_pill_id: getZodPrefixedIdWithDefault("pcb_silkscreen_pill"),
  pcb_component_id: z162.string(),
  pcb_group_id: z162.string().optional(),
  subcircuit_id: z162.string().optional(),
  center: point,
  width: length,
  height: length,
  layer: layer_ref,
  ccw_rotation: z162.number().optional()
}).describe("Defines a silkscreen pill on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_fabrication_note_text.ts
import { z as z163 } from "zod";
var pcb_fabrication_note_text = z163.object({
  type: z163.literal("pcb_fabrication_note_text"),
  pcb_fabrication_note_text_id: getZodPrefixedIdWithDefault(
    "pcb_fabrication_note_text"
  ),
  subcircuit_id: z163.string().optional(),
  pcb_group_id: z163.string().optional(),
  font: z163.literal("tscircuit2024").default("tscircuit2024"),
  font_size: distance.prefault("1mm"),
  pcb_component_id: z163.string().optional(),
  pcb_panel_id: z163.string().optional(),
  text: z163.string(),
  ccw_rotation: z163.number().optional(),
  layer: visible_layer,
  anchor_position: point.default({ x: 0, y: 0 }),
  anchor_alignment: z163.enum(["center", "top_left", "top_right", "bottom_left", "bottom_right"]).default("center"),
  color: z163.string().optional()
}).describe(
  "Defines a fabrication note in text on the PCB, useful for leaving notes for assemblers or fabricators"
);
expectTypesMatch(true);

// src/pcb/pcb_fabrication_note_path.ts
import { z as z164 } from "zod";
var pcb_fabrication_note_path = z164.object({
  type: z164.literal("pcb_fabrication_note_path"),
  pcb_fabrication_note_path_id: getZodPrefixedIdWithDefault(
    "pcb_fabrication_note_path"
  ),
  pcb_component_id: z164.string().optional(),
  pcb_panel_id: z164.string().optional(),
  subcircuit_id: z164.string().optional(),
  layer: layer_ref,
  route: z164.array(point),
  stroke_width: length,
  color: z164.string().optional(),
  is_filled: z164.boolean().optional(),
  has_stroke: z164.boolean().optional()
}).describe(
  "Defines a fabrication path on the PCB for fabricators or assemblers"
);
expectTypesMatch(true);

// src/pcb/pcb_fabrication_note_rect.ts
import { z as z165 } from "zod";
var pcb_fabrication_note_rect = z165.object({
  type: z165.literal("pcb_fabrication_note_rect"),
  pcb_fabrication_note_rect_id: getZodPrefixedIdWithDefault(
    "pcb_fabrication_note_rect"
  ),
  pcb_component_id: z165.string(),
  pcb_group_id: z165.string().optional(),
  subcircuit_id: z165.string().optional(),
  center: point,
  width: length,
  height: length,
  layer: visible_layer,
  stroke_width: length.prefault("0.1mm"),
  corner_radius: length.optional(),
  is_filled: z165.boolean().optional(),
  has_stroke: z165.boolean().optional(),
  is_stroke_dashed: z165.boolean().optional(),
  color: z165.string().optional()
}).describe("Defines a fabrication note rectangle on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_fabrication_note_dimension.ts
import { z as z166 } from "zod";
var pcb_fabrication_note_dimension = z166.object({
  type: z166.literal("pcb_fabrication_note_dimension"),
  pcb_fabrication_note_dimension_id: getZodPrefixedIdWithDefault(
    "pcb_fabrication_note_dimension"
  ),
  pcb_component_id: z166.string(),
  pcb_group_id: z166.string().optional(),
  subcircuit_id: z166.string().optional(),
  layer: visible_layer,
  from: point,
  to: point,
  text: z166.string().optional(),
  text_ccw_rotation: z166.number().optional(),
  offset: length.optional(),
  offset_distance: length.optional(),
  offset_direction: z166.object({
    x: z166.number(),
    y: z166.number()
  }).optional(),
  font: z166.literal("tscircuit2024").default("tscircuit2024"),
  font_size: length.prefault("1mm"),
  color: z166.string().optional(),
  arrow_size: length.prefault("1mm")
}).describe("Defines a measurement annotation within PCB fabrication notes");
expectTypesMatch(true);

// src/pcb/pcb_note_text.ts
import { z as z167 } from "zod";
var pcb_note_text = z167.object({
  type: z167.literal("pcb_note_text"),
  pcb_note_text_id: getZodPrefixedIdWithDefault("pcb_note_text"),
  pcb_component_id: z167.string().optional(),
  pcb_group_id: z167.string().optional(),
  subcircuit_id: z167.string().optional(),
  name: z167.string().optional(),
  font: z167.literal("tscircuit2024").default("tscircuit2024"),
  font_size: distance.prefault("1mm"),
  text: z167.string().optional(),
  anchor_position: point.default({ x: 0, y: 0 }),
  anchor_alignment: z167.enum(["center", "top_left", "top_right", "bottom_left", "bottom_right"]).default("center"),
  layer: visible_layer.default("top"),
  is_mirrored_from_top_view: z167.boolean().optional(),
  color: z167.string().optional()
}).describe("Defines a documentation note in text on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_note_rect.ts
import { z as z168 } from "zod";
var pcb_note_rect = z168.object({
  type: z168.literal("pcb_note_rect"),
  pcb_note_rect_id: getZodPrefixedIdWithDefault("pcb_note_rect"),
  pcb_component_id: z168.string().optional(),
  pcb_group_id: z168.string().optional(),
  subcircuit_id: z168.string().optional(),
  name: z168.string().optional(),
  text: z168.string().optional(),
  center: point,
  width: length,
  height: length,
  layer: visible_layer.default("top"),
  stroke_width: length.prefault("0.1mm"),
  corner_radius: length.optional(),
  is_filled: z168.boolean().optional(),
  has_stroke: z168.boolean().optional(),
  is_stroke_dashed: z168.boolean().optional(),
  color: z168.string().optional()
}).describe("Defines a rectangular documentation note on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_note_path.ts
import { z as z169 } from "zod";
var pcb_note_path = z169.object({
  type: z169.literal("pcb_note_path"),
  pcb_note_path_id: getZodPrefixedIdWithDefault("pcb_note_path"),
  pcb_component_id: z169.string().optional(),
  pcb_group_id: z169.string().optional(),
  subcircuit_id: z169.string().optional(),
  name: z169.string().optional(),
  text: z169.string().optional(),
  route: z169.array(point),
  layer: visible_layer.default("top"),
  stroke_width: length.prefault("0.1mm"),
  color: z169.string().optional()
}).describe("Defines a polyline documentation note on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_note_line.ts
import { z as z170 } from "zod";
var pcb_note_line = z170.object({
  type: z170.literal("pcb_note_line"),
  pcb_note_line_id: getZodPrefixedIdWithDefault("pcb_note_line"),
  pcb_component_id: z170.string().optional(),
  pcb_group_id: z170.string().optional(),
  subcircuit_id: z170.string().optional(),
  name: z170.string().optional(),
  text: z170.string().optional(),
  x1: distance,
  y1: distance,
  x2: distance,
  y2: distance,
  layer: visible_layer.default("top"),
  stroke_width: distance.prefault("0.1mm"),
  color: z170.string().optional(),
  is_dashed: z170.boolean().optional()
}).describe("Defines a straight documentation note line on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_note_dimension.ts
import { z as z171 } from "zod";
var pcb_note_dimension = z171.object({
  type: z171.literal("pcb_note_dimension"),
  pcb_note_dimension_id: getZodPrefixedIdWithDefault("pcb_note_dimension"),
  pcb_component_id: z171.string().optional(),
  pcb_group_id: z171.string().optional(),
  subcircuit_id: z171.string().optional(),
  name: z171.string().optional(),
  from: point,
  to: point,
  text: z171.string().optional(),
  text_ccw_rotation: z171.number().optional(),
  offset_distance: length.optional(),
  offset_direction: z171.object({
    x: z171.number(),
    y: z171.number()
  }).optional(),
  font: z171.literal("tscircuit2024").default("tscircuit2024"),
  font_size: length.prefault("1mm"),
  layer: visible_layer.default("top"),
  color: z171.string().optional(),
  arrow_size: length.prefault("1mm")
}).describe("Defines a measurement annotation within PCB documentation notes");
expectTypesMatch(true);

// src/pcb/pcb_footprint_overlap_error.ts
import { z as z172 } from "zod";
var pcb_footprint_overlap_error = base_circuit_json_error.extend({
  type: z172.literal("pcb_footprint_overlap_error"),
  pcb_error_id: getZodPrefixedIdWithDefault("pcb_error"),
  error_type: z172.literal("pcb_footprint_overlap_error").default("pcb_footprint_overlap_error"),
  pcb_smtpad_ids: z172.array(z172.string()).optional(),
  pcb_plated_hole_ids: z172.array(z172.string()).optional(),
  pcb_hole_ids: z172.array(z172.string()).optional(),
  pcb_keepout_ids: z172.array(z172.string()).optional()
}).describe("Error emitted when a pcb footprint overlaps with another element");
expectTypesMatch(
  true
);

// src/pcb/pcb_courtyard_overlap_error.ts
import { z as z173 } from "zod";
var pcb_courtyard_overlap_error = base_circuit_json_error.extend({
  type: z173.literal("pcb_courtyard_overlap_error"),
  pcb_error_id: getZodPrefixedIdWithDefault("pcb_error"),
  error_type: z173.literal("pcb_courtyard_overlap_error").default("pcb_courtyard_overlap_error"),
  pcb_component_ids: z173.tuple([z173.string(), z173.string()])
}).describe(
  "Error emitted when the courtyard (CrtYd) of one PCB component overlaps with the courtyard of another"
);
expectTypesMatch(
  true
);

// src/pcb/pcb_keepout.ts
import { z as z174 } from "zod";
var pcb_keepout_outline = z174.object({
  type: z174.literal("pcb_keepout"),
  shape: z174.literal("outline"),
  pcb_component_id: z174.string().optional(),
  pcb_group_id: z174.string().optional(),
  subcircuit_id: z174.string().optional(),
  outline: z174.array(point).min(2),
  stroke_width: length,
  pcb_keepout_id: z174.string(),
  layers: z174.array(z174.string()),
  description: z174.string().optional(),
  excluded_pcb_component_ids: z174.array(z174.string()).optional(),
  warning_only: z174.boolean().optional(),
  allow_traces: z174.boolean().optional(),
  allow_placements: z174.boolean().optional()
});
var pcb_keepout = z174.object({
  type: z174.literal("pcb_keepout"),
  shape: z174.literal("rect"),
  pcb_component_id: z174.string().optional(),
  pcb_group_id: z174.string().optional(),
  subcircuit_id: z174.string().optional(),
  center: point,
  width: distance,
  height: distance,
  pcb_keepout_id: z174.string(),
  layers: z174.array(z174.string()),
  // Specify layers where the keepout applies
  description: z174.string().optional(),
  // Optional description of the keepout
  excluded_pcb_component_ids: z174.array(z174.string()).optional(),
  warning_only: z174.boolean().optional(),
  allow_traces: z174.boolean().optional(),
  allow_placements: z174.boolean().optional()
}).or(
  z174.object({
    type: z174.literal("pcb_keepout"),
    shape: z174.literal("circle"),
    pcb_component_id: z174.string().optional(),
    pcb_group_id: z174.string().optional(),
    subcircuit_id: z174.string().optional(),
    center: point,
    radius: distance,
    pcb_keepout_id: z174.string(),
    layers: z174.array(z174.string()),
    // Specify layers where the keepout applies
    description: z174.string().optional(),
    // Optional description of the keepout
    excluded_pcb_component_ids: z174.array(z174.string()).optional(),
    warning_only: z174.boolean().optional(),
    allow_traces: z174.boolean().optional(),
    allow_placements: z174.boolean().optional()
  })
).or(pcb_keepout_outline);
expectTypesMatch(true);
expectTypesMatch(true);

// src/pcb/pcb_keepout_overlap_warning.ts
import { z as z175 } from "zod";
var pcb_keepout_overlap_warning = z175.object({
  type: z175.literal("pcb_keepout_overlap_warning"),
  pcb_keepout_overlap_warning_id: getZodPrefixedIdWithDefault(
    "pcb_keepout_overlap_warning"
  ),
  warning_type: z175.literal("pcb_keepout_overlap_warning").default("pcb_keepout_overlap_warning"),
  message: z175.string(),
  pcb_keepout_id: z175.string(),
  pcb_component_ids: z175.array(z175.string()).optional(),
  pcb_trace_ids: z175.array(z175.string()).optional(),
  pcb_smtpad_ids: z175.array(z175.string()).optional(),
  pcb_plated_hole_ids: z175.array(z175.string()).optional(),
  pcb_via_ids: z175.array(z175.string()).optional(),
  center: point.optional(),
  subcircuit_id: z175.string().optional()
}).describe(
  "Warning emitted when copper overlaps a PCB keepout with warning_only enabled"
);
expectTypesMatch(
  true
);

// src/pcb/pcb_cutout.ts
import { z as z176 } from "zod";
var pcb_cutout_base = z176.object({
  type: z176.literal("pcb_cutout"),
  pcb_cutout_id: getZodPrefixedIdWithDefault("pcb_cutout"),
  pcb_component_id: z176.string().optional(),
  pcb_group_id: z176.string().optional(),
  subcircuit_id: z176.string().optional(),
  pcb_board_id: z176.string().optional(),
  pcb_panel_id: z176.string().optional()
});
var pcb_cutout_rect = pcb_cutout_base.extend({
  shape: z176.literal("rect"),
  center: point,
  width: length,
  height: length,
  rotation: rotation.optional(),
  corner_radius: length.optional()
});
expectTypesMatch(true);
var pcb_cutout_circle = pcb_cutout_base.extend({
  shape: z176.literal("circle"),
  center: point,
  radius: length
});
expectTypesMatch(true);
var pcb_cutout_polygon = pcb_cutout_base.extend({
  shape: z176.literal("polygon"),
  points: z176.array(point)
});
expectTypesMatch(true);
var pcb_cutout_path = pcb_cutout_base.extend({
  shape: z176.literal("path"),
  route: z176.array(point),
  slot_width: length,
  slot_length: length.optional(),
  space_between_slots: length.optional(),
  slot_corner_radius: length.optional()
});
expectTypesMatch(true);
var pcb_cutout = z176.discriminatedUnion("shape", [
  pcb_cutout_rect,
  pcb_cutout_circle,
  pcb_cutout_polygon,
  pcb_cutout_path
]).describe("Defines a cutout on the PCB, removing board material.");
expectTypesMatch(true);

// src/pcb/pcb_missing_footprint_error.ts
import { z as z177 } from "zod";
var pcb_missing_footprint_error = base_circuit_json_error.extend({
  type: z177.literal("pcb_missing_footprint_error"),
  pcb_missing_footprint_error_id: getZodPrefixedIdWithDefault(
    "pcb_missing_footprint_error"
  ),
  pcb_group_id: z177.string().optional(),
  subcircuit_id: z177.string().optional(),
  error_type: z177.literal("pcb_missing_footprint_error").default("pcb_missing_footprint_error"),
  source_component_id: z177.string()
}).describe("Defines a missing footprint error on the PCB");
expectTypesMatch(
  true
);

// src/pcb/external_footprint_load_error.ts
import { z as z178 } from "zod";
var external_footprint_load_error = base_circuit_json_error.extend({
  type: z178.literal("external_footprint_load_error"),
  external_footprint_load_error_id: getZodPrefixedIdWithDefault(
    "external_footprint_load_error"
  ),
  pcb_component_id: z178.string(),
  source_component_id: z178.string(),
  pcb_group_id: z178.string().optional(),
  subcircuit_id: z178.string().optional(),
  footprinter_string: z178.string().optional(),
  error_type: z178.literal("external_footprint_load_error").default("external_footprint_load_error")
}).describe("Defines an error when an external footprint fails to load");
expectTypesMatch(true);

// src/pcb/circuit_json_footprint_load_error.ts
import { z as z179 } from "zod";
var circuit_json_footprint_load_error = base_circuit_json_error.extend({
  type: z179.literal("circuit_json_footprint_load_error"),
  circuit_json_footprint_load_error_id: getZodPrefixedIdWithDefault(
    "circuit_json_footprint_load_error"
  ),
  pcb_component_id: z179.string(),
  source_component_id: z179.string(),
  pcb_group_id: z179.string().optional(),
  subcircuit_id: z179.string().optional(),
  error_type: z179.literal("circuit_json_footprint_load_error").default("circuit_json_footprint_load_error"),
  circuit_json: z179.array(z179.any()).optional()
}).describe("Defines an error when a circuit JSON footprint fails to load");
expectTypesMatch(true);

// src/pcb/pcb_group.ts
import { z as z180 } from "zod";
var pcb_group = z180.object({
  type: z180.literal("pcb_group"),
  pcb_group_id: getZodPrefixedIdWithDefault("pcb_group"),
  source_group_id: z180.string(),
  is_subcircuit: z180.boolean().optional(),
  subcircuit_id: z180.string().optional(),
  width: length.optional(),
  height: length.optional(),
  center: point,
  display_offset_x: z180.string().optional().describe(
    "How to display the x offset for this group, usually corresponding with how the user specified it"
  ),
  display_offset_y: z180.string().optional().describe(
    "How to display the y offset for this group, usually corresponding with how the user specified it"
  ),
  outline: z180.array(point).optional(),
  anchor_position: point.optional(),
  anchor_alignment: ninePointAnchor.default("center"),
  position_mode: z180.enum(["packed", "relative_to_group_anchor", "none"]).optional(),
  positioned_relative_to_pcb_group_id: z180.string().optional(),
  positioned_relative_to_pcb_board_id: z180.string().optional(),
  pcb_component_ids: z180.array(z180.string()),
  child_layout_mode: z180.enum(["packed", "none"]).optional(),
  name: z180.string().optional(),
  description: z180.string().optional(),
  layout_mode: z180.string().optional(),
  autorouter_configuration: z180.object({
    trace_clearance: length
  }).optional(),
  autorouter_used_string: z180.string().optional()
}).describe("Defines a group of components on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_autorouting_error.ts
import { z as z181 } from "zod";
var pcb_autorouting_error = base_circuit_json_error.extend({
  type: z181.literal("pcb_autorouting_error"),
  pcb_error_id: getZodPrefixedIdWithDefault("pcb_autorouting_error"),
  error_type: z181.literal("pcb_autorouting_error").default("pcb_autorouting_error"),
  subcircuit_id: z181.string().optional()
}).describe("The autorouting has failed to route a portion of the board");
expectTypesMatch(true);

// src/pcb/pcb_preflight_routing_error.ts
import { z as z182 } from "zod";
var pcb_preflight_routing_error = base_circuit_json_error.extend({
  type: z182.literal("pcb_preflight_routing_error"),
  pcb_preflight_routing_error_id: getZodPrefixedIdWithDefault(
    "pcb_preflight_routing_error"
  ),
  error_type: z182.literal("pcb_preflight_routing_error").default("pcb_preflight_routing_error"),
  error_code: z182.string(),
  subcircuit_id: z182.string().optional(),
  pcb_group_id: z182.string().optional(),
  routing_phase_index: z182.number().int().optional(),
  phase_name: z182.string().optional(),
  source_trace_ids: z182.array(z182.string()).optional(),
  pcb_component_ids: z182.array(z182.string()).optional(),
  pcb_port_ids: z182.array(z182.string()).optional(),
  related_error_ids: z182.array(z182.string()).optional(),
  measurements: z182.record(z182.string(), z182.number().finite()).optional()
});
expectTypesMatch(true);

// src/pcb/pcb_manual_edit_conflict_warning.ts
import { z as z183 } from "zod";
var pcb_manual_edit_conflict_warning = z183.object({
  type: z183.literal("pcb_manual_edit_conflict_warning"),
  pcb_manual_edit_conflict_warning_id: getZodPrefixedIdWithDefault(
    "pcb_manual_edit_conflict_warning"
  ),
  warning_type: z183.literal("pcb_manual_edit_conflict_warning").default("pcb_manual_edit_conflict_warning"),
  message: z183.string(),
  pcb_component_id: z183.string(),
  pcb_group_id: z183.string().optional(),
  subcircuit_id: z183.string().optional(),
  source_component_id: z183.string()
}).describe(
  "Warning emitted when a component has both manual placement and explicit pcbX/pcbY coordinates"
);
expectTypesMatch(true);

// src/pcb/pcb_connector_not_in_accessible_orientation_warning.ts
import { z as z184 } from "zod";
var connectorOrientationDirection = z184.enum(["x-", "x+", "y+", "y-"]);
var pcb_connector_not_in_accessible_orientation_warning = z184.object({
  type: z184.literal("pcb_connector_not_in_accessible_orientation_warning"),
  pcb_connector_not_in_accessible_orientation_warning_id: getZodPrefixedIdWithDefault(
    "pcb_connector_not_in_accessible_orientation_warning"
  ),
  warning_type: z184.literal("pcb_connector_not_in_accessible_orientation_warning").default("pcb_connector_not_in_accessible_orientation_warning"),
  message: z184.string(),
  pcb_component_id: z184.string(),
  source_component_id: z184.string().optional(),
  pcb_board_id: z184.string().optional(),
  facing_direction: connectorOrientationDirection,
  recommended_facing_direction: connectorOrientationDirection,
  subcircuit_id: z184.string().optional()
}).describe(
  "Warning emitted when a connector PCB component is facing inward toward the board and should be reoriented to an outward-facing direction"
);
expectTypesMatch(true);

// src/pcb/pcb_component_missing_courtyard_warning.ts
import { z as z185 } from "zod";
var pcb_component_missing_courtyard_warning = z185.object({
  type: z185.literal("pcb_component_missing_courtyard_warning"),
  pcb_component_missing_courtyard_warning_id: getZodPrefixedIdWithDefault(
    "pcb_component_missing_courtyard_warning"
  ),
  warning_type: z185.literal("pcb_component_missing_courtyard_warning").default("pcb_component_missing_courtyard_warning"),
  message: z185.string(),
  pcb_component_id: z185.string(),
  source_component_id: z185.string().optional(),
  subcircuit_id: z185.string().optional()
}).describe("Warning emitted when a PCB component has no courtyard geometry");
expectTypesMatch(true);

// src/pcb/supplier_footprint_mismatch_warning.ts
import { z as z186 } from "zod";
var supplier_footprint_mismatch_warning = z186.object({
  type: z186.literal("supplier_footprint_mismatch_warning"),
  supplier_footprint_mismatch_warning_id: getZodPrefixedIdWithDefault(
    "supplier_footprint_mismatch_warning"
  ),
  warning_type: z186.literal("supplier_footprint_mismatch_warning").default("supplier_footprint_mismatch_warning"),
  message: z186.string(),
  source_component_id: z186.string(),
  pcb_component_id: z186.string().optional(),
  pcb_group_id: z186.string().optional(),
  subcircuit_id: z186.string().optional(),
  supplier_name: supplier_name.optional(),
  supplier_part_number: z186.string().optional(),
  supplier_footprint_url: z186.string().optional(),
  footprint_copper_intersection_over_union: z186.number()
}).describe(
  "Warning emitted when a supplier part footprint does not match the expected footprint"
);
expectTypesMatch(true);

// src/pcb/pcb_fabricator_extra_charge_warning.ts
import { z as z187 } from "zod";
var pcb_fabricator_extra_charge_warning = z187.object({
  type: z187.literal("pcb_fabricator_extra_charge_warning"),
  pcb_fabricator_extra_charge_warning_id: getZodPrefixedIdWithDefault(
    "pcb_fabricator_extra_charge_warning"
  ),
  warning_type: z187.literal("pcb_fabricator_extra_charge_warning").default("pcb_fabricator_extra_charge_warning"),
  message: z187.string(),
  fabricator_preset: z187.string(),
  pcb_board_id: z187.string().optional(),
  pcb_via_ids: z187.array(z187.string()).optional(),
  subcircuit_id: z187.string().optional()
}).describe(
  "Warning that a design feature incurs an extra charge for the selected fabricator preset, such as via hole diameters below 0.3 mm with JLCPCB economy or standard presets."
);
expectTypesMatch(true);

// src/pcb/pcb_breakout_point.ts
import { z as z188 } from "zod";
var pcb_breakout_point = z188.object({
  type: z188.literal("pcb_breakout_point"),
  pcb_breakout_point_id: getZodPrefixedIdWithDefault("pcb_breakout_point"),
  pcb_group_id: z188.string(),
  subcircuit_id: z188.string().optional(),
  source_trace_id: z188.string().optional(),
  source_port_id: z188.string().optional(),
  source_net_id: z188.string().optional(),
  layer: layer_ref.optional(),
  x: distance,
  y: distance
}).describe(
  "Defines a routing target within a pcb_group for a source_trace or source_net"
);
expectTypesMatch(true);

// src/pcb/pcb_ground_plane.ts
import { z as z189 } from "zod";
var pcb_ground_plane = z189.object({
  type: z189.literal("pcb_ground_plane"),
  pcb_ground_plane_id: getZodPrefixedIdWithDefault("pcb_ground_plane"),
  source_pcb_ground_plane_id: z189.string(),
  source_net_id: z189.string(),
  pcb_group_id: z189.string().optional(),
  subcircuit_id: z189.string().optional()
}).describe("Defines a ground plane on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_ground_plane_region.ts
import { z as z190 } from "zod";
var pcb_ground_plane_region = z190.object({
  type: z190.literal("pcb_ground_plane_region"),
  pcb_ground_plane_region_id: getZodPrefixedIdWithDefault(
    "pcb_ground_plane_region"
  ),
  pcb_ground_plane_id: z190.string(),
  pcb_group_id: z190.string().optional(),
  subcircuit_id: z190.string().optional(),
  layer: layer_ref,
  points: z190.array(point)
}).describe("Defines a polygon region of a ground plane");
expectTypesMatch(true);

// src/pcb/pcb_thermal_spoke.ts
import { z as z191 } from "zod";
var pcb_thermal_spoke = z191.object({
  type: z191.literal("pcb_thermal_spoke"),
  pcb_thermal_spoke_id: getZodPrefixedIdWithDefault("pcb_thermal_spoke"),
  pcb_ground_plane_id: z191.string(),
  shape: z191.string(),
  spoke_count: z191.number(),
  spoke_thickness: distance,
  spoke_inner_diameter: distance,
  spoke_outer_diameter: distance,
  pcb_plated_hole_id: z191.string().optional(),
  subcircuit_id: z191.string().optional()
}).describe("Pattern for connecting a ground plane to a plated hole");
expectTypesMatch(true);

// src/pcb/pcb_copper_pour.ts
import { z as z192 } from "zod";
var pcb_copper_pour_base = z192.object({
  type: z192.literal("pcb_copper_pour"),
  pcb_copper_pour_id: getZodPrefixedIdWithDefault("pcb_copper_pour"),
  pcb_group_id: z192.string().optional(),
  subcircuit_id: z192.string().optional(),
  layer: layer_ref,
  source_net_id: z192.string().optional(),
  covered_with_solder_mask: z192.boolean().optional().default(true)
});
var pcb_copper_pour_rect = pcb_copper_pour_base.extend({
  shape: z192.literal("rect"),
  center: point,
  width: length,
  height: length,
  rotation: rotation.optional()
});
expectTypesMatch(true);
var pcb_copper_pour_brep = pcb_copper_pour_base.extend({
  shape: z192.literal("brep"),
  brep_shape
});
expectTypesMatch(true);
var pcb_copper_pour_polygon = pcb_copper_pour_base.extend({
  shape: z192.literal("polygon"),
  points: z192.array(point)
});
expectTypesMatch(true);
var pcb_copper_pour = z192.discriminatedUnion("shape", [
  pcb_copper_pour_rect,
  pcb_copper_pour_brep,
  pcb_copper_pour_polygon
]).describe("Defines a copper pour on the PCB.");
expectTypesMatch(true);

// src/pcb/pcb_component_outside_board_error.ts
import { z as z193 } from "zod";
var pcb_component_outside_board_error = base_circuit_json_error.extend({
  type: z193.literal("pcb_component_outside_board_error"),
  pcb_component_outside_board_error_id: getZodPrefixedIdWithDefault(
    "pcb_component_outside_board_error"
  ),
  error_type: z193.literal("pcb_component_outside_board_error").default("pcb_component_outside_board_error"),
  pcb_component_id: z193.string(),
  pcb_board_id: z193.string(),
  component_center: point,
  component_bounds: z193.object({
    min_x: z193.number(),
    max_x: z193.number(),
    min_y: z193.number(),
    max_y: z193.number()
  }),
  subcircuit_id: z193.string().optional(),
  source_component_id: z193.string().optional()
}).describe(
  "Error emitted when a PCB component is placed outside the board boundaries"
);
expectTypesMatch(true);

// src/pcb/pcb_component_not_on_board_edge_error.ts
import { z as z194 } from "zod";
var pcb_component_not_on_board_edge_error = base_circuit_json_error.extend({
  type: z194.literal("pcb_component_not_on_board_edge_error"),
  pcb_component_not_on_board_edge_error_id: getZodPrefixedIdWithDefault(
    "pcb_component_not_on_board_edge_error"
  ),
  error_type: z194.literal("pcb_component_not_on_board_edge_error").default("pcb_component_not_on_board_edge_error"),
  pcb_component_id: z194.string(),
  pcb_board_id: z194.string(),
  component_center: point,
  pad_to_nearest_board_edge_distance: z194.number(),
  source_component_id: z194.string().optional(),
  subcircuit_id: z194.string().optional()
}).describe(
  "Error emitted when a component that must be placed on the board edge is centered away from the edge"
);
expectTypesMatch(true);

// src/pcb/pcb_component_invalid_layer_error.ts
import { z as z195 } from "zod";
var pcb_component_invalid_layer_error = base_circuit_json_error.extend({
  type: z195.literal("pcb_component_invalid_layer_error"),
  pcb_component_invalid_layer_error_id: getZodPrefixedIdWithDefault(
    "pcb_component_invalid_layer_error"
  ),
  error_type: z195.literal("pcb_component_invalid_layer_error").default("pcb_component_invalid_layer_error"),
  pcb_component_id: z195.string().optional(),
  source_component_id: z195.string(),
  layer: layer_ref,
  subcircuit_id: z195.string().optional()
}).describe(
  "Error emitted when a component is placed on an invalid layer (components can only be on 'top' or 'bottom' layers)"
);
expectTypesMatch(true);

// src/pcb/pcb_via_clearance_error.ts
import { z as z196 } from "zod";
var pcb_via_clearance_error = base_circuit_json_error.extend({
  type: z196.literal("pcb_via_clearance_error"),
  pcb_error_id: getZodPrefixedIdWithDefault("pcb_error"),
  error_type: z196.literal("pcb_via_clearance_error").default("pcb_via_clearance_error"),
  pcb_via_ids: z196.array(z196.string()).min(2),
  minimum_clearance: distance.optional(),
  actual_clearance: distance.optional(),
  pcb_center: z196.object({
    x: z196.number().optional(),
    y: z196.number().optional()
  }).optional(),
  subcircuit_id: z196.string().optional()
}).describe("Error emitted when vias are closer than the allowed clearance");
expectTypesMatch(true);

// src/pcb/pcb_via_trace_clearance_error.ts
import { z as z197 } from "zod";
var pcb_via_trace_clearance_error = base_circuit_json_error.extend({
  type: z197.literal("pcb_via_trace_clearance_error"),
  pcb_via_trace_clearance_error_id: getZodPrefixedIdWithDefault(
    "pcb_via_trace_clearance_error"
  ),
  error_type: z197.literal("pcb_via_trace_clearance_error").default("pcb_via_trace_clearance_error"),
  pcb_via_id: z197.string(),
  pcb_trace_id: z197.string(),
  minimum_clearance: distance.optional(),
  actual_clearance: distance.optional(),
  center: z197.object({
    x: z197.number().optional(),
    y: z197.number().optional()
  }).optional(),
  subcircuit_id: z197.string().optional()
}).describe(
  "Error emitted when a via and trace are closer than the allowed clearance"
);
expectTypesMatch(
  true
);

// src/pcb/pcb_pad_pad_clearance_error.ts
import { z as z198 } from "zod";
var pcb_pad_pad_clearance_error = base_circuit_json_error.extend({
  type: z198.literal("pcb_pad_pad_clearance_error"),
  pcb_pad_pad_clearance_error_id: getZodPrefixedIdWithDefault(
    "pcb_pad_pad_clearance_error"
  ),
  error_type: z198.literal("pcb_pad_pad_clearance_error").default("pcb_pad_pad_clearance_error"),
  pcb_pad_ids: z198.array(z198.string()).min(2),
  minimum_clearance: distance.optional(),
  actual_clearance: distance.optional(),
  center: z198.object({
    x: z198.number().optional(),
    y: z198.number().optional()
  }).optional(),
  subcircuit_id: z198.string().optional()
}).describe("Error emitted when pads are closer than the allowed clearance");
expectTypesMatch(true);

// src/pcb/pcb_pad_trace_clearance_error.ts
import { z as z199 } from "zod";
var pcb_pad_trace_clearance_error = base_circuit_json_error.extend({
  type: z199.literal("pcb_pad_trace_clearance_error"),
  pcb_pad_trace_clearance_error_id: getZodPrefixedIdWithDefault(
    "pcb_pad_trace_clearance_error"
  ),
  error_type: z199.literal("pcb_pad_trace_clearance_error").default("pcb_pad_trace_clearance_error"),
  pcb_pad_id: z199.string(),
  pcb_trace_id: z199.string(),
  minimum_clearance: distance.optional(),
  actual_clearance: distance.optional(),
  center: z199.object({
    x: z199.number().optional(),
    y: z199.number().optional()
  }).optional(),
  subcircuit_id: z199.string().optional()
}).describe(
  "Error emitted when a pad and trace are closer than allowed clearance"
);
expectTypesMatch(
  true
);

// src/pcb/pcb_courtyard_rect.ts
import { z as z200 } from "zod";
var pcb_courtyard_rect = z200.object({
  type: z200.literal("pcb_courtyard_rect"),
  pcb_courtyard_rect_id: getZodPrefixedIdWithDefault("pcb_courtyard_rect"),
  pcb_component_id: z200.string(),
  pcb_group_id: z200.string().optional(),
  subcircuit_id: z200.string().optional(),
  center: point,
  width: length,
  height: length,
  layer: visible_layer,
  ccw_rotation: rotation.optional(),
  color: z200.string().optional()
}).describe("Defines a courtyard rectangle on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_courtyard_outline.ts
import { z as z201 } from "zod";
var pcb_courtyard_outline = z201.object({
  type: z201.literal("pcb_courtyard_outline"),
  pcb_courtyard_outline_id: getZodPrefixedIdWithDefault(
    "pcb_courtyard_outline"
  ),
  pcb_component_id: z201.string(),
  pcb_group_id: z201.string().optional(),
  subcircuit_id: z201.string().optional(),
  layer: visible_layer,
  outline: z201.array(point).min(2)
}).describe("Defines a courtyard outline on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_courtyard_polygon.ts
import { z as z202 } from "zod";
var pcb_courtyard_polygon = z202.object({
  type: z202.literal("pcb_courtyard_polygon"),
  pcb_courtyard_polygon_id: getZodPrefixedIdWithDefault(
    "pcb_courtyard_polygon"
  ),
  pcb_component_id: z202.string(),
  pcb_group_id: z202.string().optional(),
  subcircuit_id: z202.string().optional(),
  layer: visible_layer,
  points: z202.array(point).min(3),
  color: z202.string().optional()
}).describe("Defines a courtyard polygon on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_courtyard_circle.ts
import { z as z203 } from "zod";
var pcb_courtyard_circle = z203.object({
  type: z203.literal("pcb_courtyard_circle"),
  pcb_courtyard_circle_id: getZodPrefixedIdWithDefault(
    "pcb_courtyard_circle"
  ),
  pcb_component_id: z203.string(),
  pcb_group_id: z203.string().optional(),
  subcircuit_id: z203.string().optional(),
  center: point,
  radius: length,
  layer: visible_layer,
  color: z203.string().optional()
}).describe("Defines a courtyard circle on the PCB");
expectTypesMatch(true);

// src/pcb/pcb_courtyard_pill.ts
import { z as z204 } from "zod";
var pcb_courtyard_pill = z204.object({
  type: z204.literal("pcb_courtyard_pill"),
  pcb_courtyard_pill_id: getZodPrefixedIdWithDefault("pcb_courtyard_pill"),
  pcb_component_id: z204.string(),
  pcb_group_id: z204.string().optional(),
  subcircuit_id: z204.string().optional(),
  center: point,
  width: length,
  height: length,
  radius: length,
  layer: visible_layer,
  color: z204.string().optional()
}).describe("Defines a courtyard pill on the PCB");
expectTypesMatch(true);

// src/cad/cad_component.ts
import { z as z205 } from "zod";

// src/cad/cad_model_conventions.ts
var cad_model_formats = [
  "obj",
  "stl",
  "3mf",
  "gltf",
  "glb",
  "step",
  "wrl"
];
var cad_model_axis_directions = [
  "x+",
  "x-",
  "y+",
  "y-",
  "z+",
  "z-"
];
var cadModelDefaultDirectionMap = {
  obj: "z+",
  stl: "z+",
  "3mf": "z+",
  gltf: "y+",
  glb: "y+",
  step: "z+",
  wrl: "y+"
};

// src/cad/cad_component.ts
var cad_component = z205.object({
  type: z205.literal("cad_component"),
  cad_component_id: z205.string(),
  pcb_component_id: z205.string().optional().describe(
    "Optional PCB component reference; omit for CAD geometry without a PCB component"
  ),
  source_component_id: z205.string(),
  position: point3,
  rotation: point3.optional(),
  is_on_folded_board: z205.boolean().optional().describe(
    "True when position and rotation describe the assembled folded board pose. False or omitted means the flat board pose. PCB records remain flat; pcb_component_id identifies the flat mount and owning board for reversible transforms."
  ),
  size: point3.optional(),
  layer: layer_ref.optional(),
  subcircuit_id: z205.string().optional(),
  // These are all ways to generate/load the 3d model
  footprinter_string: z205.string().optional(),
  model_obj_url: z205.string().optional(),
  model_stl_url: z205.string().optional(),
  model_3mf_url: z205.string().optional(),
  model_gltf_url: z205.string().optional(),
  model_glb_url: z205.string().optional(),
  model_step_url: z205.string().optional(),
  model_wrl_url: z205.string().optional(),
  model_asset: asset.optional(),
  model_unit_to_mm_scale_factor: z205.number().optional(),
  model_board_normal_direction: z205.enum(cad_model_axis_directions).optional().describe(
    `The direction in the model's coordinate space that is considered "up" or "coming out of the board surface"`
  ),
  model_origin_position: point3.optional(),
  model_origin_alignment: z205.enum([
    "unknown",
    "center",
    "center_of_component_on_board_surface",
    "bottom_center_of_component"
  ]).optional(),
  model_object_fit: z205.enum(["contain_within_bounds", "fill_bounds"]).optional().default("contain_within_bounds"),
  model_jscad: z205.any().optional(),
  color: z205.string().trim().min(1).optional().describe(
    "Explicit color override for CAD geometry, including authored JSCAD material colors. Omit to preserve model materials."
  ),
  show_as_translucent_model: z205.boolean().optional(),
  show_as_bounding_box: z205.boolean().optional(),
  show_hidden_edges: z205.boolean().optional(),
  anchor_alignment: z205.enum(["center", "center_of_component_on_board_surface"]).optional().default("center")
}).describe("Defines CAD geometry, optionally associated with a PCB component");
expectTypesMatch(true);

// src/cad/cad_collision_error.ts
import { z as z206 } from "zod";
var cad_collision_error = base_circuit_json_error.extend({
  type: z206.literal("cad_collision_error"),
  cad_collision_error_id: getZodPrefixedIdWithDefault("cad_collision_error"),
  error_type: z206.literal("cad_collision_error").default("cad_collision_error"),
  cad_component_ids: z206.array(z206.string()).min(1),
  pcb_component_ids: z206.array(z206.string()).optional(),
  source_component_ids: z206.array(z206.string()).min(1),
  intersection_area_mm2: z206.number().finite().nonnegative(),
  threshold_area_mm2: z206.number().finite().nonnegative()
}).describe(
  "An aperture-bearing part intersects the finished enclosure. The intersection_area_mm2 is the union silhouette area of the solid intersection projected along the aperture face normal, in the right-handed Circuit JSON world frame (+X right, +Y top, +Z above). It is an area in square millimetres, not intersection volume or surface area. This indicates possible aperture misplacement, insufficient size/depth, or body clearance problems; it does not prove which cause applies."
);
expectTypesMatch(true);

// src/cad/cad_explosion_collision_error.ts
import { z as z207 } from "zod";
var cad_explosion_collision_obstacle = z207.discriminatedUnion("type", [
  z207.object({
    type: z207.literal("cad_component"),
    cad_component_id: z207.string().min(1)
  }),
  z207.object({ type: z207.literal("pcb_board"), pcb_board_id: z207.string().min(1) })
]);
var cad_explosion_collision_error = base_circuit_json_error.extend({
  type: z207.literal("cad_explosion_collision_error"),
  cad_explosion_collision_error_id: getZodPrefixedIdWithDefault(
    "cad_explosion_collision_error"
  ),
  error_type: z207.literal("cad_explosion_collision_error").default("cad_explosion_collision_error"),
  cad_explosion_stage_id: z207.string().min(1),
  cad_explosion_move_id: z207.string().min(1),
  moving_cad_component_id: z207.string().min(1),
  obstacle: cad_explosion_collision_obstacle,
  source_component_ids: z207.array(z207.string().min(1)).min(1),
  swept_intersection_volume_mm3: z207.number().finite().positive().describe(
    "Volume of the obstacle intersected by the moving solid's continuous translation sweep, excluding space occupied by that solid at the start of this move. Cubic millimetres; not instantaneous penetration volume or contact area."
  )
}).describe(
  "A straight explosion move enters an obstacle. Earlier stages and moves have already been applied; targets of the same move translate together and do not collide with each other. Existing overlap at the start of the move and zero-volume touching are excluded. Geometry uses right-handed Circuit JSON world coordinates (+X right, +Y top, +Z above), in millimetres. This error identifies a collision, not an exact time of first contact. Its absence does not establish clearance when geometry could not be checked."
);
expectTypesMatch(true);

// src/cad/cad_explosion_collision_check_warning.ts
import { z as z208 } from "zod";
var cad_explosion_collision_check_warning = base_circuit_json_error.extend({
  type: z208.literal("cad_explosion_collision_check_warning"),
  cad_explosion_collision_check_warning_id: getZodPrefixedIdWithDefault(
    "cad_explosion_collision_check_warning"
  ),
  error_type: z208.literal("cad_explosion_collision_check_warning").default("cad_explosion_collision_check_warning"),
  cad_explosion_stage_ids: z208.array(z208.string().min(1)).min(1),
  cad_component_ids: z208.array(z208.string().min(1)),
  pcb_board_ids: z208.array(z208.string().min(1)),
  reason: z208.enum([
    "unsupported_geometry",
    "invalid_geometry",
    "collision_check_failed"
  ])
}).describe(
  "Explosion collision checking is incomplete for the referenced stages. Listed CAD components or PCBs were not checked; empty geometry lists with collision_check_failed indicate that the check itself could not run. This warning must not be interpreted as proof that the motion is clear."
);
expectTypesMatch(true);

// src/cad/cad_cable.ts
import { z as z209 } from "zod";
var connectorPin1Position = point3.refine(
  (point2) => [point2.x, point2.y, point2.z].every(Number.isFinite),
  "Connector pin 1 positions must be finite"
).describe(
  "Resolved pin 1 position at the connector mating face, in right-handed circuit world, millimeters: +X right, +Y top, +Z above. An absolute point, not a direction. Computed by the circuit producer from endpoint geometry. Together with the endpoint path tangent, fixes connector roll and identifies its pin 1 side; renderers must not infer it from footprints."
);
var cad_cable = z209.object({
  type: z209.literal("cad_cable"),
  cad_cable_id: z209.string(),
  name: z209.string().min(1),
  from_source_component_id: z209.string(),
  to_source_component_id: z209.string(),
  from_connector_pin1_position: connectorPin1Position.optional(),
  to_connector_pin1_position: connectorPin1Position.optional(),
  cableprinter_string: z209.string().min(1).describe(
    'Physical cable definition, e.g. "usb_c" or "jst_ph_pins6". Independent of the route.'
  ),
  nominal_length: length.pipe(z209.number().finite().positive()).optional().describe(
    "Manufactured length in millimeters between the two connector wire exits. A build specification, independent of the routed path and its slack."
  ),
  length_tolerance: length.pipe(z209.number().finite().nonnegative()).optional().describe(
    "Symmetric plus/minus tolerance on nominal_length, in millimeters."
  ),
  from_connector_name: z209.string().trim().min(1).optional().describe(
    `Designator of the cable's own connector at the from end, e.g. "H1".`
  ),
  to_connector_name: z209.string().trim().min(1).optional(),
  path: z209.array(point3).min(2).refine(
    (path) => path.every(
      (point2, i) => [point2.x, point2.y, point2.z].every(Number.isFinite) && (i === 0 || Math.hypot(
        point2.x - path[i - 1].x,
        point2.y - path[i - 1].y,
        point2.z - path[i - 1].z
      ) > 1e-8)
    ),
    "Cable paths require finite, distinct consecutive points"
  ).describe(
    "Resolved cable centerline points in right-handed circuit world, millimeters: +X right, +Y top, +Z above. First/last samples are connector wire exits; their tangents point into/out of the cable. Includes routing/slack; renderers must not recompute the path."
  )
}).refine(
  (cable) => cable.length_tolerance === void 0 || cable.nominal_length !== void 0,
  {
    message: "length_tolerance requires nominal_length",
    path: ["length_tolerance"]
  }
).describe(
  "A physical assembly cable with a resolved 3D route. Several cables are independent cad_cable records, each with its own endpoints, definition and path. Electrical pin mapping is carried by cad_cable_wire records, never implied by the cable definition."
);
expectTypesMatch(true);

// src/cad/cad_reference_surface.ts
import { z as z210 } from "zod";
var FRAME_TOLERANCE = 1e-6;
var unitDirection = z210.object({
  x: z210.number().finite(),
  y: z210.number().finite(),
  z: z210.number().finite()
}).refine(
  (v) => Math.abs(Math.hypot(v.x, v.y, v.z) - 1) <= FRAME_TOLERANCE,
  "Reference surface directions must be unit vectors"
);
var extent = distance.pipe(z210.number().finite().positive());
var cad_reference_surface = z210.object({
  type: z210.literal("cad_reference_surface"),
  cad_reference_surface_id: z210.string().min(1),
  source_component_id: z210.string().min(1).describe(
    "Owning assembly part's source component ID. The part may have no CAD geometry."
  ),
  name: z210.string().trim().min(1).describe(
    "Reference name, unique within the owning part, e.g. shade in STEM.shade."
  ),
  shape: z210.literal("rect"),
  center: point3.refine(
    (p) => [p.x, p.y, p.z].every(Number.isFinite),
    "Reference surface centers must be finite"
  ).describe(
    "Resolved surface center in right-handed circuit-world XYZ, millimeters: +X right, +Y top, +Z above. An absolute point after assembly placement."
  ),
  normal: unitDirection.describe(
    "Outward unit normal in circuit-world XYZ. Dimensionless direction; transform with the part's rotation, without translation."
  ),
  x_axis: unitDirection.describe(
    "In-plane unit X direction in circuit-world XYZ, perpendicular to normal. The second tangent is normal cross x_axis, giving a right-handed frame."
  ),
  width: extent.optional().describe(
    "Rectangular extent along x_axis in millimeters. Supply together with height. Omission leaves the surface's display size unspecified."
  ),
  height: extent.optional().describe(
    "Rectangular extent along normal cross x_axis in millimeters. Supply together with width."
  ),
  subcircuit_id: z210.string().optional()
}).superRefine((surface, ctx) => {
  if (surface.width === void 0 !== (surface.height === void 0))
    ctx.addIssue({
      code: z210.ZodIssueCode.custom,
      path: ["width"],
      message: "Provide width and height together"
    });
  const { normal: n, x_axis: x } = surface;
  if (Math.abs(n.x * x.x + n.y * x.y + n.z * x.z) > FRAME_TOLERANCE)
    ctx.addIssue({
      code: z210.ZodIssueCode.custom,
      path: ["x_axis"],
      message: "x_axis must be perpendicular to normal"
    });
}).describe(
  "A named assembly mounting surface with a resolved world-space frame. Reference geometry for optional visualization; does not add solid material or electrical connectivity. The producer resolves part placement independently of CAD-model offsets; renderers consume the world frame without reapplying the owning model's transform."
);
expectTypesMatch(
  true
);

// src/cad/cad_sticker.ts
import { z as z211 } from "zod";
var FRAME_TOLERANCE2 = 1e-6;
var unitDirection2 = z211.object({
  x: z211.number().finite(),
  y: z211.number().finite(),
  z: z211.number().finite()
}).refine(
  (v) => Math.abs(Math.hypot(v.x, v.y, v.z) - 1) <= FRAME_TOLERANCE2,
  "Sticker directions must be unit vectors"
);
var extent2 = distance.pipe(z211.number().finite().positive());
var cad_sticker = z211.object({
  type: z211.literal("cad_sticker"),
  cad_sticker_id: z211.string().min(1),
  source_component_id: z211.string().min(1).describe(
    "The sticker's own source component, which carries its name and BOM identity."
  ),
  applied_to_source_component_id: z211.string().min(1).optional().describe(
    "Source component of the part whose surface carries the sticker. Consumers that move that part, e.g. in an explosion, move the sticker with it."
  ),
  center: point3.refine(
    (p) => [p.x, p.y, p.z].every(Number.isFinite),
    "Sticker centers must be finite"
  ).describe(
    "Center of the sticker's adhesive face, on the surface it is applied to. Right-handed circuit-world XYZ, millimeters: +X right, +Y top, +Z above. An absolute point after assembly placement."
  ),
  normal_direction: unitDirection2.describe(
    "Unit direction the printed face points, away from the surface, in circuit-world XYZ. A dimensionless direction, not a point."
  ),
  x_axis_direction: unitDirection2.describe(
    "In-plane unit direction of the artwork's left-to-right, in circuit-world XYZ, perpendicular to normal_direction. It includes any rotation on the surface. The artwork's bottom-to-top is normal_direction cross x_axis_direction."
  ),
  width: extent2.describe(
    "Sticker extent along x_axis_direction in millimeters."
  ),
  height: extent2.describe(
    "Sticker extent along normal_direction cross x_axis_direction in millimeters."
  ),
  corner_radius: distance.pipe(z211.number().finite().nonnegative()).optional().describe(
    "Radius of the sticker's rounded corners in millimeters, at most half of width and of height. The artwork is cut to the rounded outline. Omission means square corners."
  ),
  thickness: extent2.optional().describe(
    "Sticker thickness including adhesive, measured along normal_direction from center, in millimeters. Omission leaves it unspecified."
  ),
  image_asset: asset.optional().describe(
    "Printed artwork, an SVG or raster image, stretched to width by height. Omit for an unprinted sticker."
  ),
  background_color: z211.string().trim().min(1).optional().describe(
    "Color of the sticker material, seen wherever the artwork is transparent or absent."
  ),
  subcircuit_id: z211.string().optional()
}).superRefine((sticker, ctx) => {
  const { normal_direction: n, x_axis_direction: x } = sticker;
  if (Math.abs(n.x * x.x + n.y * x.y + n.z * x.z) > FRAME_TOLERANCE2)
    ctx.addIssue({
      code: z211.ZodIssueCode.custom,
      path: ["x_axis_direction"],
      message: "x_axis_direction must be perpendicular to normal_direction"
    });
  if (sticker.corner_radius !== void 0 && sticker.corner_radius > Math.min(sticker.width, sticker.height) / 2)
    ctx.addIssue({
      code: z211.ZodIssueCode.custom,
      path: ["corner_radius"],
      message: "corner_radius cannot exceed half of width or height"
    });
}).describe(
  "An adhesive sticker applied to a surface, with a resolved world-space frame. The producer resolves the surface, the position on it and the rotation; renderers consume the world frame without reapplying the owning part's transform."
);
expectTypesMatch(true);

// src/cad/cad_laser_engraving_text.ts
import { z as z212 } from "zod";
var FRAME_TOLERANCE3 = 1e-6;
var unitDirection3 = z212.object({
  x: z212.number().finite(),
  y: z212.number().finite(),
  z: z212.number().finite()
}).refine(
  (v) => Math.abs(Math.hypot(v.x, v.y, v.z) - 1) <= FRAME_TOLERANCE3,
  "Laser engraving directions must be unit vectors"
);
var cad_laser_engraving_text = z212.object({
  type: z212.literal("cad_laser_engraving_text"),
  cad_laser_engraving_text_id: z212.string().min(1),
  source_laser_engraving_text_id: z212.string().min(1).describe(
    "The source record for the engraving this geometry draws: its name and manufacturing detail."
  ),
  source_component_id: z212.string().min(1).describe("Source component ID of the part that is engraved."),
  cad_component_id: z212.string().min(1).optional().describe(
    "CAD geometry the mark sits on. Omit when the part has no CAD component."
  ),
  cad_reference_surface_id: z212.string().min(1).optional().describe(
    "Named reference surface the mark was placed on. Omit for a built-in surface such as the part's top. Informational: the frame below is already resolved."
  ),
  text: z212.string().refine((value) => value.trim().length > 0, "Text must not be blank").describe("The engraved text, on a single line."),
  font: z212.literal("tscircuit2024").default("tscircuit2024"),
  font_size: distance.pipe(z212.number().finite().positive()).describe("Text height in millimeters."),
  anchor_position: point3.refine(
    (p) => [p.x, p.y, p.z].every(Number.isFinite),
    "Laser engraving anchor positions must be finite"
  ).describe(
    "Resolved anchor point on the part surface in right-handed circuit-world XYZ, millimeters: +X right, +Y top, +Z above. An absolute point after assembly placement."
  ),
  anchor_alignment: ninePointAnchor.default("center").describe(
    "The point of the text's bounding box that sits at anchor_position."
  ),
  normal_direction: unitDirection3.describe(
    "Outward unit normal of the engraved surface in circuit-world XYZ. The text is read from this side. Dimensionless direction; transform with the part's rotation, without translation."
  ),
  x_axis_direction: unitDirection3.describe(
    "Unit direction the text reads along in circuit-world XYZ, perpendicular to normal_direction. Any rotation on the surface is already applied. The text's up direction is normal_direction cross x_axis_direction."
  ),
  color: z212.string().trim().min(1).optional().describe(
    "Color the engraved area is drawn in. Omit to let the renderer derive it from the part."
  ),
  subcircuit_id: z212.string().optional()
}).superRefine((engraving, ctx) => {
  const { normal_direction: n, x_axis_direction: x } = engraving;
  if (Math.abs(n.x * x.x + n.y * x.y + n.z * x.z) > FRAME_TOLERANCE3)
    ctx.addIssue({
      code: z212.ZodIssueCode.custom,
      path: ["x_axis_direction"],
      message: "x_axis_direction must be perpendicular to normal_direction"
    });
}).describe(
  "The 3D geometry of text laser engraved onto one surface of an assembly part, with a resolved world-space frame. The producer resolves the surface and placement; renderers consume the frame without reapplying the owning model's transform. What is engraved and how is in the linked source_laser_engraving_text."
);
expectTypesMatch(true);

// src/cad/cad_explosion_stage.ts
import { z as z213 } from "zod";
var cad_explosion_stage = z213.object({
  type: z213.literal("cad_explosion_stage"),
  cad_explosion_stage_id: z213.string().min(1),
  name: z213.string().min(1).describe("Qualified authored stage name, for display."),
  order: z213.number().int().nonnegative().describe(
    "Unique zero-based playback order after resolving authored stage dependencies. Array order is irrelevant."
  ),
  cad_reference_surface_ids: z213.array(z213.string().min(1)).optional().describe(
    "Reference geometry belonging to this stage, including model-less assembly owners."
  ),
  cad_component_ids: z213.array(z213.string().min(1)).describe(
    "Explicit membership of this stage's moving assembly. May include an entire subassembly. A move targeting this stage translates every member once, preserving prior relative displacements; it does not execute the stage's moves."
  )
}).describe(
  "One ordered step of an assembly explosion, with explicit movable membership. Geometry remains in its assembled pose; movement records describe a separate display view."
);
expectTypesMatch(true);

// src/cad/cad_explosion_move.ts
import { z as z214 } from "zod";
var cad_explosion_move = z214.object({
  type: z214.literal("cad_explosion_move"),
  cad_explosion_move_id: z214.string().min(1),
  cad_explosion_stage_id: z214.string().min(1).describe("Stage executing this move."),
  order: z214.number().int().nonnegative().describe(
    "Unique zero-based sequential move order within the executing stage."
  ),
  targets: z214.array(
    z214.discriminatedUnion("type", [
      z214.object({
        type: z214.literal("cad_reference_surface"),
        cad_reference_surface_id: z214.string().min(1)
      }),
      z214.object({
        type: z214.literal("cad_component"),
        cad_component_id: z214.string().min(1)
      }),
      z214.object({
        type: z214.literal("cad_explosion_stage"),
        cad_explosion_stage_id: z214.string().min(1)
      })
    ])
  ).min(1).describe(
    "Components or entire stages to translate simultaneously. Stage targets expand their explicit cad_component_ids. Deduplicate the union per move; separate moves accumulate."
  ),
  translation: point3.refine(
    (p) => [p.x, p.y, p.z].every(Number.isFinite),
    "Explosion translations must be finite"
  ).describe(
    "Resolved displacement in right-handed circuit-world XYZ, millimeters (+Z above). A vector, not an absolute destination. Producers rotate owner-local offsets into world space once. Partial progress scales this vector."
  )
}).describe(
  "An ordered straight translation. Stage membership, target IDs and order must be validated against the whole document. Stage progress divides equally among sequential moves. No rotation, PCB movement or collision-clearance claim is implied."
);
expectTypesMatch(true);

// src/cad/cad_assembly_bom_item.ts
import { z as z215 } from "zod";
var cad_assembly_bom_item = z215.object({
  type: z215.literal("cad_assembly_bom_item"),
  cad_assembly_bom_item_id: z215.string().min(1),
  name: z215.string().trim().min(1),
  quantity: z215.number().int().positive().safe(),
  parent_cad_assembly_bom_item_id: z215.string().min(1).optional(),
  source_component_id: z215.string().min(1).optional(),
  cad_component_ids: z215.array(z215.string().min(1)).optional(),
  supplier_part_numbers: z215.partialRecord(supplier_name, z215.array(z215.string())).optional(),
  purchase_urls: z215.array(
    z215.string().url().refine((value) => /^https?:\/\//i.test(value), {
      message: "Purchase URLs must use HTTP or HTTPS"
    })
  ).optional()
}).describe(
  "A bill-of-materials entry for a physical assembly, with optional geometry and purchasing references."
);
expectTypesMatch(
  true
);

// src/cad/cad_cable_wire.ts
import { z as z216 } from "zod";
var pin_number = z216.number().int().positive().safe();
var cad_cable_wire = z216.object({
  type: z216.literal("cad_cable_wire"),
  cad_cable_wire_id: z216.string().min(1),
  cad_cable_id: z216.string().min(1),
  from_pin_number: pin_number,
  to_pin_number: pin_number,
  color: z216.string().trim().min(1).optional(),
  wire_awg: z216.number().finite().nonnegative().optional(),
  name: z216.string().trim().min(1).optional()
}).describe(
  "One insulated conductor of a cad_cable, joining one contact at each end. Pin numbers are 1-based contact positions on the cable's own connectors, counted from each connector's pin 1 side. A cable with wire records is populated only where a wire lands, so connector contact counts may differ between ends and cavities may be empty. Consumers validate that pins exist on the cable's connectors and are used at most once per end."
);
expectTypesMatch(true);

// src/simulation/simulation_voltage_source.ts
import { z as z217 } from "zod";
var wave_shape = z217.enum(["sinewave", "square", "triangle", "sawtooth"]);
var percentage = z217.union([z217.string(), z217.number()]).transform((val) => {
  if (typeof val === "string") {
    if (val.endsWith("%")) {
      return parseFloat(val.slice(0, -1)) / 100;
    }
    return parseFloat(val);
  }
  return val;
}).pipe(
  z217.number().min(0, "Duty cycle must be non-negative").max(1, "Duty cycle cannot be greater than 100%")
);
var simulation_dc_voltage_source = z217.object({
  type: z217.literal("simulation_voltage_source"),
  simulation_voltage_source_id: getZodPrefixedIdWithDefault(
    "simulation_voltage_source"
  ),
  is_dc_source: z217.literal(true).optional().default(true),
  positive_source_port_id: z217.string().optional(),
  negative_source_port_id: z217.string().optional(),
  positive_source_net_id: z217.string().optional(),
  negative_source_net_id: z217.string().optional(),
  voltage,
  ac_magnitude: voltage.optional(),
  ac_phase: rotation.optional()
}).describe("Defines a DC voltage source for simulation");
var simulation_ac_voltage_source = z217.object({
  type: z217.literal("simulation_voltage_source"),
  simulation_voltage_source_id: getZodPrefixedIdWithDefault(
    "simulation_voltage_source"
  ),
  is_dc_source: z217.literal(false),
  terminal1_source_port_id: z217.string().optional(),
  terminal2_source_port_id: z217.string().optional(),
  terminal1_source_net_id: z217.string().optional(),
  terminal2_source_net_id: z217.string().optional(),
  voltage: voltage.optional(),
  frequency: frequency.optional(),
  peak_to_peak_voltage: voltage.optional(),
  wave_shape: wave_shape.optional(),
  phase: rotation.optional(),
  duty_cycle: percentage.optional(),
  pulse_delay: ms.optional(),
  rise_time: ms.optional(),
  fall_time: ms.optional(),
  pulse_width: ms.optional(),
  period: ms.optional(),
  ac_magnitude: voltage.optional(),
  ac_phase: rotation.optional()
}).describe("Defines an AC voltage source for simulation");
var simulation_voltage_source = z217.union([simulation_dc_voltage_source, simulation_ac_voltage_source]).describe("Defines a voltage source for simulation");
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);

// src/simulation/simulation_current_source.ts
import { z as z218 } from "zod";
var percentage2 = z218.union([z218.string(), z218.number()]).transform((val) => {
  if (typeof val === "string") {
    if (val.endsWith("%")) {
      return parseFloat(val.slice(0, -1)) / 100;
    }
    return parseFloat(val);
  }
  return val;
}).pipe(
  z218.number().min(0, "Duty cycle must be non-negative").max(1, "Duty cycle cannot be greater than 100%")
);
var simulation_dc_current_source = z218.object({
  type: z218.literal("simulation_current_source"),
  simulation_current_source_id: getZodPrefixedIdWithDefault(
    "simulation_current_source"
  ),
  is_dc_source: z218.literal(true).optional().default(true),
  positive_source_port_id: z218.string().optional(),
  negative_source_port_id: z218.string().optional(),
  positive_source_net_id: z218.string().optional(),
  negative_source_net_id: z218.string().optional(),
  current,
  ac_magnitude: current.optional(),
  ac_phase: rotation.optional()
}).describe("Defines a DC current source for simulation");
var simulation_ac_current_source = z218.object({
  type: z218.literal("simulation_current_source"),
  simulation_current_source_id: getZodPrefixedIdWithDefault(
    "simulation_current_source"
  ),
  is_dc_source: z218.literal(false),
  terminal1_source_port_id: z218.string().optional(),
  terminal2_source_port_id: z218.string().optional(),
  terminal1_source_net_id: z218.string().optional(),
  terminal2_source_net_id: z218.string().optional(),
  current: current.optional(),
  frequency: frequency.optional(),
  peak_to_peak_current: current.optional(),
  wave_shape: wave_shape.optional(),
  phase: rotation.optional(),
  duty_cycle: percentage2.optional(),
  ac_magnitude: current.optional(),
  ac_phase: rotation.optional()
}).describe("Defines an AC current source for simulation");
var simulation_current_source = z218.union([simulation_dc_current_source, simulation_ac_current_source]).describe("Defines a current source for simulation");
expectTypesMatch(true);
expectTypesMatch(true);
expectTypesMatch(true);

// src/simulation/simulation_experiment.ts
import { z as z220 } from "zod";

// src/simulation/simulation_units.ts
import { z as z219 } from "zod";
var simulation_dc_sweep_unit = z219.custom(
  (dcSweepUnit) => dcSweepUnit === "V" || dcSweepUnit === "A"
);
var simulation_parameter_unit = z219.custom(
  (parameterUnit) => parameterUnit === "\u03A9" || parameterUnit === "F" || parameterUnit === "H" || parameterUnit === "V" || parameterUnit === "A"
);

// src/simulation/simulation_experiment.ts
var experiment_type = z220.union([
  z220.literal("spice_dc_sweep"),
  z220.literal("spice_dc_operating_point"),
  z220.literal("spice_transient_analysis"),
  z220.literal("spice_ac_analysis"),
  z220.literal("pcb_return_current")
]);
var spice_simulation_options = z220.object({
  method: z220.enum(["trap", "gear"]).optional(),
  reltol: z220.union([z220.number(), z220.string()]).optional(),
  abstol: z220.union([z220.number(), z220.string()]).optional(),
  vntol: z220.union([z220.number(), z220.string()]).optional()
}).describe("SPICE solver options for a simulation experiment");
var simulation_experiment = z220.object({
  type: z220.literal("simulation_experiment"),
  simulation_experiment_id: getZodPrefixedIdWithDefault(
    "simulation_experiment"
  ),
  name: z220.string(),
  experiment_type,
  subcircuit_id: z220.string().optional(),
  spice_engine: z220.string().optional(),
  time_per_step: duration_ms.optional(),
  start_time_ms: ms.optional(),
  end_time_ms: ms.optional(),
  spice_options: spice_simulation_options.optional(),
  dc_sweep_voltage_source_id: z220.string().optional(),
  dc_sweep_current_source_id: z220.string().optional(),
  dc_sweep_start: z220.number().optional(),
  dc_sweep_stop: z220.number().optional(),
  dc_sweep_step: z220.number().refine((dcSweepStep) => dcSweepStep !== 0).optional(),
  dc_sweep_unit: simulation_dc_sweep_unit.optional(),
  ac_sweep_type: z220.enum(["linear", "decade", "octave"]).optional(),
  ac_samples_per_interval: z220.number().int().positive().optional(),
  ac_sample_count: z220.number().int().positive().optional(),
  ac_start_frequency_hz: z220.number().positive().optional(),
  ac_stop_frequency_hz: z220.number().positive().optional()
}).superRefine((experiment, context) => {
  if (experiment.experiment_type === "spice_dc_sweep") {
    const requiredFields = [
      "dc_sweep_start",
      "dc_sweep_stop",
      "dc_sweep_step",
      "dc_sweep_unit"
    ];
    for (const field of requiredFields) {
      if (experiment[field] === void 0) {
        context.addIssue({
          code: z220.ZodIssueCode.custom,
          path: [field],
          message: `${field} is required for a DC sweep`
        });
      }
    }
    const hasVoltageSource = experiment.dc_sweep_voltage_source_id !== void 0;
    const hasCurrentSource = experiment.dc_sweep_current_source_id !== void 0;
    if (hasVoltageSource === hasCurrentSource) {
      context.addIssue({
        code: z220.ZodIssueCode.custom,
        path: ["dc_sweep_voltage_source_id"],
        message: "Exactly one DC sweep voltage or current source ID is required"
      });
    }
  }
  if (experiment.experiment_type === "spice_ac_analysis") {
    if (experiment.ac_sweep_type === void 0) {
      context.addIssue({
        code: z220.ZodIssueCode.custom,
        path: ["ac_sweep_type"],
        message: "ac_sweep_type is required for an AC analysis"
      });
    }
    if (experiment.ac_start_frequency_hz === void 0) {
      context.addIssue({
        code: z220.ZodIssueCode.custom,
        path: ["ac_start_frequency_hz"],
        message: "ac_start_frequency_hz is required for an AC analysis"
      });
    }
    if (experiment.ac_stop_frequency_hz === void 0) {
      context.addIssue({
        code: z220.ZodIssueCode.custom,
        path: ["ac_stop_frequency_hz"],
        message: "ac_stop_frequency_hz is required for an AC analysis"
      });
    }
    if (experiment.ac_sweep_type === "linear" && experiment.ac_sample_count === void 0) {
      context.addIssue({
        code: z220.ZodIssueCode.custom,
        path: ["ac_sample_count"],
        message: "ac_sample_count is required for a linear AC analysis"
      });
    }
    if ((experiment.ac_sweep_type === "decade" || experiment.ac_sweep_type === "octave") && experiment.ac_samples_per_interval === void 0) {
      context.addIssue({
        code: z220.ZodIssueCode.custom,
        path: ["ac_samples_per_interval"],
        message: "ac_samples_per_interval is required for decade and octave AC analyses"
      });
    }
  }
}).describe("Defines a simulation experiment configuration");
expectTypesMatch(true);

// src/simulation/simulation_transient_voltage_graph.ts
import { z as z222 } from "zod";

// src/simulation/simulation_parameter_sweep_coordinate.ts
import { z as z221 } from "zod";
var simulation_parameter_sweep_coordinate = z221.object({
  simulation_parameter_sweep_id: z221.string(),
  sweep_index: z221.number().int().nonnegative(),
  parameter_value: z221.number(),
  parameter_unit: simulation_parameter_unit
});
expectTypesMatch(true);

// src/simulation/simulation_transient_voltage_graph.ts
var simulation_transient_voltage_graph = z222.object({
  type: z222.literal("simulation_transient_voltage_graph"),
  simulation_transient_voltage_graph_id: getZodPrefixedIdWithDefault(
    "simulation_transient_voltage_graph"
  ),
  simulation_experiment_id: z222.string(),
  simulation_voltage_probe_id: z222.string().optional(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  timestamps_ms: z222.array(z222.number()).optional(),
  voltage_levels: z222.array(z222.number()),
  source_component_id: z222.string().optional(),
  subcircuit_connectivity_map_key: z222.string().optional(),
  time_per_step: duration_ms,
  start_time_ms: ms,
  end_time_ms: ms,
  name: z222.string().optional(),
  color: z222.string().optional()
}).describe("Stores voltage measurements over time for a simulation");
expectTypesMatch(true);

// src/simulation/simulation_transient_current_graph.ts
import { z as z223 } from "zod";
var simulation_transient_current_graph = z223.object({
  type: z223.literal("simulation_transient_current_graph"),
  simulation_transient_current_graph_id: getZodPrefixedIdWithDefault(
    "simulation_transient_current_graph"
  ),
  simulation_experiment_id: z223.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  timestamps_ms: z223.array(z223.number()).optional(),
  current_levels: z223.array(z223.number()),
  source_component_id: z223.string().optional(),
  subcircuit_connectivity_map_key: z223.string().optional(),
  time_per_step: duration_ms,
  start_time_ms: ms,
  end_time_ms: ms,
  name: z223.string().optional(),
  color: z223.string().optional()
}).describe("Stores current measurements over time for a simulation");
expectTypesMatch(true);

// src/simulation/simulation_switch.ts
import { z as z224 } from "zod";
var simulation_switch = z224.object({
  type: z224.literal("simulation_switch"),
  simulation_switch_id: getZodPrefixedIdWithDefault("simulation_switch"),
  source_component_id: z224.string().optional(),
  closes_at: ms.optional(),
  opens_at: ms.optional(),
  starts_closed: z224.boolean().optional(),
  switching_frequency: frequency.optional()
}).describe("Defines a switch for simulation timing control");
expectTypesMatch(true);

// src/simulation/simulation_voltage_probe.ts
import { z as z225 } from "zod";
var simulation_voltage_probe = z225.object({
  type: z225.literal("simulation_voltage_probe"),
  simulation_voltage_probe_id: getZodPrefixedIdWithDefault(
    "simulation_voltage_probe"
  ),
  source_component_id: z225.string().optional(),
  name: z225.string().optional(),
  signal_input_source_port_id: z225.string().optional(),
  signal_input_source_net_id: z225.string().optional(),
  reference_input_source_port_id: z225.string().optional(),
  reference_input_source_net_id: z225.string().optional(),
  subcircuit_id: z225.string().optional(),
  color: z225.string().optional()
}).describe(
  "Defines a voltage probe for simulation. If a reference input is not provided, it measures against ground. If a reference input is provided, it measures the differential voltage between two points."
).superRefine((data, ctx) => {
  const is_differential = data.reference_input_source_port_id || data.reference_input_source_net_id;
  if (is_differential) {
    const has_ports = !!data.signal_input_source_port_id || !!data.reference_input_source_port_id;
    const has_nets = !!data.signal_input_source_net_id || !!data.reference_input_source_net_id;
    if (has_ports && has_nets) {
      ctx.addIssue({
        code: z225.ZodIssueCode.custom,
        message: "Cannot mix port and net connections in a differential probe."
      });
    } else if (has_ports) {
      if (!data.signal_input_source_port_id || !data.reference_input_source_port_id) {
        ctx.addIssue({
          code: z225.ZodIssueCode.custom,
          message: "Differential port probe requires both signal_input_source_port_id and reference_input_source_port_id."
        });
      }
    } else if (has_nets) {
      if (!data.signal_input_source_net_id || !data.reference_input_source_net_id) {
        ctx.addIssue({
          code: z225.ZodIssueCode.custom,
          message: "Differential net probe requires both signal_input_source_net_id and reference_input_source_net_id."
        });
      }
    }
  } else {
    if (!!data.signal_input_source_port_id === !!data.signal_input_source_net_id) {
      ctx.addIssue({
        code: z225.ZodIssueCode.custom,
        message: "A voltage probe must have exactly one of signal_input_source_port_id or signal_input_source_net_id."
      });
    }
  }
});
expectTypesMatch(true);

// src/simulation/simulation_current_probe.ts
import { z as z226 } from "zod";
var simulation_current_probe = z226.object({
  type: z226.literal("simulation_current_probe"),
  simulation_current_probe_id: getZodPrefixedIdWithDefault(
    "simulation_current_probe"
  ),
  source_component_id: z226.string().optional(),
  name: z226.string().optional(),
  positive_source_port_id: z226.string().optional(),
  negative_source_port_id: z226.string().optional(),
  positive_source_net_id: z226.string().optional(),
  negative_source_net_id: z226.string().optional(),
  subcircuit_id: z226.string().optional(),
  color: z226.string().optional()
}).describe(
  "Defines a current probe for simulation. It measures current flowing from the positive endpoint to the negative endpoint."
).superRefine((data, ctx) => {
  const hasPositivePort = !!data.positive_source_port_id;
  const hasNegativePort = !!data.negative_source_port_id;
  const hasPositiveNet = !!data.positive_source_net_id;
  const hasNegativeNet = !!data.negative_source_net_id;
  const hasPorts = hasPositivePort || hasNegativePort;
  const hasNets = hasPositiveNet || hasNegativeNet;
  if (hasPorts && hasNets) {
    ctx.addIssue({
      code: z226.ZodIssueCode.custom,
      message: "Cannot mix port and net connections in a current probe."
    });
    return;
  }
  if (hasPorts) {
    if (!hasPositivePort || !hasNegativePort) {
      ctx.addIssue({
        code: z226.ZodIssueCode.custom,
        message: "Current probe using source ports requires both positive_source_port_id and negative_source_port_id."
      });
    }
    return;
  }
  if (hasNets) {
    if (!hasPositiveNet || !hasNegativeNet) {
      ctx.addIssue({
        code: z226.ZodIssueCode.custom,
        message: "Current probe using source nets requires both positive_source_net_id and negative_source_net_id."
      });
    }
    return;
  }
  ctx.addIssue({
    code: z226.ZodIssueCode.custom,
    message: "A current probe must have either positive/negative source port ids or positive/negative source net ids."
  });
});
expectTypesMatch(true);

// src/simulation/simulation_unknown_experiment_error.ts
import { z as z227 } from "zod";
var simulation_unknown_experiment_error = base_circuit_json_error.extend({
  type: z227.literal("simulation_unknown_experiment_error"),
  simulation_unknown_experiment_error_id: getZodPrefixedIdWithDefault(
    "simulation_unknown_experiment_error"
  ),
  error_type: z227.literal("simulation_unknown_experiment_error").default("simulation_unknown_experiment_error"),
  simulation_experiment_id: z227.string().optional(),
  subcircuit_id: z227.string().optional()
}).describe("An unknown error occurred during the simulation experiment.");
expectTypesMatch(true);

// src/simulation/simulation_parameter_sweep.ts
import { z as z228 } from "zod";
var simulation_parameter_type = z228.enum([
  "resistance",
  "capacitance",
  "inductance",
  "voltage",
  "current"
]);
var simulation_parameter_sweep_base = z228.object({
  type: z228.literal("simulation_parameter_sweep"),
  simulation_parameter_sweep_id: getZodPrefixedIdWithDefault(
    "simulation_parameter_sweep"
  ),
  simulation_experiment_id: z228.string(),
  name: z228.string().optional(),
  parameter_values: z228.array(z228.number()).min(1),
  parameter_unit: simulation_parameter_unit
});
var simulation_parameter_sweep = z228.discriminatedUnion("parameter_type", [
  simulation_parameter_sweep_base.extend({
    parameter_type: z228.literal("resistance"),
    resistor_source_component_id: z228.string()
  }),
  simulation_parameter_sweep_base.extend({
    parameter_type: z228.literal("capacitance"),
    capacitor_source_component_id: z228.string()
  }),
  simulation_parameter_sweep_base.extend({
    parameter_type: z228.literal("inductance"),
    inductor_source_component_id: z228.string()
  }),
  simulation_parameter_sweep_base.extend({
    parameter_type: z228.literal("voltage"),
    source_net_id: z228.string()
  }),
  simulation_parameter_sweep_base.extend({
    parameter_type: z228.literal("current"),
    current_source_component_id: z228.string()
  })
]).describe("Repeats a simulation experiment over component parameter values");
expectTypesMatch(
  true
);

// src/simulation/simulation_dc_operating_point_voltage.ts
import { z as z229 } from "zod";
var simulation_dc_operating_point_voltage = z229.object({
  type: z229.literal("simulation_dc_operating_point_voltage"),
  simulation_dc_operating_point_voltage_id: getZodPrefixedIdWithDefault(
    "simulation_dc_operating_point_voltage"
  ),
  simulation_experiment_id: z229.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  simulation_voltage_probe_id: z229.string(),
  voltage: z229.number(),
  name: z229.string().optional(),
  color: z229.string().optional()
});
expectTypesMatch(true);

// src/simulation/simulation_dc_operating_point_current.ts
import { z as z230 } from "zod";
var simulation_dc_operating_point_current = z230.object({
  type: z230.literal("simulation_dc_operating_point_current"),
  simulation_dc_operating_point_current_id: getZodPrefixedIdWithDefault(
    "simulation_dc_operating_point_current"
  ),
  simulation_experiment_id: z230.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  simulation_current_probe_id: z230.string(),
  current: z230.number(),
  name: z230.string().optional(),
  color: z230.string().optional()
});
expectTypesMatch(true);

// src/simulation/simulation_dc_sweep_voltage_graph.ts
import { z as z231 } from "zod";
var simulation_dc_sweep_voltage_graph = z231.object({
  type: z231.literal("simulation_dc_sweep_voltage_graph"),
  simulation_dc_sweep_voltage_graph_id: getZodPrefixedIdWithDefault(
    "simulation_dc_sweep_voltage_graph"
  ),
  simulation_experiment_id: z231.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  simulation_voltage_probe_id: z231.string(),
  sweep_values: z231.array(z231.number()),
  sweep_unit: simulation_dc_sweep_unit,
  voltage_levels: z231.array(z231.number()),
  name: z231.string().optional(),
  color: z231.string().optional()
}).refine(
  (graph) => graph.sweep_values.length === graph.voltage_levels.length,
  {
    message: "sweep_values and voltage_levels must have the same length"
  }
);
expectTypesMatch(true);

// src/simulation/simulation_dc_sweep_current_graph.ts
import { z as z232 } from "zod";
var simulation_dc_sweep_current_graph = z232.object({
  type: z232.literal("simulation_dc_sweep_current_graph"),
  simulation_dc_sweep_current_graph_id: getZodPrefixedIdWithDefault(
    "simulation_dc_sweep_current_graph"
  ),
  simulation_experiment_id: z232.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  simulation_current_probe_id: z232.string(),
  sweep_values: z232.array(z232.number()),
  sweep_unit: simulation_dc_sweep_unit,
  current_levels: z232.array(z232.number()),
  name: z232.string().optional(),
  color: z232.string().optional()
}).refine(
  (graph) => graph.sweep_values.length === graph.current_levels.length,
  {
    message: "sweep_values and current_levels must have the same length"
  }
);
expectTypesMatch(true);

// src/simulation/simulation_ac_sweep_voltage_graph.ts
import { z as z234 } from "zod";

// src/simulation/simulation_complex_sample.ts
import { z as z233 } from "zod";
var simulation_complex_sample = z233.object({
  re: z233.number(),
  im: z233.number()
});
expectTypesMatch(true);

// src/simulation/simulation_ac_sweep_voltage_graph.ts
var simulation_ac_sweep_voltage_graph = z234.object({
  type: z234.literal("simulation_ac_sweep_voltage_graph"),
  simulation_ac_sweep_voltage_graph_id: getZodPrefixedIdWithDefault(
    "simulation_ac_sweep_voltage_graph"
  ),
  simulation_experiment_id: z234.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  simulation_voltage_probe_id: z234.string(),
  frequencies_hz: z234.array(z234.number()),
  complex_voltages: z234.array(simulation_complex_sample),
  name: z234.string().optional(),
  color: z234.string().optional()
}).refine(
  (graph) => graph.frequencies_hz.length === graph.complex_voltages.length,
  {
    message: "frequencies_hz and complex_voltages must have the same length"
  }
);
expectTypesMatch(true);

// src/simulation/simulation_ac_sweep_current_graph.ts
import { z as z235 } from "zod";
var simulation_ac_sweep_current_graph = z235.object({
  type: z235.literal("simulation_ac_sweep_current_graph"),
  simulation_ac_sweep_current_graph_id: getZodPrefixedIdWithDefault(
    "simulation_ac_sweep_current_graph"
  ),
  simulation_experiment_id: z235.string(),
  simulation_parameter_sweep_coordinate: simulation_parameter_sweep_coordinate.optional(),
  simulation_current_probe_id: z235.string(),
  frequencies_hz: z235.array(z235.number()),
  complex_currents: z235.array(simulation_complex_sample),
  name: z235.string().optional(),
  color: z235.string().optional()
}).refine(
  (graph) => graph.frequencies_hz.length === graph.complex_currents.length,
  {
    message: "frequencies_hz and complex_currents must have the same length"
  }
);
expectTypesMatch(true);

// src/simulation/simulation_op_amp.ts
import { z as z236 } from "zod";
var simulation_op_amp = z236.object({
  type: z236.literal("simulation_op_amp"),
  simulation_op_amp_id: getZodPrefixedIdWithDefault("simulation_op_amp"),
  source_component_id: z236.string().optional(),
  inverting_input_source_port_id: z236.string(),
  non_inverting_input_source_port_id: z236.string(),
  output_source_port_id: z236.string(),
  positive_supply_source_port_id: z236.string(),
  negative_supply_source_port_id: z236.string()
}).describe("Defines a simple ideal operational amplifier for simulation");
expectTypesMatch(true);

// src/simulation/simulation_spice_subcircuit.ts
import { z as z237 } from "zod";
var simulation_spice_subcircuit = z237.object({
  type: z237.literal("simulation_spice_subcircuit"),
  simulation_spice_subcircuit_id: getZodPrefixedIdWithDefault(
    "simulation_spice_subcircuit"
  ),
  source_component_id: z237.string(),
  spice_pin_to_source_port_map: z237.record(z237.string(), z237.string()),
  subcircuit_source: z237.string()
}).describe("Defines a custom SPICE subcircuit model for simulation");
expectTypesMatch(
  true
);

// src/simulation/simulation_oscilloscope_trace.ts
import { z as z238 } from "zod";
var hasValue = (value) => value !== void 0;
var simulation_oscilloscope_trace = z238.object({
  type: z238.literal("simulation_oscilloscope_trace"),
  simulation_oscilloscope_trace_id: getZodPrefixedIdWithDefault(
    "simulation_oscilloscope_trace"
  ),
  simulation_transient_voltage_graph_id: z238.string().optional(),
  simulation_transient_current_graph_id: z238.string().optional(),
  simulation_voltage_probe_id: z238.string().optional(),
  simulation_current_probe_id: z238.string().optional(),
  display_name: z238.string().optional(),
  color: z238.string().optional(),
  display_center_value: z238.number().optional(),
  display_center_offset_divs: z238.number().optional(),
  volts_per_div: z238.number().positive().optional(),
  amps_per_div: z238.number().positive().optional()
}).describe(
  "Defines how a simulation measurement is rendered as an oscilloscope-style trace."
).superRefine((data, ctx) => {
  const voltageReferences = [
    data.simulation_transient_voltage_graph_id,
    data.simulation_voltage_probe_id
  ].filter(hasValue).length;
  const currentReferences = [
    data.simulation_transient_current_graph_id,
    data.simulation_current_probe_id
  ].filter(hasValue).length;
  if (voltageReferences + currentReferences !== 1) {
    ctx.addIssue({
      code: z238.ZodIssueCode.custom,
      message: "An oscilloscope trace must reference exactly one voltage graph, current graph, voltage probe, or current probe."
    });
  }
  if (voltageReferences > 0 && data.amps_per_div !== void 0) {
    ctx.addIssue({
      code: z238.ZodIssueCode.custom,
      message: "Voltage oscilloscope traces must use volts_per_div, not amps_per_div."
    });
  }
  if (currentReferences > 0 && data.volts_per_div !== void 0) {
    ctx.addIssue({
      code: z238.ZodIssueCode.custom,
      message: "Current oscilloscope traces must use amps_per_div, not volts_per_div."
    });
  }
});
expectTypesMatch(true);

// src/simulation/simulation_ibis_model.ts
import { z as z239 } from "zod";
var ibisAssetPath = z239.string().min(1).regex(/^(?!\s|[a-z][a-z\d+.-]*:|[/\\])[^\\\u0000-\u001f\u007f]+$/i);
var simulation_ibis_model = z239.object({
  type: z239.literal("simulation_ibis_model"),
  simulation_ibis_model_id: getZodPrefixedIdWithDefault(
    "simulation_ibis_model"
  ),
  source_component_id: z239.string().min(1),
  // Consumers must still apply their own fetch policy to prevent SSRF.
  ibis_model_asset: asset.extend({
    project_relative_path: ibisAssetPath,
    url: z239.string().url().regex(/^https?:\/\//i).or(ibisAssetPath)
  }).describe(
    "Reference to the .ibs file containing the vendor's IBIS models"
  ),
  ibis_component_name: z239.string().min(1).describe("Name of the [Component] section in the IBIS file"),
  ibis_pin_name_to_source_port_id: z239.record(z239.string().min(1), z239.string().min(1)).refine(
    (pins) => Object.keys(pins).length > 0,
    "At least one physical IBIS pin is required"
  ).describe(
    "Maps pin names from the IBIS [Pin] table, such as A1 or 12, to physical source_port_id values"
  ),
  ibis_pin_name_to_model_name: z239.record(z239.string().min(1), z239.string().min(1)).optional().describe(
    "Maps an IBIS pin name to the selected [Model] name when its [Model Selector] has multiple buffers"
  ),
  ibis_pin_name_to_reference_source_port_ids: z239.record(
    z239.string().min(1),
    z239.object({
      pullup_reference_source_port_id: z239.string().min(1).optional(),
      pulldown_reference_source_port_id: z239.string().min(1).optional(),
      power_clamp_reference_source_port_id: z239.string().min(1).optional(),
      ground_clamp_reference_source_port_id: z239.string().min(1).optional(),
      external_reference_source_port_id: z239.string().min(1).optional()
    }).strict()
  ).optional().describe(
    "Maps each IBIS signal pin name to the physical source ports used as its buffer supply/clamp references"
  )
}).strict().superRefine((model, context) => {
  const boundPins = new Set(
    Object.keys(model.ibis_pin_name_to_source_port_id)
  );
  for (const field of [
    "ibis_pin_name_to_model_name",
    "ibis_pin_name_to_reference_source_port_ids"
  ]) {
    for (const pin of Object.keys(model[field] ?? {})) {
      if (!boundPins.has(pin)) {
        context.addIssue({
          code: z239.ZodIssueCode.custom,
          path: [field, pin],
          message: `IBIS pin "${pin}" must be bound in ibis_pin_name_to_source_port_id`
        });
      }
    }
  }
}).describe(
  "Attaches an IBIS component and its physical pin bindings to a source component"
);

// src/simulation/simulation_eye_diagram.ts
import { z as z240 } from "zod";
var simulation_eye_diagram = z240.object({
  type: z240.literal("simulation_eye_diagram"),
  simulation_eye_diagram_id: getZodPrefixedIdWithDefault(
    "simulation_eye_diagram"
  ),
  name: z240.string().trim().min(1),
  simulation_pcb_transient_channel_simulation_id: z240.string().min(1),
  simulation_pcb_driver_receiver_channel_ids: z240.array(z240.string().min(1)).min(1).optional(),
  start_time_ms: ms.refine((value) => value >= 0).optional(),
  end_time_ms: ms.refine((value) => value > 0).optional()
}).strict().refine(
  (eye) => eye.start_time_ms === void 0 || eye.end_time_ms === void 0 || eye.end_time_ms > eye.start_time_ms,
  { path: ["end_time_ms"], message: "Eye window end must follow its start" }
).describe("Selects driven channels and an optional eye measurement window");
expectTypesMatch(
  true
);

// src/simulation/simulation_return_current_contact.ts
import { z as z241 } from "zod";
var contact_position = z241.object({
  x: z241.number().finite(),
  y: z241.number().finite(),
  layer: layer_ref
});
var simulation_return_current_contact = z241.discriminatedUnion("contact_type", [
  contact_position.extend({
    contact_type: z241.literal("pcb_port"),
    pcb_port_id: z241.string().min(1)
  }),
  contact_position.extend({
    contact_type: z241.literal("pcb_via"),
    pcb_via_id: z241.string().min(1)
  }),
  contact_position.extend({
    contact_type: z241.literal("pcb_copper_pour"),
    pcb_copper_pour_id: z241.string().min(1)
  })
]).describe("Identifies the reference conductor at a return-current contact");
expectTypesMatch(true);

// src/simulation/simulation_terminal_port.ts
import { z as z242 } from "zod";
var simulation_terminal_port = z242.object({
  signal_pcb_port_id: z242.string().min(1),
  reference_pcb_port_id: z242.string().min(1).optional(),
  reference_layer: layer_ref,
  resistance: z242.number().finite().positive()
}).describe(
  "A two-terminal return-current excitation port with resistance in ohms"
);
expectTypesMatch(true);

// src/simulation/simulation_return_current_excitation.ts
import { z as z243 } from "zod";
var simulation_return_current_excitation = z243.object({
  type: z243.literal("simulation_return_current_excitation"),
  simulation_return_current_excitation_id: getZodPrefixedIdWithDefault(
    "simulation_return_current_excitation"
  ),
  simulation_experiment_id: z243.string().min(1),
  pcb_trace_id: z243.string().min(1),
  ground_source_net_id: z243.string().min(1),
  current: z243.number().finite(),
  return_source: simulation_return_current_contact,
  return_sink: simulation_return_current_contact,
  source_port: simulation_terminal_port.optional(),
  load_port: simulation_terminal_port.optional()
}).describe(
  "Excites a signal trace with signed current in amperes, peak for AC; return_source is near the load and return_sink near the driver for positive current"
);
expectTypesMatch(true);

// src/simulation/simulation_pcb_return_current_result.ts
import { z as z244 } from "zod";
var simulation_pcb_return_current_result = z244.object({
  type: z244.literal("simulation_pcb_return_current_result"),
  simulation_pcb_return_current_result_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_return_current_result"
  ),
  simulation_experiment_id: z244.string().min(1),
  pcb_board_id: z244.string().min(1),
  simulation_return_current_excitation_ids: z244.array(z244.string().min(1)).min(1).refine(
    (ids2) => new Set(ids2).size === ids2.length,
    "Excitation IDs must be unique"
  ),
  frequency_hz: z244.number().finite().positive().optional()
}).describe(
  "A PCB return-current result at one frequency, or a frequency-independent result when frequency_hz is absent"
);
expectTypesMatch(true);

// src/simulation/simulation_return_current_asset.ts
import { z as z245 } from "zod";
function createSimulationReturnCurrentAssetSchema(mimetypes) {
  return asset.extend({
    project_relative_path: z245.string().min(1),
    url: z245.string().url()
  }).superRefine((value, context) => {
    if (!mimetypes.includes(value.mimetype)) {
      context.addIssue({
        code: z245.ZodIssueCode.custom,
        path: ["mimetype"],
        message: `Expected one of: ${mimetypes.join(", ")}`
      });
    }
    if (value.url.startsWith("data:")) {
      const mediaType = /^data:([^;,]*)(?:;[^,]*)?,/i.exec(value.url)?.[1];
      if (mediaType?.toLowerCase() !== value.mimetype) {
        context.addIssue({
          code: z245.ZodIssueCode.custom,
          path: ["url"],
          message: "Data URL media type must match asset.mimetype"
        });
      }
    }
  });
}
var simulation_return_current_field_asset = createSimulationReturnCurrentAssetSchema([
  "application/json",
  "application/gzip"
]);
var simulation_return_current_image_asset = createSimulationReturnCurrentAssetSchema(["image/png", "image/webp"]);

// src/simulation/simulation_pcb_return_current_field.ts
import { z as z246 } from "zod";
var simulation_pcb_return_current_field = z246.object({
  type: z246.literal("simulation_pcb_return_current_field"),
  simulation_pcb_return_current_field_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_return_current_field"
  ),
  simulation_pcb_return_current_result_id: z246.string().min(1),
  layer: layer_ref,
  source_net_id: z246.string().min(1),
  field_type: z246.enum(["real", "complex_phasor"]),
  min_x: z246.number().finite(),
  min_y: z246.number().finite(),
  columns: z246.number().int().positive().safe(),
  rows: z246.number().int().positive().safe(),
  cell_width: z246.number().finite().positive(),
  cell_height: z246.number().finite().positive(),
  copper_thickness: z246.number().finite().positive(),
  data_format: z246.literal("simulation_return_current_grid_json_v1"),
  field_asset: simulation_return_current_field_asset
}).superRefine((field, context) => {
  if (!Number.isSafeInteger(field.columns * field.rows)) {
    context.addIssue({
      code: z246.ZodIssueCode.custom,
      path: ["columns"],
      message: "The grid cell count must be a safe integer"
    });
  }
}).describe(
  "A sampled sheet-current field in A/mm, using plain or gzipped JSON Asset URLs; dimensions are PCB millimeters"
);
expectTypesMatch(true);

// src/simulation/simulation_return_current_grid_json.ts
import { z as z247 } from "zod";
var channel = z247.array(z247.number().finite().nullable()).min(1);
var simulation_return_current_grid_json = z247.discriminatedUnion("field_type", [
  z247.object({
    field_type: z247.literal("real"),
    sheet_current_x: channel,
    sheet_current_y: channel
  }),
  z247.object({
    field_type: z247.literal("complex_phasor"),
    sheet_current_x_real: channel,
    sheet_current_x_imag: channel,
    sheet_current_y_real: channel,
    sheet_current_y_imag: channel
  })
]).superRefine((grid, context) => {
  const channels = grid.field_type === "real" ? [grid.sheet_current_x, grid.sheet_current_y] : [
    grid.sheet_current_x_real,
    grid.sheet_current_x_imag,
    grid.sheet_current_y_real,
    grid.sheet_current_y_imag
  ];
  const first = channels[0];
  if (channels.some((values) => values.length !== first.length)) {
    context.addIssue({
      code: z247.ZodIssueCode.custom,
      message: "Current channels must have equal lengths"
    });
    return;
  }
  for (let index = 0; index < first.length; index++) {
    const masked = first[index] === null;
    if (channels.some((values) => values[index] === null !== masked)) {
      context.addIssue({
        code: z247.ZodIssueCode.custom,
        message: `Cell ${index} must be null in every channel or finite in every channel`
      });
      return;
    }
  }
}).describe(
  "Decoded real or complex sheet-current arrays with a shared conductor mask"
);
expectTypesMatch(true);
function getSimulationReturnCurrentGridJsonSchema(field) {
  const count = field.columns * field.rows;
  if (!Number.isSafeInteger(field.columns) || field.columns <= 0 || !Number.isSafeInteger(field.rows) || field.rows <= 0 || !Number.isSafeInteger(count))
    throw new Error("Grid dimensions must be positive safe integers");
  return simulation_return_current_grid_json.superRefine((grid, context) => {
    if (grid.field_type !== field.field_type) {
      context.addIssue({
        code: z247.ZodIssueCode.custom,
        path: ["field_type"],
        message: "Decoded field_type must match the parent field"
      });
    }
    const first = grid.field_type === "real" ? grid.sheet_current_x : grid.sheet_current_x_real;
    if (first.length !== count) {
      context.addIssue({
        code: z247.ZodIssueCode.custom,
        message: `Each current channel must have ${count} entries (columns * rows)`
      });
    }
  });
}

// src/simulation/simulation_pcb_return_current_heatmap.ts
import { z as z248 } from "zod";
var simulation_pcb_return_current_heatmap = z248.object({
  type: z248.literal("simulation_pcb_return_current_heatmap"),
  simulation_pcb_return_current_heatmap_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_return_current_heatmap"
  ),
  simulation_pcb_return_current_result_id: z248.string().min(1),
  layer: layer_ref,
  source_net_id: z248.string().min(1),
  min_x: z248.number().finite(),
  min_y: z248.number().finite(),
  max_x: z248.number().finite(),
  max_y: z248.number().finite(),
  image_asset: simulation_return_current_image_asset
}).superRefine((heatmap, context) => {
  for (const axis of ["x", "y"]) {
    if (heatmap[`max_${axis}`] <= heatmap[`min_${axis}`]) {
      context.addIssue({
        code: z248.ZodIssueCode.custom,
        path: [`max_${axis}`],
        message: "Heatmap bounds must have positive width and height"
      });
    }
  }
}).describe(
  "A transparent PNG/WebP current-density overlay in A/mm\xB2; the top-left pixel maps to (min_x, max_y)"
);
expectTypesMatch(true);

// src/simulation/simulation_pcb_return_current_marker.ts
import { z as z249 } from "zod";
var marker_base = z249.object({
  type: z249.literal("simulation_pcb_return_current_marker"),
  simulation_pcb_return_current_marker_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_return_current_marker"
  ),
  simulation_pcb_return_current_result_id: z249.string().min(1),
  role: z249.enum([
    "signal_source",
    "signal_load",
    "return_source",
    "return_sink",
    "signal_transition",
    "return_transition"
  ]),
  label: z249.string().optional(),
  label_x: z249.number().finite().optional(),
  label_y: z249.number().finite().optional()
});
var simulation_pcb_return_current_marker = z249.discriminatedUnion("target_type", [
  marker_base.extend({
    target_type: z249.literal("pcb_port"),
    pcb_port_id: z249.string().min(1),
    layer: layer_ref
  }),
  marker_base.extend({
    target_type: z249.literal("pcb_via"),
    pcb_via_id: z249.string().min(1),
    from_layer: layer_ref,
    to_layer: layer_ref
  })
]).superRefine((marker, context) => {
  if (marker.label_x === void 0 !== (marker.label_y === void 0)) {
    context.addIssue({
      code: z249.ZodIssueCode.custom,
      path: ["label_x"],
      message: "label_x and label_y must be provided together"
    });
  }
  if (marker.target_type === "pcb_via" && marker.from_layer === marker.to_layer) {
    context.addIssue({
      code: z249.ZodIssueCode.custom,
      path: ["to_layer"],
      message: "A via transition must connect distinct layers"
    });
  }
}).describe(
  "A signal/return port or via highlight; markers do not assert measured via-transfer currents"
);
expectTypesMatch(true);

// src/simulation/simulation_pcb_transient_channel_simulation.ts
import { z as z250 } from "zod";
var simulation_pcb_transient_channel_simulation = z250.object({
  type: z250.literal("simulation_pcb_transient_channel_simulation"),
  simulation_pcb_transient_channel_simulation_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_transient_channel_simulation"
  ),
  name: z250.string().min(1).optional(),
  bit_rate_bps: z250.number().finite().positive(),
  duration_ms: ms.refine((value) => value > 0).optional(),
  allow_unrouted_traces: z250.boolean(),
  aggressor_pattern: z250.string().trim().min(1).optional(),
  aggressor_disabled: z250.boolean().optional()
}).describe("Defines a PCB transient channel simulation run");
expectTypesMatch(true);

// src/simulation/simulation_pcb_driver_receiver_channel.ts
import { z as z251 } from "zod";
var signal_endpoint = z251.union([
  z251.object({
    source_port_id: z251.string().min(1),
    ibis_model_name: z251.string().min(1).optional()
  }).strict(),
  z251.object({
    p_source_port_id: z251.string().min(1),
    n_source_port_id: z251.string().min(1),
    p_ibis_model_name: z251.string().min(1).optional(),
    n_ibis_model_name: z251.string().min(1).optional()
  }).strict()
]).refine(
  (endpoint) => "source_port_id" in endpoint || endpoint.p_source_port_id !== endpoint.n_source_port_id,
  {
    path: ["n_source_port_id"],
    message: "Differential endpoints require distinct P and N ports"
  }
);
var simulation_pcb_driver_receiver_channel = z251.object({
  type: z251.literal("simulation_pcb_driver_receiver_channel"),
  simulation_pcb_driver_receiver_channel_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_driver_receiver_channel"
  ),
  simulation_pcb_transient_channel_simulation_id: z251.string().min(1),
  name: z251.string().min(1),
  driver: signal_endpoint,
  receivers: z251.array(signal_endpoint).min(1),
  bit_rate_bps: z251.number().finite().positive(),
  pattern: z251.string().min(1),
  seed: z251.number().finite().int().positive().optional(),
  offset_ms: ms.refine((value) => value >= 0),
  driver_disabled: z251.boolean().optional()
}).strict().refine(
  (signal) => signal.receivers.every(
    (receiver) => "source_port_id" in receiver === "source_port_id" in signal.driver
  ),
  { path: ["receivers"], message: "Receivers must have the driver's shape" }
).refine(
  (channel2) => {
    const order = /^prbs(7|15|31)$/.exec(channel2.pattern)?.[1];
    return channel2.seed === void 0 || !order || channel2.seed <= 2 ** Number(order) - 1;
  },
  { path: ["seed"], message: "Seed must fit the PRBS pattern" }
).describe(
  "Defines resolved driver and receiver ports and traffic for one PCB channel"
);
expectTypesMatch(true);
expectTypesMatch(true);

// src/simulation/simulation_signal_waveform_result.ts
import { z as z252 } from "zod";
var samples = z252.object({
  timestamps_ms: z252.array(z252.number().finite().nonnegative()).min(1),
  voltage_levels: z252.array(z252.number().finite()).min(1)
});
function validateSamples(data, context) {
  if (data.timestamps_ms.length !== data.voltage_levels.length) {
    context.addIssue({
      code: z252.ZodIssueCode.custom,
      path: ["voltage_levels"],
      message: "Each timestamp must have a voltage sample"
    });
  }
  if (data.timestamps_ms.some(
    (time2, index, times) => index > 0 && time2 <= times[index - 1]
  )) {
    context.addIssue({
      code: z252.ZodIssueCode.custom,
      path: ["timestamps_ms"],
      message: "Sample timestamps must be strictly increasing"
    });
  }
}
var simulation_signal_waveform_result = samples.extend({
  type: z252.literal("simulation_signal_waveform_result"),
  simulation_signal_waveform_result_id: getZodPrefixedIdWithDefault(
    "simulation_signal_waveform_result"
  ),
  simulation_pcb_driver_receiver_channel_id: z252.string().min(1),
  idle_voltage_v: z252.number().finite().optional(),
  source_port_id: z252.string().min(1)
}).refine((waveform) => waveform.timestamps_ms[0] === 0, {
  path: ["timestamps_ms", 0],
  message: "Sample timestamps must start at zero"
}).superRefine(validateSamples).describe(
  "Stores near-end or far-end signal voltage samples in milliseconds and volts"
);
expectTypesMatch(true);

// src/simulation/simulation_pcb_transient_channel_result.ts
import { z as z253 } from "zod";
var matrix = z253.array(z253.array(z253.number().finite()));
var simulation_pcb_transient_channel_result = z253.object({
  type: z253.literal("simulation_pcb_transient_channel_result"),
  simulation_pcb_transient_channel_result_id: getZodPrefixedIdWithDefault(
    "simulation_pcb_transient_channel_result"
  ),
  simulation_pcb_transient_channel_simulation_id: z253.string().min(1),
  conductors: z253.array(
    z253.object({
      simulation_pcb_driver_receiver_channel_id: z253.string().min(1),
      source_port_id: z253.string().min(1)
    }).strict()
  ).min(1),
  matrices: z253.array(
    z253.object({
      frequency_hz: z253.number().finite().positive(),
      resistance_ohms: matrix,
      inductance_henries: matrix,
      capacitance_farads: matrix,
      conductance_siemens: matrix
    })
  ).min(1)
}).superRefine((result, context) => {
  const size2 = result.conductors.length;
  for (const [index, entry] of result.matrices.entries()) {
    if (index > 0 && entry.frequency_hz <= result.matrices[index - 1].frequency_hz) {
      context.addIssue({
        code: z253.ZodIssueCode.custom,
        path: ["matrices", index, "frequency_hz"],
        message: "Frequencies must be unique and increasing"
      });
    }
    for (const field of [
      "resistance_ohms",
      "inductance_henries",
      "capacitance_farads",
      "conductance_siemens"
    ]) {
      if (entry[field].length !== size2 || entry[field].some((row) => row.length !== size2)) {
        context.addIssue({
          code: z253.ZodIssueCode.custom,
          path: ["matrices", index, field],
          message: "Matrix dimensions must match conductors"
        });
      }
    }
    for (const field of [
      "capacitance_farads",
      "conductance_siemens"
    ]) {
      const values = entry[field];
      const tolerance = values.reduce(
        (max, row) => row.reduce((max2, value) => Math.max(max2, Math.abs(value)), max),
        0
      ) * 1e-9;
      if (values.some(
        (row, i) => row.some(
          (value, j) => j < i && Math.abs(value - (values[j]?.[i] ?? value)) > tolerance
        )
      )) {
        context.addIssue({
          code: z253.ZodIssueCode.custom,
          path: ["matrices", index, field],
          message: "Maxwell matrices must be symmetric"
        });
      }
      if (entry[field].some(
        (row, i) => row.some((value, j) => i === j ? value < 0 : value > 0)
      )) {
        context.addIssue({
          code: z253.ZodIssueCode.custom,
          path: ["matrices", index, field],
          message: "Maxwell matrices require nonnegative diagonals and nonpositive mutual entries"
        });
      }
    }
  }
  const portsBySignal = /* @__PURE__ */ new Map();
  for (const {
    simulation_pcb_driver_receiver_channel_id,
    source_port_id
  } of result.conductors) {
    portsBySignal.set(simulation_pcb_driver_receiver_channel_id, [
      ...portsBySignal.get(simulation_pcb_driver_receiver_channel_id) ?? [],
      source_port_id
    ]);
  }
  if ([...portsBySignal.values()].some(
    (ports) => ports.length > 2 || new Set(ports).size !== ports.length
  )) {
    context.addIssue({
      code: z253.ZodIssueCode.custom,
      path: ["conductors"],
      message: "Each signal must list one conductor or two distinct source ports"
    });
  }
}).describe(
  "Stores coupled resistance, inductance, conductance and capacitance totals at each frequency in physical conductor order"
);
expectTypesMatch(true);

// src/any_circuit_element.ts
import { z as z274 } from "zod";

// src/drawing/drawing_page.ts
import { z as z255 } from "zod";

// src/drawing/drawing_page_size.ts
import { z as z254 } from "zod";
var drawingPageSizes = {
  iso_a0: [1189, 841],
  iso_a1: [841, 594],
  iso_a2: [594, 420],
  iso_a3: [420, 297],
  iso_a4: [297, 210],
  ansi_a: [279.4, 215.9],
  ansi_b: [431.8, 279.4],
  ansi_c: [558.8, 431.8],
  ansi_d: [863.6, 558.8],
  ansi_e: [1117.6, 863.6]
};
var drawing_page_size = z254.enum([
  "iso_a0",
  "iso_a1",
  "iso_a2",
  "iso_a3",
  "iso_a4",
  "ansi_a",
  "ansi_b",
  "ansi_c",
  "ansi_d",
  "ansi_e"
]);
function getDrawingPageDimensions(size2, orientation = "landscape") {
  const [width, height] = drawingPageSizes[size2];
  return orientation === "portrait" ? { width: height, height: width } : { width, height };
}

// src/drawing/drawing_page.ts
var drawing_page = z255.object({
  type: z255.literal("drawing_page"),
  drawing_page_id: z255.string().min(1),
  name: z255.string().optional(),
  display_name: z255.string().optional(),
  page_size: drawing_page_size.optional(),
  orientation: z255.enum(["landscape", "portrait"]).optional(),
  width: z255.number().finite().positive(),
  height: z255.number().finite().positive(),
  anchor_alignment: ninePointAnchor.optional()
}).superRefine((page, ctx) => {
  if (!page.page_size) {
    if (page.orientation)
      ctx.addIssue({
        code: "custom",
        path: ["orientation"],
        message: "Orientation requires page_size; custom pages use explicit dimensions"
      });
    return;
  }
  const expected = getDrawingPageDimensions(page.page_size, page.orientation);
  if (Math.abs(page.width - expected.width) > 1e-6 || Math.abs(page.height - expected.height) > 1e-6)
    ctx.addIssue({
      code: "custom",
      path: ["page_size"],
      message: "Dimensions must match the named sheet size and orientation"
    });
}).describe(
  "A paper-space drawing page containing configured part views. Dimensions are mm."
);
expectTypesMatch(true);

// src/drawing/drawing_part_view.ts
import { z as z256 } from "zod";
var drawing_part_view_direction = z256.enum([
  "x_positive",
  "x_negative",
  "y_positive",
  "y_negative",
  "z_positive",
  "z_negative",
  "isometric"
]);
var drawing_section_plane = z256.object({
  axis: z256.enum(["x", "y", "z"]),
  offset: z256.number().finite(),
  keep_side: z256.enum(["less", "greater"]),
  hatch_spacing: z256.number().finite().positive().optional()
});
var drawing_part_view_base = z256.object({
  type: z256.literal("drawing_part_view"),
  drawing_part_view_id: z256.string().min(1),
  drawing_page_id: z256.string().min(1),
  source_group_id: z256.string().min(1).optional(),
  source_component_ids: z256.array(z256.string().min(1)).optional(),
  drawing_assembly_stage_id: z256.string().trim().min(1).optional(),
  drawing_explosion_id: z256.never().optional(),
  moves: z256.never().optional(),
  factor: z256.never().optional(),
  show_trails: z256.never().optional(),
  name: z256.string().optional(),
  display_name: z256.string().optional(),
  direction: drawing_part_view_direction,
  center: z256.object({ x: z256.number().finite(), y: z256.number().finite() }),
  width: z256.number().finite().positive(),
  height: z256.number().finite().positive(),
  scale: z256.number().finite().positive().optional(),
  show_hidden_edges: z256.boolean().optional(),
  section: drawing_section_plane.optional()
});
var drawing_part_view = drawing_part_view_base.refine(
  (view) => !view.drawing_assembly_stage_id || !view.source_group_id && !view.source_component_ids,
  "Use drawing stage membership instead of mixing assembly and legacy selectors"
).describe(
  "A configured orthographic view of selected assembly geometry. Paper coordinates are mm, relative to the drawing page anchor, +X right/+Y up. Directions and section planes use CAD world coordinates in mm with +Z up."
);
expectTypesMatch(
  true
);
expectTypesMatch(true);

// src/drawing/drawing_page_title_block.ts
import { z as z257 } from "zod";
var drawing_page_title_block = z257.object({
  type: z257.literal("drawing_page_title_block"),
  drawing_page_title_block_id: z257.string().min(1),
  drawing_page_id: z257.string().min(1),
  title: z257.string().min(1),
  legal_owner: z257.string().optional(),
  identification_number: z257.string().optional(),
  revision_index: z257.string().optional(),
  date_of_issue: z257.string().optional(),
  creator: z257.string().optional(),
  approval_person: z257.string().optional(),
  sheet_number: z257.number().int().positive().optional(),
  number_of_sheets: z257.number().int().positive().optional()
}).refine(
  (block) => block.sheet_number == null || block.number_of_sheets == null || block.sheet_number <= block.number_of_sheets,
  {
    message: "sheet_number must not exceed number_of_sheets",
    path: ["sheet_number"]
  }
);
expectTypesMatch(true);

// src/drawing/drawing_dimension_line.ts
import { z as z258 } from "zod";
var paper_point = z258.object({
  x: z258.number().finite(),
  y: z258.number().finite()
});
var drawing_dimension_line = z258.object({
  type: z258.literal("drawing_dimension_line"),
  drawing_dimension_line_id: z258.string().trim().min(1),
  drawing_part_view_id: z258.string().trim().min(1).optional(),
  drawing_explosion_view_id: z258.string().trim().min(1).optional(),
  start: paper_point,
  end: paper_point,
  text: z258.string().refine(
    (text) => text.trim().length > 0,
    "Dimension text must not be blank"
  ),
  edge_ref_start: paper_point.optional(),
  edge_ref_end: paper_point.optional(),
  edge_ref_name: z258.string().refine(
    (name) => name.trim().length > 0,
    "Edge reference name must not be blank"
  ).optional(),
  name: z258.string().trim().min(1).optional()
}).refine(
  (line) => line.start.x !== line.end.x || line.start.y !== line.end.y,
  { message: "Dimension line endpoints must be distinct", path: ["end"] }
).refine(
  (r) => r.drawing_part_view_id !== void 0 !== (r.drawing_explosion_view_id !== void 0),
  "Provide exactly one drawing part or explosion view reference"
).describe(
  "A resolved dimension annotation associated with a drawing part view. start/end and optional edge_ref_start/edge_ref_end use page-anchor-relative paper mm, +X right/+Y up. Core resolves model measurement and formats the required text before emitting this record; renderers draw the supplied line, text and optional witness attachments without resolving native geometry or deriving values from paper length. Each witness attachment is independently optional. edge_ref_name is optional exact nonblank model-feature metadata, never a geometry definition or a rendering dependency."
);
expectTypesMatch(
  true
);

// src/drawing/drawing_assembly_stage.ts
import { z as z259 } from "zod";
var ids = z259.array(z259.string().trim().min(1)).min(1);
var drawing_part_selection = z259.object({
  source_component_ids: ids.optional(),
  pcb_board_ids: ids.optional(),
  includes_stage_ids: ids.optional()
});
var has_drawing_part_selection = (s) => Boolean(
  s.source_component_ids?.length || s.pcb_board_ids?.length || s.includes_stage_ids?.length
);
var drawing_assembly_stage = drawing_part_selection.extend({
  type: z259.literal("drawing_assembly_stage"),
  drawing_assembly_stage_id: z259.string().trim().min(1),
  name: z259.string().trim().min(1),
  display_name: z259.string().optional()
}).refine(
  has_drawing_part_selection,
  "Drawing stage requires explicit membership"
).describe(
  "A reusable set of parts for drawing views, including PCB substrates and nested drawing stages. Membership is compositional, not sequential playback. Consumers validate references and reject cycles. Existing cad_explosion_stage playback is unaffected."
);
expectTypesMatch(
  true
);
expectTypesMatch(
  true
);

// src/drawing/drawing_annotation_position.ts
import { z as z260 } from "zod";
var drawing_paper_position = z260.object({
  x: z260.number().finite().optional(),
  y: z260.number().finite().optional()
});
function validate_drawing_annotation_position(position2, offsets, ctx) {
  for (const [axis, offset] of [
    ["x", "x_offset_from_view_center"],
    ["y", "y_offset_from_view_center"]
  ]) {
    if (position2?.[axis] !== void 0 === (offsets[offset] !== void 0))
      ctx.addIssue({
        code: "custom",
        path: [offset],
        message: `Provide exactly one paper ${axis} coordinate or ${offset}`
      });
  }
}

// src/drawing/drawing_part_label.ts
import { z as z261 } from "zod";
var drawing_part_label = drawing_part_selection.extend({
  type: z261.literal("drawing_part_label"),
  drawing_part_label_id: z261.string().trim().min(1),
  drawing_part_view_id: z261.string().trim().min(1).optional(),
  drawing_explosion_view_id: z261.string().trim().min(1).optional(),
  text: z261.string().refine((s) => s.trim().length > 0, "Label text must not be blank"),
  anchor: z261.object({
    x: z261.number().finite(),
    y: z261.number().finite(),
    z: z261.number().finite()
  }),
  label_position: drawing_paper_position.optional(),
  x_offset_from_view_center: z261.number().finite().optional(),
  y_offset_from_view_center: z261.number().finite().optional()
}).superRefine(
  (r, ctx) => validate_drawing_annotation_position(r.label_position, r, ctx)
).refine(has_drawing_part_selection, "Part label requires explicit membership").refine(
  (r) => r.drawing_part_view_id !== void 0 !== (r.drawing_explosion_view_id !== void 0),
  "Provide exactly one drawing part or explosion view reference"
).describe(
  "A leader annotation attached to selected parts. anchor is an assembled CAD-world point in mm (+Z up), translated with its target. label_position uses page-anchor-relative paper mm (+X right, +Y up); x_offset_from_view_center/y_offset_from_view_center position text relative to its parent view. Each axis requires exactly one mode. Selected parts must be visible and share a displacement. Labels are authored; automatic placement and occlusion detection are not implied."
);
expectTypesMatch(true);

// src/drawing/drawing_page_note.ts
import { z as z262 } from "zod";
var drawing_page_note = z262.object({
  type: z262.literal("drawing_page_note"),
  drawing_page_note_id: z262.string().trim().min(1),
  drawing_page_id: z262.string().trim().min(1),
  position: drawing_paper_position.optional(),
  x_offset_from_view_center: z262.number().finite().optional(),
  y_offset_from_view_center: z262.number().finite().optional(),
  drawing_part_view_id: z262.string().trim().min(1).optional(),
  drawing_explosion_view_id: z262.string().trim().min(1).optional(),
  text: z262.string().refine((s) => s.trim().length > 0, "Note text must not be blank"),
  font_size: z262.number().finite().positive().optional()
}).superRefine((r, ctx) => {
  validate_drawing_annotation_position(r.position, r, ctx);
  const hasView = r.drawing_part_view_id !== void 0 || r.drawing_explosion_view_id !== void 0;
  if (r.drawing_part_view_id !== void 0 && r.drawing_explosion_view_id !== void 0)
    ctx.addIssue({
      code: "custom",
      message: "Provide at most one view reference"
    });
  if ((r.x_offset_from_view_center !== void 0 || r.y_offset_from_view_center !== void 0) && !hasView)
    ctx.addIssue({
      code: "custom",
      message: "View-center offsets require a view reference"
    });
}).describe(
  "Plain text on a drawing sheet. position is the left text baseline relative to the page anchor in paper mm (+X right, +Y up). Each axis may instead use x_offset_from_view_center/y_offset_from_view_center, requiring a part or explosion view on the same page. font_size is paper mm, default 2.7. Consumers validate the page reference and note position; text is escaped, never markup."
);
expectTypesMatch(true);

// src/drawing/drawing_explosion_view.ts
import { z as z263 } from "zod";
var drawing_explosion_move = drawing_part_selection.extend({
  translation: z263.object({
    x: z263.number().finite(),
    y: z263.number().finite(),
    z: z263.number().finite()
  })
}).refine(
  has_drawing_part_selection,
  "Explosion move requires explicit membership"
);
expectTypesMatch(
  true
);
var drawing_explosion_view = drawing_part_view_base.omit({ drawing_part_view_id: true }).extend({
  type: z263.literal("drawing_explosion_view"),
  drawing_explosion_view_id: z263.string().trim().min(1),
  drawing_assembly_stage_id: z263.string().trim().min(1),
  moves: z263.array(drawing_explosion_move).min(1),
  factor: z263.number().finite().min(0).max(1).optional(),
  show_trails: z263.boolean().optional(),
  source_group_id: z263.never().optional(),
  source_component_ids: z263.never().optional()
}).describe(
  "An orthographic exploded drawing viewport. Requires a drawing stage for membership and inline moves for the pose. Moves are simultaneous CAD-world translations from assembled placement, multiplied by factor (default 1); factor 0 restores assembly. Move targets must not overlap. show_trails defaults false. Shares paper layout, direction, scale, hidden-edge and section controls with drawing_part_view. CAD coordinates use mm with +Z up; paper coordinates use mm with +X right/+Y up."
);
expectTypesMatch(
  true
);

// src/drawing/drawing_wiring_harness_view.ts
import { z as z264 } from "zod";
var drawing_wiring_harness_view = z264.object({
  type: z264.literal("drawing_wiring_harness_view"),
  drawing_wiring_harness_view_id: z264.string().trim().min(1),
  drawing_page_id: z264.string().min(1),
  cad_cable_id: z264.string().min(1),
  name: z264.string().optional(),
  display_name: z264.string().optional(),
  center: z264.object({ x: z264.number().finite(), y: z264.number().finite() }),
  width: z264.number().finite().positive(),
  height: z264.number().finite().positive(),
  scale: z264.number().finite().positive().optional()
}).describe(
  "A flattened view of one cad_cable for cable manufacturing: from-end connector at paper left, to-end connector at paper right, wire exits facing each other, one line per cad_cable_wire. The cable lies flat and untwisted, so both connectors show the same face: from-end pin 1 is at paper top and to-end pin 1 at paper bottom. Connector designators, end pin numbers and the nominal length dimension are derived from the cable. Paper coordinates are mm, relative to the drawing page anchor, +X right/+Y up. scale applies to connector geometry only; the drawn cable span is schematic and never to scale. The cable's 3D path is not used."
);
expectTypesMatch(true);

// src/drawing/drawing_table.ts
import { z as z265 } from "zod";
var drawing_table = z265.object({
  type: z265.literal("drawing_table"),
  drawing_table_id: z265.string().trim().min(1),
  drawing_page_id: z265.string().min(1),
  name: z265.string().optional(),
  anchor_position: z265.object({
    x: z265.number().finite(),
    y: z265.number().finite()
  }),
  anchor_alignment: ninePointAnchor,
  column_widths: z265.array(z265.number().finite().positive()).min(1),
  row_heights: z265.array(z265.number().finite().positive()).min(1)
}).describe(
  "A table on a drawing sheet, such as a parts list or a wiring list. anchor_alignment names the point of the table's outer rectangle that sits at anchor_position, in page-anchor-relative paper mm, +X right/+Y up. column_widths run left to right and row_heights top to bottom, in paper mm. Content is carried by drawing_table_cell records; a table states layout only and derives nothing from other elements."
);
expectTypesMatch(true);

// src/drawing/drawing_table_cell.ts
import { z as z266 } from "zod";
var cell_index = z266.number().int().nonnegative().safe();
var drawing_table_cell = z266.object({
  type: z266.literal("drawing_table_cell"),
  drawing_table_cell_id: z266.string().trim().min(1),
  drawing_table_id: z266.string().trim().min(1),
  start_row_index: cell_index,
  end_row_index: cell_index,
  start_column_index: cell_index,
  end_column_index: cell_index,
  text: z266.string(),
  horizontal_align: z266.enum(["left", "center", "right"]).optional(),
  font_size: z266.number().finite().positive().optional()
}).refine((cell) => cell.end_row_index >= cell.start_row_index, {
  message: "end_row_index must not precede start_row_index",
  path: ["end_row_index"]
}).refine((cell) => cell.end_column_index >= cell.start_column_index, {
  message: "end_column_index must not precede start_column_index",
  path: ["end_column_index"]
}).describe(
  "One cell of a drawing_table. Row and column indexes are 0-based from the table's top-left; start and end are inclusive, so a cell spanning columns 0 through 2 merges three columns. text is resolved by the producer and escaped, never markup. horizontal_align defaults to center; font_size is paper mm, default 2.8. Consumers validate that cells lie inside their table and do not overlap."
);
expectTypesMatch(true);

// src/drawing/drawing_balloon.ts
import { z as z267 } from "zod";
var drawing_balloon_harness_target = z267.enum([
  "from_connector",
  "to_connector",
  "wires"
]);
var drawing_balloon = z267.object({
  type: z267.literal("drawing_balloon"),
  drawing_balloon_id: z267.string().trim().min(1),
  drawing_wiring_harness_view_id: z267.string().trim().min(1),
  texts: z267.array(z267.string().refine((s) => s.trim().length > 0, "Blank text")).min(1),
  harness_target: drawing_balloon_harness_target,
  anchor_position: z267.object({
    x: z267.number().finite(),
    y: z267.number().finite()
  }),
  anchor_alignment: ninePointAnchor
}).describe(
  "A circled callout with a leader to part of a wiring harness view, typically the item number of a parts list row. Each text draws one circle, side by side left to right, sharing one leader to the target. Texts are resolved by the producer; nothing is looked up from a table. anchor_alignment names the point of the row of circles' bounding rectangle that sits at anchor_position, in page-anchor-relative paper mm, +X right/+Y up. The leader's tip is placed on the target by the renderer."
);
expectTypesMatch(true);

// src/system_block/system_block_page.ts
import { z as z269 } from "zod";

// src/system_block/geometry.ts
import { z as z268 } from "zod";
var system_block_point = z268.object({
  x: z268.number().finite(),
  y: z268.number().finite()
});
var system_block_id = z268.string().trim().min(1);

// src/system_block/system_block_page.ts
var system_block_page = z269.object({
  type: z269.literal("system_block_page"),
  system_block_page_id: system_block_id,
  name: system_block_id.optional(),
  display_name: z269.string().optional(),
  description: z269.string().optional(),
  width: z269.number().finite().positive(),
  height: z269.number().finite().positive()
}).describe(
  "A resolved system diagram page. Dimensions are diagram mm, centered at (0, 0), +X right/+Y up. Layout is completed by the producer before emitting records."
);
expectTypesMatch(true);

// src/system_block/system_block_group.ts
import { z as z270 } from "zod";
var system_block_group = z270.object({
  type: z270.literal("system_block_group"),
  system_block_group_id: system_block_id,
  system_block_page_id: system_block_id,
  parent_system_block_group_id: system_block_id.optional(),
  name: system_block_id.optional(),
  display_name: z270.string().optional(),
  description: z270.string().optional(),
  center: system_block_point,
  width: z270.number().finite().positive(),
  height: z270.number().finite().positive(),
  pcb_component_ids: z270.array(system_block_id).min(1).optional(),
  pcb_group_id: system_block_id.optional()
}).refine(
  (group) => group.parent_system_block_group_id !== group.system_block_group_id,
  {
    message: "A system block group cannot be its own parent",
    path: ["parent_system_block_group_id"]
  }
).describe(
  "A subsystem boundary with resolved center and dimensions in page-centered diagram mm. Nested groups share page coordinates; parent membership is not a transform."
);
expectTypesMatch(true);

// src/system_block/system_block_component.ts
import { z as z271 } from "zod";
var system_block_component = z271.object({
  type: z271.literal("system_block_component"),
  system_block_component_id: system_block_id,
  system_block_page_id: system_block_id,
  system_block_group_id: system_block_id.optional(),
  name: system_block_id.optional(),
  display_name: z271.string().optional(),
  description: z271.string().optional(),
  center: system_block_point,
  width: z271.number().finite().positive(),
  height: z271.number().finite().positive(),
  pcb_component_ids: z271.array(system_block_id).min(1).optional(),
  pcb_group_id: system_block_id.optional()
}).describe(
  "A functional block with required resolved center and dimensions in page-centered diagram mm. PCB associations use resolved IDs and do not affect its diagram geometry."
);
expectTypesMatch(
  true
);

// src/system_block/system_block_connection.ts
import { z as z273 } from "zod";

// src/system_block/system_block_route_point.ts
import { z as z272 } from "zod";
var system_block_route_point = system_block_point.extend({
  cubic_bezier_control_points: z272.tuple([system_block_point, system_block_point]).optional()
});
expectTypesMatch(true);

// src/system_block/system_block_connection.ts
var system_block_connection = z273.object({
  type: z273.literal("system_block_connection"),
  system_block_connection_id: system_block_id,
  system_block_page_id: system_block_id,
  name: system_block_id.optional(),
  from_system_block_component_id: system_block_id,
  to_system_block_component_id: system_block_id,
  color: z273.string().trim().regex(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i).optional(),
  line_style: z273.enum(["solid", "dashed", "dotted"]).optional(),
  is_signal: z273.boolean(),
  is_power: z273.boolean(),
  direction: z273.enum(["forward", "both", "none"]),
  route: z273.array(system_block_route_point).min(2).superRefine((route, ctx) => {
    for (const [index, point2] of route.entries()) {
      const controls = point2.cubic_bezier_control_points;
      if (index === 0) {
        if (controls !== void 0) {
          ctx.addIssue({
            code: z273.ZodIssueCode.custom,
            message: "The first route point must not have cubic controls",
            path: [index, "cubic_bezier_control_points"]
          });
        }
        continue;
      }
      const previous = route[index - 1];
      if (point2.x === previous.x && point2.y === previous.y && !controls?.some(
        (control) => control.x !== point2.x || control.y !== point2.y
      )) {
        ctx.addIssue({
          code: z273.ZodIssueCode.custom,
          message: "Route segments must not be zero length",
          path: [index]
        });
      }
    }
  }),
  label: z273.string().optional(),
  label_anchor_center: system_block_point.optional()
}).refine(
  (connection) => connection.label === void 0 || connection.label_anchor_center !== void 0,
  {
    message: "A connection label requires a resolved label_anchor_center",
    path: ["label_anchor_center"]
  }
).describe(
  "A logical relationship with a resolved route of straight or cubic B\xE9zier segments from the source block boundary to the target block boundary. Endpoints, controls, and label center use page-centered diagram mm. Does not create an electrical trace."
);
expectTypesMatch(true);

// src/any_circuit_element.ts
var any_circuit_element = z274.union([
  system_block_page,
  system_block_group,
  system_block_component,
  system_block_connection,
  pcb_quote_estimate,
  drawing_assembly_stage,
  drawing_part_label,
  drawing_page_note,
  drawing_page,
  drawing_page_title_block,
  drawing_part_view,
  drawing_explosion_view,
  drawing_dimension_line,
  drawing_wiring_harness_view,
  drawing_table,
  drawing_table_cell,
  drawing_balloon,
  source_runtime_error,
  source_datasheet,
  source_trace,
  source_bus,
  source_port,
  source_component_internal_connection,
  any_source_component,
  source_net,
  source_group,
  source_simple_chip,
  source_simple_capacitor,
  source_simple_diode,
  source_simple_led,
  source_simple_resistor,
  source_simple_power_source,
  source_simple_battery,
  source_simple_inductor,
  source_simple_pin_header,
  source_simple_pinout,
  source_simple_resonator,
  source_simple_switch,
  source_simple_transistor,
  source_simple_test_point,
  source_simple_mosfet,
  source_simple_op_amp,
  source_simple_potentiometer,
  source_simple_push_button,
  source_pcb_ground_plane,
  source_manually_placed_via,
  source_laser_engraving_text,
  source_board,
  source_project_metadata,
  source_invalid_component_property_error,
  source_trace_not_connected_error,
  source_pin_missing_trace_warning,
  source_unnamed_trace_warning,
  source_confusing_net_name_warning,
  source_missing_manufacturer_part_number_warning,
  source_component_availability_warning,
  source_refdes_convention_warning,
  source_no_power_pin_defined_warning,
  source_no_ground_pin_defined_warning,
  source_component_pins_underspecified_warning,
  source_pin_must_be_connected_error,
  unknown_error_finding_part,
  source_part_not_found_warning,
  source_i2c_misconfigured_error,
  source_component_misconfigured_error,
  source_ambiguous_port_reference,
  pcb_component,
  pcb_debug_object,
  pcb_hole,
  pcb_missing_footprint_error,
  external_footprint_load_error,
  circuit_json_footprint_load_error,
  pcb_manual_edit_conflict_warning,
  pcb_connector_not_in_accessible_orientation_warning,
  pcb_component_missing_courtyard_warning,
  supplier_footprint_mismatch_warning,
  pcb_fabricator_extra_charge_warning,
  pcb_plated_hole,
  pcb_keepout,
  pcb_keepout_overlap_warning,
  pcb_port,
  pcb_net,
  pcb_text,
  pcb_trace,
  pcb_trace_warning,
  pcb_trace_style_warning,
  pcb_copper_pour_isolated_warning,
  pcb_trace_too_long_warning,
  pcb_trace_too_long_error,
  pcb_bus_length_skew_error,
  pcb_differential_pair_phase_skew,
  pcb_trace_too_many_vias_warning,
  pcb_via,
  pcb_smtpad,
  pcb_solder_paste,
  pcb_soldermask_opening,
  pcb_board,
  pcb_stackup,
  pcb_bend,
  pcb_stiffener,
  pcb_panel,
  pcb_group,
  pcb_trace_hint,
  pcb_silkscreen_line,
  pcb_silkscreen_path,
  pcb_silkscreen_text,
  pcb_silkscreen_pill,
  pcb_copper_text,
  pcb_silkscreen_rect,
  pcb_silkscreen_circle,
  pcb_silkscreen_oval,
  pcb_silkscreen_graphic,
  pcb_bus_routing_constraint_error,
  pcb_bus_routing_constraint_warning,
  pcb_trace_error,
  pcb_trace_missing_error,
  pcb_placement_error,
  pcb_packing_error,
  pcb_panelization_placement_error,
  pcb_port_not_matched_error,
  pcb_port_not_connected_error,
  pcb_via_clearance_error,
  pcb_via_trace_clearance_error,
  pcb_pad_pad_clearance_error,
  pcb_pad_trace_clearance_error,
  pcb_fabrication_note_path,
  pcb_fabrication_note_text,
  pcb_fabrication_note_rect,
  pcb_fabrication_note_dimension,
  pcb_note_text,
  pcb_note_rect,
  pcb_note_path,
  pcb_note_line,
  pcb_note_dimension,
  pcb_autorouting_error,
  pcb_preflight_routing_error,
  pcb_footprint_overlap_error,
  pcb_courtyard_overlap_error,
  pcb_breakout_point,
  pcb_cutout,
  pcb_ground_plane,
  pcb_ground_plane_region,
  pcb_thermal_spoke,
  pcb_copper_pour,
  pcb_component_outside_board_error,
  pcb_component_not_on_board_edge_error,
  pcb_component_invalid_layer_error,
  pcb_courtyard_rect,
  pcb_courtyard_outline,
  pcb_courtyard_polygon,
  pcb_courtyard_circle,
  pcb_courtyard_pill,
  schematic_box,
  schematic_text,
  schematic_line,
  schematic_rect,
  schematic_circle,
  schematic_arc,
  schematic_component,
  schematic_symbol,
  schematic_port,
  schematic_trace,
  schematic_path,
  schematic_error,
  schematic_layout_error,
  schematic_net_label,
  schematic_debug_object,
  schematic_voltage_probe,
  schematic_manual_edit_conflict_warning,
  schematic_component_overlap_warning,
  schematic_component_styling_warning,
  schematic_sheet_styling_warning,
  schematic_missing_sheet_warning,
  schematic_element_outside_sheet_warning,
  schematic_graphic,
  schematic_group,
  schematic_sheet,
  schematic_table,
  schematic_table_cell,
  cad_component,
  cad_assembly_bom_item,
  cad_explosion_stage,
  cad_explosion_move,
  cad_cable,
  cad_cable_wire,
  cad_reference_surface,
  cad_sticker,
  cad_collision_error,
  cad_explosion_collision_error,
  cad_explosion_collision_check_warning,
  cad_laser_engraving_text,
  simulation_voltage_source,
  simulation_current_source,
  simulation_experiment,
  simulation_ibis_model,
  simulation_eye_diagram,
  simulation_pcb_transient_channel_simulation,
  simulation_pcb_driver_receiver_channel,
  simulation_signal_waveform_result,
  simulation_pcb_transient_channel_result,
  simulation_return_current_excitation,
  simulation_pcb_return_current_result,
  simulation_pcb_return_current_field,
  simulation_pcb_return_current_heatmap,
  simulation_pcb_return_current_marker,
  simulation_transient_voltage_graph,
  simulation_transient_current_graph,
  simulation_dc_operating_point_voltage,
  simulation_dc_operating_point_current,
  simulation_dc_sweep_voltage_graph,
  simulation_dc_sweep_current_graph,
  simulation_ac_sweep_voltage_graph,
  simulation_ac_sweep_current_graph,
  simulation_parameter_sweep,
  simulation_switch,
  simulation_voltage_probe,
  simulation_current_probe,
  simulation_oscilloscope_trace,
  simulation_unknown_experiment_error,
  simulation_op_amp,
  simulation_spice_subcircuit
]);
var any_soup_element = any_circuit_element;
expectTypesMatch(true);
expectStringUnionsMatch(true);
export {
  DEFAULT_SCHEMATIC_LENGTH_UNIT,
  LEGACY_SCHEMATIC_LENGTH_UNIT,
  MM_PER_SCHEMATIC_UNIT,
  all_layers,
  any_circuit_element,
  any_soup_element,
  any_source_component,
  asset,
  base_circuit_json_error,
  battery_capacity,
  brep_shape,
  cadModelDefaultDirectionMap,
  cad_assembly_bom_item,
  cad_cable,
  cad_cable_wire,
  cad_collision_error,
  cad_component,
  cad_explosion_collision_check_warning,
  cad_explosion_collision_error,
  cad_explosion_collision_obstacle,
  cad_explosion_move,
  cad_explosion_stage,
  cad_laser_engraving_text,
  cad_model_axis_directions,
  cad_model_formats,
  cad_reference_surface,
  cad_sticker,
  capacitance,
  circle_shape,
  circuit_json_footprint_load_error,
  current,
  distance,
  drawingPageSizes,
  drawing_assembly_stage,
  drawing_balloon,
  drawing_balloon_harness_target,
  drawing_dimension_line,
  drawing_explosion_move,
  drawing_explosion_view,
  drawing_page,
  drawing_page_note,
  drawing_page_size,
  drawing_page_title_block,
  drawing_part_label,
  drawing_part_selection,
  drawing_part_view,
  drawing_part_view_base,
  drawing_part_view_direction,
  drawing_section_plane,
  drawing_table,
  drawing_table_cell,
  drawing_wiring_harness_view,
  duration_ms,
  experiment_type,
  external_footprint_load_error,
  frequency,
  getDrawingPageDimensions,
  getRotationBetweenPcbPin1Locations,
  getSimulationReturnCurrentGridJsonSchema,
  getZodPrefixedIdWithDefault,
  has_drawing_part_selection,
  inductance,
  insertionDirectionToCanonical,
  insertionDirectionToVector,
  insertion_direction,
  kicadAt,
  kicadEffects,
  kicadFont,
  kicadFootprintAttributes,
  kicadFootprintMetadata,
  kicadFootprintModel,
  kicadFootprintPad,
  kicadFootprintProperties,
  kicadProperty,
  kicadSymbolEffects,
  kicadSymbolMetadata,
  kicadSymbolPinNames,
  kicadSymbolPinNumbers,
  kicadSymbolProperties,
  kicadSymbolProperty,
  layer_ref,
  layer_string,
  length,
  manufacturing_drc_properties,
  ms,
  ninePointAnchor,
  parseAndConvertSiUnit2 as parseAndConvertSiUnit,
  pcbRenderLayer,
  pcb_autorouting_error,
  pcb_bend,
  pcb_board,
  pcb_breakout_point,
  pcb_bus_length_skew_error,
  pcb_bus_routing_constraint_error,
  pcb_bus_routing_constraint_warning,
  pcb_component,
  pcb_component_invalid_layer_error,
  pcb_component_missing_courtyard_warning,
  pcb_component_not_on_board_edge_error,
  pcb_component_outside_board_error,
  pcb_connector_not_in_accessible_orientation_warning,
  pcb_copper_pour,
  pcb_copper_pour_brep,
  pcb_copper_pour_isolated_warning,
  pcb_copper_pour_polygon,
  pcb_copper_pour_rect,
  pcb_copper_text,
  pcb_courtyard_circle,
  pcb_courtyard_outline,
  pcb_courtyard_overlap_error,
  pcb_courtyard_pill,
  pcb_courtyard_polygon,
  pcb_courtyard_rect,
  pcb_cutout,
  pcb_cutout_circle,
  pcb_cutout_path,
  pcb_cutout_polygon,
  pcb_cutout_rect,
  pcb_debug_line,
  pcb_debug_object,
  pcb_debug_object_base,
  pcb_debug_point,
  pcb_debug_rect,
  pcb_differential_pair_phase_skew,
  pcb_differential_pair_phase_skew_segment,
  pcb_differential_pair_phase_skew_trace,
  pcb_fabrication_note_dimension,
  pcb_fabrication_note_path,
  pcb_fabrication_note_rect,
  pcb_fabrication_note_text,
  pcb_fabricator_extra_charge_warning,
  pcb_footprint_overlap_error,
  pcb_ground_plane,
  pcb_ground_plane_region,
  pcb_group,
  pcb_hole,
  pcb_hole_circle_or_square_shape,
  pcb_hole_circle_shape,
  pcb_hole_oval_shape,
  pcb_hole_pill_shape,
  pcb_hole_rect_shape,
  pcb_hole_rotated_pill_shape,
  pcb_keepout,
  pcb_keepout_outline,
  pcb_keepout_overlap_warning,
  pcb_manual_edit_conflict_warning,
  pcb_missing_footprint_error,
  pcb_net,
  pcb_note_dimension,
  pcb_note_line,
  pcb_note_path,
  pcb_note_rect,
  pcb_note_text,
  pcb_packing_error,
  pcb_pad_pad_clearance_error,
  pcb_pad_trace_clearance_error,
  pcb_panel,
  pcb_panelization_placement_error,
  pcb_pin1_location,
  pcb_placement_error,
  pcb_plated_hole,
  pcb_port,
  pcb_port_not_connected_error,
  pcb_port_not_matched_error,
  pcb_preflight_routing_error,
  pcb_quote_estimate,
  pcb_route_hint,
  pcb_route_hints,
  pcb_silkscreen_circle,
  pcb_silkscreen_graphic,
  pcb_silkscreen_graphic_brep,
  pcb_silkscreen_line,
  pcb_silkscreen_oval,
  pcb_silkscreen_path,
  pcb_silkscreen_pill,
  pcb_silkscreen_rect,
  pcb_silkscreen_text,
  pcb_smtpad,
  pcb_smtpad_pill,
  pcb_solder_paste,
  pcb_soldermask_opening,
  pcb_stackup,
  pcb_stackup_copper_layer,
  pcb_stackup_dielectric_layer,
  pcb_stackup_layer,
  pcb_stackup_soldermask_layer,
  pcb_stiffener,
  pcb_stiffener_polygon,
  pcb_stiffener_rect,
  pcb_text,
  pcb_thermal_spoke,
  pcb_trace,
  pcb_trace_error,
  pcb_trace_hint,
  pcb_trace_missing_error,
  pcb_trace_route_point,
  pcb_trace_route_point_through_pad,
  pcb_trace_route_point_via,
  pcb_trace_route_point_wire,
  pcb_trace_style_warning,
  pcb_trace_too_long_error,
  pcb_trace_too_long_warning,
  pcb_trace_too_many_vias_warning,
  pcb_trace_warning,
  pcb_via,
  pcb_via_clearance_error,
  pcb_via_trace_clearance_error,
  point,
  point3,
  point_with_bulge,
  polygon_shape,
  port_arrangement,
  position,
  position3,
  rect_shape,
  resistance,
  ring,
  rotated_rect_shape,
  rotation,
  route_hint_point,
  schematicSymbolMetadata,
  schematic_arc,
  schematic_box,
  schematic_circle,
  schematic_component,
  schematic_component_overlap_warning,
  schematic_component_port_arrangement_by_sides,
  schematic_component_port_arrangement_by_size,
  schematic_component_styling_warning,
  schematic_debug_line,
  schematic_debug_object,
  schematic_debug_object_base,
  schematic_debug_point,
  schematic_debug_rect,
  schematic_element_outside_sheet_warning,
  schematic_error,
  schematic_graphic,
  schematic_group,
  schematic_layout_error,
  schematic_length_unit,
  schematic_line,
  schematic_manual_edit_conflict_warning,
  schematic_missing_sheet_warning,
  schematic_net_label,
  schematic_path,
  schematic_pin_styles,
  schematic_port,
  schematic_rect,
  schematic_sheet,
  schematic_sheet_size,
  schematic_sheet_styling_warning,
  schematic_symbol,
  schematic_table,
  schematic_table_cell,
  schematic_text,
  schematic_text_part,
  schematic_trace,
  schematic_voltage_probe,
  signal_endpoint,
  simulation_ac_current_source,
  simulation_ac_sweep_current_graph,
  simulation_ac_sweep_voltage_graph,
  simulation_ac_voltage_source,
  simulation_complex_sample,
  simulation_current_probe,
  simulation_current_source,
  simulation_dc_current_source,
  simulation_dc_operating_point_current,
  simulation_dc_operating_point_voltage,
  simulation_dc_sweep_current_graph,
  simulation_dc_sweep_unit,
  simulation_dc_sweep_voltage_graph,
  simulation_dc_voltage_source,
  simulation_experiment,
  simulation_eye_diagram,
  simulation_ibis_model,
  simulation_op_amp,
  simulation_oscilloscope_trace,
  simulation_parameter_sweep,
  simulation_parameter_sweep_coordinate,
  simulation_parameter_type,
  simulation_parameter_unit,
  simulation_pcb_driver_receiver_channel,
  simulation_pcb_return_current_field,
  simulation_pcb_return_current_heatmap,
  simulation_pcb_return_current_marker,
  simulation_pcb_return_current_result,
  simulation_pcb_transient_channel_result,
  simulation_pcb_transient_channel_simulation,
  simulation_return_current_contact,
  simulation_return_current_excitation,
  simulation_return_current_field_asset,
  simulation_return_current_grid_json,
  simulation_return_current_image_asset,
  simulation_signal_waveform_result,
  simulation_spice_subcircuit,
  simulation_switch,
  simulation_terminal_port,
  simulation_transient_current_graph,
  simulation_transient_voltage_graph,
  simulation_unknown_experiment_error,
  simulation_voltage_probe,
  simulation_voltage_source,
  size,
  source_ambiguous_port_reference,
  source_board,
  source_bus,
  source_component_availability_warning,
  source_component_base,
  source_component_internal_connection,
  source_component_misconfigured_error,
  source_component_pins_underspecified_warning,
  source_confusing_net_name_warning,
  source_datasheet,
  source_failed_to_create_component_error,
  source_group,
  source_i2c_misconfigured_error,
  source_interconnect,
  source_invalid_component_property_error,
  source_laser_engraving_text,
  source_manually_placed_via,
  source_missing_manufacturer_part_number_warning,
  source_missing_property_error,
  source_motor,
  source_net,
  source_no_ground_pin_defined_warning,
  source_no_power_pin_defined_warning,
  source_part_not_found_warning,
  source_pcb_ground_plane,
  source_pin_attributes,
  source_pin_missing_trace_warning,
  source_pin_must_be_connected_error,
  source_port,
  source_printed_part,
  source_project_metadata,
  source_property_ignored_warning,
  source_refdes_convention_warning,
  source_runtime_error,
  source_simple_ammeter,
  source_simple_battery,
  source_simple_capacitor,
  source_simple_chip,
  source_simple_connector,
  source_simple_connector_standards,
  source_simple_crystal,
  source_simple_current_source,
  source_simple_diode,
  source_simple_fiducial,
  source_simple_fuse,
  source_simple_ground,
  source_simple_inductor,
  source_simple_led,
  source_simple_mosfet,
  source_simple_op_amp,
  source_simple_pin_header,
  source_simple_pinout,
  source_simple_potentiometer,
  source_simple_power_source,
  source_simple_push_button,
  source_simple_resistor,
  source_simple_resonator,
  source_simple_switch,
  source_simple_test_point,
  source_simple_transistor,
  source_simple_voltage_probe,
  source_simple_voltage_source,
  source_sticker,
  source_subassembly,
  source_trace,
  source_trace_not_connected_error,
  source_unnamed_trace_warning,
  spice_simulation_options,
  standard_shape,
  supplier_footprint_mismatch_warning,
  supplier_name,
  system_block_component,
  system_block_connection,
  system_block_group,
  system_block_page,
  system_block_route_point,
  time,
  timestamp,
  unknown_error_finding_part,
  visible_layer,
  voltage,
  wave_shape
};
//# sourceMappingURL=index.mjs.map