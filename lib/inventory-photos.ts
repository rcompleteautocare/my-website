import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { InventoryPhoto, InventoryVehicle } from "@/data/inventory";
import { vehicleTitle } from "@/data/inventory";

const PHOTO_NAME = /^(.+)-(\d+)\.(jpe?g|png|webp)$/i;

function jpegSize(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) break;
    const marker = buffer[offset + 1];
    const size = buffer.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc3) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + size;
  }
  return null;
}

function photoSize(filePath: string): { width: number; height: number } {
  try {
    const size = jpegSize(readFileSync(filePath));
    if (size && size.width > 0 && size.height > 0) return size;
  } catch {
    // Fall through to a conservative default so Next Image still renders.
  }
  return { width: 1200, height: 1600 };
}

export function photosFor(vehicle: InventoryVehicle): InventoryPhoto[] {
  const dir = join(process.cwd(), "public", "inventory", vehicle.slug);
  let names: string[] = [];
  try {
    names = readdirSync(dir);
  } catch {
    return [];
  }

  const files = names
    .map((name) => {
      const match = name.match(PHOTO_NAME);
      if (!match || match[1] !== vehicle.slug) return null;
      return { name, order: Number(match[2]) };
    })
    .filter((file): file is { name: string; order: number } => file !== null)
    .sort((a, b) => a.order - b.order);

  return files.map((file, index) => {
    const filePath = join(dir, file.name);
    const size = photoSize(filePath);
    return {
      src: `/inventory/${vehicle.slug}/${file.name}`,
      alt:
        vehicle.photoAlts[index] ??
        `${vehicleTitle(vehicle)} photo ${index + 1} at R Complete Auto Care in Crown Point, IN`,
      width: size.width,
      height: size.height,
    };
  });
}

export function coverPhoto(vehicle: InventoryVehicle): InventoryPhoto | undefined {
  return photosFor(vehicle)[0];
}
