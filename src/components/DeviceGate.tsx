import { cloud } from "./cloud";

const DEVICE_STORAGE_KEY = "deutschly_device_id";

export type DeviceRegistrationResult =
  | "DEVICE_ALLOWED"
  | "DEVICE_REGISTERED"
  | "DEVICE_LIMIT_REACHED";

export type RegisteredDevice = {
  device_id: string;
  device_name: string;
  created_at: string;
  last_active_at: string;
};

export function getDeviceId(): string {
  let deviceId = localStorage.getItem(DEVICE_STORAGE_KEY);
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem(DEVICE_STORAGE_KEY, deviceId);
  }
  return deviceId;
}

export function getDeviceName(): string {
  const ua = navigator.userAgent;
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/iPad/i.test(ua)) return "iPad";
  if (/Android/i.test(ua)) return "Android";
  if (/Windows/i.test(ua)) return "Windows računar";
  if (/Macintosh|Mac OS X/i.test(ua)) return "Mac računar";
  if (/Linux/i.test(ua)) return "Linux računar";
  return "Nepoznat uređaj";
}

export async function registerCurrentDevice(): Promise<DeviceRegistrationResult> {
  if (!cloud) throw new Error("Supabase nije konfigurisan.");
  const deviceId = getDeviceId();
  const { data, error } = await cloud.rpc("register_user_device", {
    p_device_id: deviceId,
    p_device_name: getDeviceName()
  });
  if (error) throw error;
  if (data === "DEVICE_LIMIT_REACHED") return data;
  if (data !== "DEVICE_ALLOWED" && data !== "DEVICE_REGISTERED") {
    throw new Error("Nepoznat odgovor servera pri registraciji uređaja.");
  }

  const { data: bound, error: bindError } = await cloud.rpc(
    "bind_current_device_session", { p_device_id: deviceId }
  );
  if (bindError) throw bindError;
  if (bound !== true) {
    throw new Error("Sesija nije povezana sa registrovanim uređajem.");
  }
  const { data: permitted, error: checkError } = await cloud.rpc(
    "current_device_session_allowed"
  );
  if (checkError) throw checkError;
  if (permitted !== true) {
    throw new Error("Server nije potvrdio pristup sa ovog uređaja.");
  }
  return data;
}

export async function listRegisteredDevices(): Promise<RegisteredDevice[]> {
  if (!cloud) throw new Error("Supabase nije konfigurisan.");
  const { data, error } = await cloud.rpc("list_user_devices");
  if (error) throw error;
  return (data ?? []) as RegisteredDevice[];
}

export async function removeRegisteredDevice(deviceId: string): Promise<boolean> {
  if (!cloud) throw new Error("Supabase nije konfigurisan.");
  const { data, error } = await cloud.rpc("remove_user_device", {
    p_device_id: deviceId
  });
  if (error) throw error;
  return data === true;
}

export async function canAccessDeutschly(): Promise<boolean> {
  const result = await registerCurrentDevice();
  return result === "DEVICE_ALLOWED" || result === "DEVICE_REGISTERED";
}
