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

  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Nepoznato" : date.toLocaleDateString("sr-RS");
  };

  return (
    <main className="welcome dm-auth dm-device-gate">
      <style>{`
        .dm-device-gate { color: #eef8ff; }
        .dm-device-gate .dm-device-shell {
          width: min(100%, 650px); margin: 22px auto; padding: clamp(20px, 5vw, 36px);
          border: 1px solid #1479ae; border-radius: 28px;
          background: linear-gradient(160deg, #0b2c53 0%, #071b38 62%, #06152e 100%);
          box-shadow: 0 16px 45px rgba(0, 5, 22, .28);
          box-sizing: border-box;
        }
        .dm-device-gate .dm-device-heading { font-size: clamp(29px, 6vw, 42px); margin: 0 0 8px; color: #fff; line-height: 1.2; }
        .dm-device-gate .dm-device-count { color: #85d8ff; font-weight: 750; font-size: 17px; margin: 0 0 18px; }
        .dm-device-gate .dm-device-notice {
          padding: 13px 15px; border: 1px solid #2779ad; border-radius: 15px;
          background: #103c64; color: #e8f8ff; margin-bottom: 20px; line-height: 1.5;
        }
        .dm-device-gate .dm-device-card {
          padding: 18px; margin: 12px 0; border: 1px solid #286b9e;
          border-radius: 18px; background: #12395f; color: #f2faff;
        }
        .dm-device-gate .dm-device-name { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 19px; font-weight: 800; color: #fff; }
        .dm-device-gate .dm-device-badge { padding: 4px 9px; border-radius: 999px; background: #155c85; color: #c7f1ff; font-size: 12px; font-weight: 700; }
        .dm-device-gate .dm-device-meta { color: #c5e4f5; font-size: 14px; margin: 9px 0 0; line-height: 1.4; }
        .dm-device-gate .dm-device-remove {
          display: inline-flex; align-items: center; justify-content: center; margin-top: 15px;
          padding: 10px 15px; border: 1px solid #6caed3; border-radius: 12px;
          background: #153f68; color: #f4fbff; font-size: 14px; font-weight: 750;
          cursor: pointer;
        }
        .dm-device-gate .dm-device-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 22px; }
        .dm-device-gate .dm-device-primary {
          padding: 13px 20px; border: 1px solid #68e5f3; border-radius: 15px;
          background: #009db6; color: #fff; font-weight: 800; font-size: 16px; cursor: pointer;
        }
        .dm-device-gate .dm-device-secondary {
          padding: 13px 16px; border: 1px solid #427ba8; border-radius: 15px;
          background: #113659; color: #d8f2ff; font-weight: 750; cursor: pointer;
        }
        .dm-device-gate button:disabled { opacity: .48; cursor: not-allowed; }
        .dm-device-gate button:focus-visible { outline: 3px solid #f8cf69; outline-offset: 3px; }
        .dm-device-gate .dm-device-error { color: #fff; background: #713044; border: 1px solid #e99cad; border-radius: 12px; padding: 12px; margin-top: 15px; }
        @media (max-width: 480px) {
          .dm-device-gate .dm-device-shell { margin: 10px auto; border-radius: 20px; }
          .dm-device-gate .dm-device-actions > button { width: 100%; }
        }
      `}</style>
      <section className="dm-device-shell" aria-labelledby="dm-device-title">
        <h1 className="dm-device-heading" id="dm-device-title">🔐 Moji uređaji</h1>
        {loading ? (
          <p role="status" style={{ color: "#d8f2ff" }}>Proveravamo registrovane uređaje...</p>
        ) : (
          <>
            <p className="dm-device-count">Registrovani uređaji ({devices.length}/2)</p>
            <div className="dm-device-notice" role="status">
              {allowed
                ? "✅ Ovaj uređaj je registrovan. Možeš nastaviti u aplikaciju."
                : "🔒 Dostignut limit od 2 uređaja. Ukloni jedan sa liste da bi nastavio."}
            </div>
            {devices.map(device => {
              const isCurrent = device.device_id === currentId;
              return (
                <div key={device.device_id} className="dm-device-card">
                  <div className="dm-device-name">
                    <span>{/iPhone|iPad|Android/i.test(device.device_name) ? "📱" : "💻"} {device.device_name}</span>
                    {isCurrent && <span className="dm-device-badge">Trenutni uređaj</span>}
                  </div>
                  <p className="dm-device-meta">Registrovan: {formatDate(device.created_at)}</p>
                  <p className="dm-device-meta">Poslednja aktivnost: {formatDate(device.last_active_at)}</p>
                  <button type="button" className="dm-device-remove"
                    disabled={removing !== null || loading}
                    onClick={() => void removeDevice(device.device_id)}>
                    {removing === device.device_id ? "Uklanjanje..." : "Ukloni uređaj"}
                  </button>
                </div>
              );
            })}
            <div className="dm-device-actions">
              <button type="button" className="dm-device-primary"
                disabled={!allowed || removing !== null || loading}
                onClick={onContinue}>
                {allowed ? "Nastavi u aplikaciju →" : "🔒 Nastavi u aplikaciju"}
              </button>
              <button type="button" className="dm-device-secondary"
                disabled={removing !== null || loading}
                onClick={() => void refresh()}>
                Osveži listu
              </button>
            </div>
          </>
        )}
        {message && <p role="alert" className="dm-device-error">{message}</p>}
      </section>
    </main>
  );
}
