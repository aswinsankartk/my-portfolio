type SectionText = {
  text: string;
};

export default function SectionTitle({ text }: SectionText) {
  return (
    <div className="w-full font-extrabold font-manrope justify-start gap-10 md:text-lg lg:text-xl md:mb-2 lg:mb-3  flex">
      <h2 className="text-brown">
        {text}
      </h2>
    </div>
  );
}
