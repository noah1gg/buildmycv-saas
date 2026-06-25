import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function waitForImages(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll("img"));
  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) return resolve();
          img.onload = () => resolve();
          img.onerror = () => resolve();
        })
    )
  ).then(() => undefined);
}

export async function exportPdf(element: HTMLElement, filename: string = "cv.pdf"): Promise<void> {
  const previewEl = element.querySelector(".cv-preview") as HTMLElement | null;
  if (!previewEl) return;

  const clone = previewEl.cloneNode(true) as HTMLElement;
  clone.style.aspectRatio = "auto";
  clone.style.overflow = "visible";
  clone.style.height = "auto";
  clone.style.position = "fixed";
  clone.style.left = "-9999px";
  clone.style.top = "0";
  clone.style.zIndex = "-1";
  clone.style.boxShadow = "none";
  clone.style.borderRadius = "0";

  document.body.appendChild(clone);
  await waitForImages(clone);

  const naturalHeight = clone.scrollHeight;
  const cloneWidth = clone.offsetWidth || 794;
  const targetHeight = cloneWidth * (297 / 210);
  const scale = Math.min(1, targetHeight / naturalHeight);

  if (scale < 1) {
    clone.style.transformOrigin = "top left";
    clone.style.transform = `scale(${scale})`;
  }

  await new Promise((resolve) => requestAnimationFrame(resolve));

  const canvas = await html2canvas(clone, {
    scale: 2,
    logging: false,
    backgroundColor: "#ffffff",
  });

  document.body.removeChild(clone);

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  pdf.addImage(imgData, "PNG", 0, 0, 210, 210 * (canvas.height / canvas.width));
  pdf.save(filename);
}
