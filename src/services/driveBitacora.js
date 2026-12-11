import {
  DRIVE_API_KEY,
  DRIVE_CACHE_KEY,
  DRIVE_ROOT_FOLDER_ID,
} from '../config/drive.ts';

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3/files';

function formatFolderTitle(rawName) {
  return rawName.replace(/^\d+[\s._-]+/, '').trim().toUpperCase();
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function naturalSortByName(a, b) {
  return a.name.localeCompare(b.name, undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

function buildImageUrl(fileId) {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
}

function buildThumbUrl(fileId) {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;
}

function buildVideoUrl(fileId) {
  return `${DRIVE_API_BASE}/${fileId}?alt=media&key=${encodeURIComponent(DRIVE_API_KEY)}`;
}

async function fetchDriveFiles(query) {
  const params = new URLSearchParams({
    q: query,
    fields: 'files(id,name,mimeType)',
    orderBy: 'name',
    pageSize: '100',
    key: DRIVE_API_KEY,
  });

  const res = await fetch(`${DRIVE_API_BASE}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Drive API error: ${res.status}`);
  }
  const data = await res.json();
  return Array.isArray(data.files) ? data.files : [];
}

export async function loadBitacoraHighlights() {
  if (!DRIVE_ROOT_FOLDER_ID || !DRIVE_API_KEY) {
    return [];
  }

  try {
    const cached = sessionStorage.getItem(DRIVE_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignorar errores de sessionStorage (modo privado / cuota)
  }

  try {
    const folderQuery = `'${DRIVE_ROOT_FOLDER_ID}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`;
    const folders = (await fetchDriveFiles(folderQuery)).sort(naturalSortByName);

    if (folders.length === 0) {
      return [];
    }

    const resolved = await Promise.all(
      folders.map(async (folder) => {
        try {
          const mediaQuery = `'${folder.id}' in parents and (mimeType contains 'image/' or mimeType contains 'video/') and trashed=false`;
          const rawFiles = (await fetchDriveFiles(mediaQuery)).sort(naturalSortByName);
          if (rawFiles.length === 0) return null;

          const coverFile = rawFiles.find((f) => /^cover\./i.test(f.name));
          const slideFiles =
            coverFile && rawFiles.length > 1
              ? rawFiles.filter((f) => f.id !== coverFile.id)
              : rawFiles;

          const slides = slideFiles.map((file) => {
            const isVideo = file.mimeType?.startsWith('video/');
            return {
              id: file.id,
              name: file.name,
              type: isVideo ? 'video' : 'image',
              url: isVideo ? buildVideoUrl(file.id) : buildImageUrl(file.id),
              posterUrl: buildThumbUrl(file.id),
            };
          });

          const coverSource = coverFile || rawFiles[0];
          const title = formatFolderTitle(folder.name) || folder.name.toUpperCase();
          const slug = slugify(title) || folder.id;

          return {
            id: folder.id,
            slug,
            title,
            coverUrl: buildThumbUrl(coverSource.id),
            slides,
          };
        } catch {
          return null;
        }
      })
    );

    const highlights = resolved.filter(Boolean);

    try {
      sessionStorage.setItem(DRIVE_CACHE_KEY, JSON.stringify(highlights));
    } catch {
      // Ignorar errores de escritura en sessionStorage
    }

    return highlights;
  } catch {
    // Ocultar silenciosamente si la carpeta está vacía o falla la red
    return [];
  }
}
