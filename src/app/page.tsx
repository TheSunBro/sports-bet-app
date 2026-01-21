import ScrollyCanvas from "@/components/ScrollyCanvas";

export default function Home() {
  return (
    <section className="w-full">
      {/* The ScrollyCanvas contains the entire Experience: Hero -> Features */}
      <ScrollyCanvas />

      {/* Additional content can go here if needed, but for now ScrollyCanvas IS the page content */}
    </section>
  );
}
