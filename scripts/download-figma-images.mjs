#!/usr/bin/env node
/**
 * Figma デザインから画像をダウンロードして public/images に保存します。
 * 使い方: FIGMA_ACCESS_TOKEN=xxx node scripts/download-figma-images.mjs
 *
 * Figma のアクセストークンは https://www.figma.com/developers/api#access-tokens で発行できます。
 */

const FIGMA_FILE_KEY = "ro5JDHrvBcwUvxZKbrUOq2";
const FIGMA_NODE_ID = "2:1624";
const OUT_DIR = new URL("../public/images", import.meta.url).pathname;
const fs = await import("fs");
const path = await import("path");

const token = process.env.FIGMA_ACCESS_TOKEN;
if (!token) {
  console.error("FIGMA_ACCESS_TOKEN を設定してください。");
  console.error("例: FIGMA_ACCESS_TOKEN=xxx node scripts/download-figma-images.mjs");
  process.exit(1);
}

async function fetchFigma(pathname, params = {}) {
  const url = new URL(`https://api.figma.com/v1${pathname}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), {
    headers: { "X-Figma-Token": token },
  });
  if (!res.ok) throw new Error(`Figma API ${res.status}: ${await res.text()}`);
  return res.json();
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .slice(0, 40);
}

async function download(url, filepath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`);
  fs.mkdirSync(path.dirname(filepath), { recursive: true });
  fs.writeFileSync(filepath, Buffer.from(await res.arrayBuffer()));
  console.log("Saved:", filepath);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // 1) ファイル内の画像フィル（ドラッグした画像）のURLを取得
  const imageFills = await fetchFigma(`/files/${FIGMA_FILE_KEY}/images`);
  const images = imageFills.images || {};
  const refs = Object.keys(images);
  if (refs.length === 0) {
    console.log("このファイルには画像フィルがありません。");
  } else {
    let i = 0;
    for (const ref of refs) {
      const url = images[ref];
      if (!url) continue;
      const ext = url.includes("?") ? ".png" : ".png";
      const filepath = path.join(OUT_DIR, `figma-image-${i}${ext}`);
      await download(url, filepath);
      i++;
    }
  }

  // 2) 指定ノード（フレーム）を PNG でエクスポート
  const imageExport = await fetchFigma(`/images/${FIGMA_FILE_KEY}`, {
    ids: FIGMA_NODE_ID.replace("-", ":"),
    format: "png",
    scale: "2",
  });
  const exportUrls = imageExport.images || {};
  const nodeId = FIGMA_NODE_ID.replace("-", ":");
  const frameUrl = exportUrls[nodeId];
  if (frameUrl) {
    const filepath = path.join(OUT_DIR, "frame-full.png");
    await download(frameUrl, filepath);
    console.log("メインフレームを frame-full.png として保存しました。");
  }

  console.log("完了。public/images を確認し、必要に応じてファイル名を変更してください。");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
