export const exportAsSVG = (svgElement: SVGSVGElement, filename: string = 'face-painting.svg') => {
  const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clonedSvg.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');

  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBlob = new Blob(
    ['<?xml version="1.0" encoding="UTF-8"?>\n', svgData],
    { type: 'image/svg+xml;charset=utf-8' }
  );

  const url = URL.createObjectURL(svgBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportAsPNG = (
  svgElement: SVGSVGElement,
  filename: string = 'face-painting.png',
  scale: number = 2
): Promise<void> => {
  return new Promise((resolve, reject) => {
    const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const svgData = new XMLSerializer().serializeToString(clonedSvg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const viewBox = svgElement.viewBox.baseVal;
      canvas.width = viewBox.width * scale;
      canvas.height = viewBox.height * scale;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('无法获取Canvas上下文'));
        return;
      }

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob((blob) => {
        if (blob) {
          const pngUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(pngUrl);
          resolve();
        } else {
          reject(new Error('PNG导出失败'));
        }
      }, 'image/png');

      URL.revokeObjectURL(url);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('SVG图片加载失败'));
    };

    img.src = url;
  });
};

export const generatePrintPage = (
  svgElement: SVGSVGElement,
  characterName: string,
  roleName: string,
  roleDescription: string
) => {
  const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
  clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const svgData = new XMLSerializer().serializeToString(clonedSvg);
  const svgBase64 = btoa(unescape(encodeURIComponent(svgData)));
  const svgDataUrl = `data:image/svg+xml;base64,${svgBase64}`;

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('请允许弹出窗口以打印');
    return;
  }

  const printContent = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>${characterName} - 戏曲脸谱打印页</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: "Microsoft YaHei", "SimHei", sans-serif;
      background: #fff;
      padding: 20mm;
    }
    @page {
      size: A4;
      margin: 15mm;
    }
    .print-container {
      width: 100%;
      max-width: 180mm;
      margin: 0 auto;
    }
    .header {
      text-align: center;
      margin-bottom: 8mm;
      border-bottom: 3px solid #C8102E;
      padding-bottom: 5mm;
    }
    .header .title {
      font-size: 28pt;
      color: #C8102E;
      font-weight: bold;
      margin-bottom: 3mm;
      letter-spacing: 8px;
    }
    .header .subtitle {
      font-size: 14pt;
      color: #666;
    }
    .character-name {
      text-align: center;
      font-size: 36pt;
      font-weight: bold;
      color: #1A1A1A;
      margin: 8mm 0 5mm;
      letter-spacing: 10px;
    }
    .role-badge {
      display: inline-block;
      background: #C8102E;
      color: #fff;
      padding: 2mm 8mm;
      font-size: 14pt;
      border-radius: 4px;
      margin-bottom: 8mm;
    }
    .face-container {
      text-align: center;
      margin: 8mm 0;
    }
    .face-container img {
      height: 120mm;
      max-width: 100%;
    }
    .description {
      margin-top: 8mm;
      padding: 6mm;
      background: #F5EFE0;
      border-left: 4px solid #C8102E;
      border-radius: 4px;
    }
    .description h3 {
      font-size: 14pt;
      color: #C8102E;
      margin-bottom: 3mm;
    }
    .description p {
      font-size: 12pt;
      color: #333;
      line-height: 1.8;
    }
    .footer {
      margin-top: 10mm;
      text-align: center;
      font-size: 10pt;
      color: #999;
      border-top: 1px solid #ddd;
      padding-top: 4mm;
    }
    @media print {
      body { padding: 0; }
      .print-btn { display: none; }
    }
  </style>
</head>
<body>
  <div class="print-container">
    <div class="header">
      <div class="title">少儿戏曲夏令营</div>
      <div class="subtitle">脸谱创作作品</div>
    </div>
    <div style="text-align: center;">
      <span class="role-badge">${roleName}</span>
    </div>
    <div class="character-name">${characterName}</div>
    <div class="face-container">
      <img src="${svgDataUrl}" alt="${characterName}脸谱" />
    </div>
    <div class="description">
      <h3>行当说明</h3>
      <p>${roleDescription}</p>
    </div>
    <div class="footer">
      少儿戏曲脸谱生成器 · 戏曲文化体验课专用
    </div>
  </div>
  <div class="print-btn" style="text-align: center; margin-top: 20px;">
    <button onclick="window.print()" style="
      padding: 12px 40px;
      font-size: 16px;
      background: #C8102E;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    ">打印此页</button>
  </div>
</body>
</html>
  `;

  printWindow.document.open();
  printWindow.document.write(printContent);
  printWindow.document.close();
};
