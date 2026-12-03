"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

/** A QR code for a share link, rendered locally (no third-party service sees the link). */
export function QR({ value, size = 168 }: { value: string; size?: number }) {
  const [svg, setSvg] = useState<string>("");
  useEffect(() => {
    let live = true;
    QRCode.toString(value, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0e0f12", light: "#ffffff" } })
      .then((s) => live && setSvg(s))
      .catch(() => live && setSvg(""));
    return () => {
      live = false;
    };
  }, [value]);
  return (
    <div
      className="qr"
      style={{ width: size, height: size }}
      role="img"
      aria-label="QR code of the share link"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
