import { useEffect, useState } from "react";
import {
  registerCurrentDevice,
  listRegisteredDevices,
  removeRegisteredDevice,
  type RegisteredDevice
} from "../services/devices";

type Props = {
  onContinue: () => void;
};

export default function DeviceGate({ onContinue }: Props) {
  const [devices, setDevices] = useState<RegisteredDevice[]>([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<string | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [message, setMessage] = useState("");

  async function checkDevice() {
    setLoading(true);
    setAllowed(false);
    setMessage("");

    try {
      const result = await registerCurrentDevice();
      if (result === "DEVICE_ALLOWED" || result === "DEVICE_REGISTERED") {
        setAllowed(true);
        setDevices([]);
      } else {
        const registered = await listRegisteredDevices();
        setDevices(registered);
      }
    } catch {
      setMessage("Provera uređaja nije uspela. Pokušaj ponovo.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void checkDevice();
  }, []);

  async function removeDevice(deviceId: string) {
    if (removing || loading) return;
    if (!window.confirm("Da li želiš da ukloniš ovaj uređaj?")) return;

    setRemoving(deviceId);
    setMessage("");
    try {
      const removed = await removeRegisteredDevice(deviceId);
      if (!removed) throw new Error("Uređaj nije uklonjen.");
      await checkDevice();
    } catch {
      setMessage("Uklanjanje nije uspelo. Pokušaj ponovo.");
    } finally {
      setRemoving(null);
    }
  }

  if (loading) {
    return (
      <main className="welcome dm-auth">
        <section className="dm-auth-panel">
          <h2>🔐 Provera uređaja</h2>
          <p>Proveravamo tvoj Deutschly nalog...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="welcome dm-auth">
      <section className="welcome-main dm-auth-main">
        <div className="dm-auth-panel">
          <h1>🔐 Moji uređaji</h1>
          {allowed ? (
            <>
              <p>✅ Tvoj uređaj je uspešno registrovan.</p>
              <button type="button" className="primary" onClick={onContinue}>
                Nastavi u aplikaciju →
              </button>
            </>
          ) : (
            <>
              <h2>Dostignut limit uređaja</h2>
              <p>Deutschly možeš koristiti na najviše 2 registrovana uređaja.</p>
              <p>Ukloni jedan uređaj da bi nastavio.</p>
              <h3>Registrovani uređaji ({devices.length}/2)</h3>
              {devices.map(device => (
                <div key={device.device_id} className="callout" style={{ marginBottom: 12 }}>
                  <strong>{device.device_name}</strong>
                  <p>
                    Poslednja aktivnost:{" "}
                    {new Date(device.last_active_at).toLocaleDateString("sr-RS")}
                  </p>
                  <button
                    type="button"
                    className="quiet"
                    disabled={removing !== null}
                    onClick={() => void removeDevice(device.device_id)}
                  >
                    {removing === device.device_id ? "Uklanjanje..." : "Ukloni uređaj"}
                  </button>
                </div>
              ))}
              <button type="button" className="primary" disabled>
                🔒 Nastavi u aplikaciju
              </button>
            </>
          )}
          {message && <p role="alert" className="callout">{message}</p>}
          {!allowed && (
            <button
              type="button"
              className="quiet"
              disabled={loading || removing !== null}
              onClick={() => void checkDevice()}
            >
              Pokušaj ponovo
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
