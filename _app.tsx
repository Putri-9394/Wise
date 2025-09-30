import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Navbar from '../components/Navbar'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-2 pb-12">
        <Component {...pageProps} />
      </main>
    </>
  )
}