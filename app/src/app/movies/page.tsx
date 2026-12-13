import Link from 'next/link'; import { driveMovie } from '@/lib/drive-catalog';
export const dynamic='force-dynamic';
export default function Movies(){return <main className="shell section"><Link className="eyebrow" href="/">← SADUFILM</Link><h1>Thư viện phim</h1><div className="grid"><Link className="card" href={`/movies/${driveMovie.id}`} style={{backgroundImage:"linear-gradient(0deg,#080808 5%,transparent 70%),url('/tro-lai-1992-poster.jpg')",backgroundSize:'cover',backgroundPosition:'center'}}><div><b>{driveMovie.title}</b><p>{driveMovie.episodes.length} tập</p></div></Link></div></main>}
