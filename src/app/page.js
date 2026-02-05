import Couv from "../../components/home/Couv";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-[-1] animated-gradient-bg opacity-40" />
      <div className="fixed inset-0 z-[-1] particles-bg" />
      <div className="fixed inset-0 z-[-1] noise-overlay" />

      {/* Content */}
      <Couv />
    </main>
  );
}
