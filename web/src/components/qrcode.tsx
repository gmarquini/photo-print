import { QRCodeSVG } from "qrcode.react";

export function QrCode(sessionId: string) {
  const origin = import.meta.env.VITE_PUBLIC_URL || window.location.origin;
  const uploadUrl = `${origin}/sessions/${sessionId}/mobileUploadPage`;
  return <QRCodeSVG value={uploadUrl} />;
}
