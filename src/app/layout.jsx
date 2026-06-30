import '../index.css';
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: 'My Portfolio',
  description: 'Portfolio website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{__html: `tailwind.config = { darkMode: 'class' }`}} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1179642314384206" crossOrigin="anonymous"></script>
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
