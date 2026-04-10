export const metadata = {
  title: "Mandir Paisa Tracker — Temple Transparency Dashboard",
  description: "Tracking donations, fund allocation & social impact potential of India's 50 major temples.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛕</text></svg>" />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
