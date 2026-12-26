import { Inter } from 'next/font/google';
import Head from 'next/head';
import Layout from '../components/Layout';
import '../styles/globals.css';

// Initialize the Inter font for ultra-crisp typography
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const siteUrl = 'https://anilsinthu.vercel.app';
const title = 'Anil Sinthu | Programmer & Full-Stack Engineer';
const description =
  'Programmer at JNTU-GV. Developer of the university SBI ePay payment portal, admission systems, websites and server infrastructure.';

export default function MyApp({ Component, pageProps }) {
  return (
    <div className={`${inter.variable} font-sans`}>
      <Head>
        <title key="title">{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={`${siteUrl}/images/profile_sa.jpg`} />
        <meta name="twitter:card" content="summary" />
      </Head>
      {Component.bare ? (
        <Component {...pageProps} />
      ) : (
        <Layout>
          <Component {...pageProps} />
        </Layout>
      )}
    </div>
  );
}
