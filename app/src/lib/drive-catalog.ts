export type DriveEpisode = {
  id: string;
  number: number;
  title: string;
  driveFileId?: string;
  locked?: boolean;
};

export const driveEpisodes: DriveEpisode[] = [
  { id: 'drive-01', number: 1, title: 'Con bạc sống lại', driveFileId: '1GatRVzm7pTxiGhC98On5ex5XlnWghM2S' },
  { id: 'drive-02', number: 2, title: 'Đồ bỏ đi', driveFileId: '1YI4t7bQu2cvFQMLb69zyRHqKvV23t-L3' },
  { id: 'drive-03', number: 3, title: 'Giao kèo cuối cùng', driveFileId: '1JRM82sCx3GoVGN2Kt4h2Z5_5p8XSjIJl' },
  { id: 'drive-04', number: 4, title: 'Không được vào nhà', driveFileId: '1kcef8fG3Y3DBDQ3SW1Tp1Tx29mpmDMeO' },
  { id: 'drive-05', number: 5, title: 'Từng hào', driveFileId: '1rBTKYRd4sEdi_TPyEwBnup-Nyiq45QRs' },
  { id: 'drive-06', number: 6, title: 'Mẻ đầu cháy', driveFileId: '1y9sRGoKDxKsfDH5ssIt8TBeCdBISxMC3' },
  { id: 'drive-07', number: 7, title: 'Hạ thổ', driveFileId: '1DLY-FEObFOgKUXnppASPHT9g1xP7hSkC' },
  { id: 'drive-08', number: 8, title: 'Tờ giấy nợ', driveFileId: '15Hne-M8VIeNNaWgxZNVlR1eAYmPBuDrm' },
  { id: 'drive-09', number: 9, title: 'Phiên chợ đầu', driveFileId: '1LGzWyEuW2hDLkdTwJfQhGjbcusMWzHx7' },
  { id: 'drive-10', number: 10, title: 'Cỏ rác giữa chợ', driveFileId: '18Vzc7rZKgfNOvapwCViMFNN-uN2ykHaO' },
  { id: 'drive-11', number: 11, title: 'Không thơm không lấy tiền', driveFileId: '1D8xFJ4Yq3glqghKI9ah3WSdMYaFIHgDx' },
  { id: 'locked-12', number: 12, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-13', number: 13, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-14', number: 14, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-15', number: 15, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-16', number: 16, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-17', number: 17, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-18', number: 18, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-19', number: 19, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-20', number: 20, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-21', number: 21, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-22', number: 22, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-23', number: 23, title: 'Sắp ra mắt', locked: true },
  { id: 'locked-24', number: 24, title: 'Sắp ra mắt', locked: true },
];

export const driveMovie = {
  id: 'tro-lai-1992',
  title: 'Trở Lại 1992',
  description: 'Làm giàu từ cỏ dại',
  episodes: driveEpisodes,
};

export function driveVideoUrl(fileId: string) {
  return `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`;
}
