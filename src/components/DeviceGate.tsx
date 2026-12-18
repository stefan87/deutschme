import { useCallback, useEffect, useState } from "react";
import {
  getDeviceId,
  registerCurrentDevice,
  listRegisteredDevices,
  removeRegisteredDevice,
  type RegisteredDevice
} from "../services/devices";

type Props = { onContinue: () => void };

export default function DeviceGate({ onContinue }: Props) {
  const [devices, setDevices] = useState<RegisteredDevice[]>([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<string | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [message, setMessage] = useState("");
  const [currentId] = useState(() => getDeviceId());

  const refresh = useCallback(async () => {
    setLoading(true);
    setAllowed(false);
    setMessage("");
    try {
      const result = await registerCurrentDevice();
      const registered = await listRegisteredDevices();
      setDevices(registered);
      setAllowed(result === "DEVICE_ALLOWED" || result === "DEVICE_REGISTERED");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Provera uređaja nije uspela.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  async function removeDevice(deviceId: string) {
    if (loading || removing) return;
    if (!window.confirm("Da li želiš da ukloniš ovaj uređaj?")) return;
    setRemoving(deviceId);
    setMessage("");
    setAllowed(false);
    try {
      const removed = await removeRegisteredDevice(deviceId);
      if (!removed) throw new Error("Uređaj nije uklonjen.");
      await refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Uklanjanje nije uspelo.");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <main className="welcome dm-auth">
      <section className="welcome-main dm-auth-main">
        <div className="dm-auth-panel">
          <h1>🔐 Moji uređaji</h1>
          {loading ? (
            <p role="status">Proveravamo registrovane uređaje...</p>
          ) : (
            <>
              <p><strong>Registrovani uređaji ({devices.length}/2)</strong></p>
              <p>{allowed
                ? "✅ Ovaj uređaj je registrovan. Možeš nastaviti u aplikaciju."
                : "🔒 Dostignut limit od 2 uređaja. Ukloni jedan sa liste da bi nastavio."}</p>
              {devices.map(device => {
                const isCurrent = device.device_id === currentId;
                return (
                  <div key={device.device_id} className="callout" style={{ marginBottom: 12 }}>
                    <strong>{device.device_name}{isCurrent ? " · Trenutni uređaj" : ""}</strong>
                    <p>Registrovan: {new Date(device.created_at).toLocaleDateString("sr-RS")}</p>
                    <p>Poslednja aktivnost: {new Date(device.last_active_at).toLocaleDateString("sr-RS")}</p>
                    <button type="button" className="quiet"
                      disabled={removing !== null || loading}
                      onClick={() => void removeDevice(device.device_id)}>
                      {removing === device.device_id ? "Uklanjanje..." : "Ukloni uređaj"}
                    </button>
                  </div>
                );
              })}
              <button type="button" className="primary"
                disabled={!allowed || removing !== null || loading}
                onClick={onContinue}>
                {allowed ? "Nastavi u aplikaciju →" : "🔒 Nastavi u aplikaciju"}
              </button>
              <button type="button" className="quiet"
                disabled={removing !== null || loading}
                onClick={() => void refresh()}>
                Osveži listu
              </button>
            </>
          )}
          {message && <p role="alert" className="callout">{message}</p>}
        </div>
      </section>
    </main>
  );
}
