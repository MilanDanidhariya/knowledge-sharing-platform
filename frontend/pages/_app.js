import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.css';
import Header from '../components/Header';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header />
      <div className="container py-4">
        <Component {...pageProps} />
      </div>
    </>
  );
}


