import { driveEpisodes, driveVideoUrl } from '@/lib/drive-catalog';

export const runtime = 'edge';

export async function GET(request: Request) {
  const fileId = new URL(request.url).searchParams.get('id');
  if (!fileId || !driveEpisodes.some((episode) => episode.driveFileId === fileId)) {
    return new Response('Không tìm thấy tập phim.', { status: 404 });
  }

  const range = request.headers.get('range');
  const upstream = await fetch(driveVideoUrl(fileId), {
    headers: range ? { Range: range } : undefined,
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response('Không thể tải video từ Google Drive.', { status: upstream.status });
  }

  const headers = new Headers();
  for (const header of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
    const value = upstream.headers.get(header);
    if (value) headers.set(header, value);
  }
  headers.set('cache-control', 'public, max-age=3600');
  return new Response(upstream.body, { status: upstream.status, headers });
}
