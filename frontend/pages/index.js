export default function Home() {
  if (typeof window !== 'undefined') {
    location.replace('/articles');
  }
  return null;
}


