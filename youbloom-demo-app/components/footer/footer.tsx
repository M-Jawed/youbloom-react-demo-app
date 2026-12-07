import Image from "next/image";

const Footer = () => {
  return (
    <footer className="mt-auto w-full border-t bg-accent px-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 py-4 text-center text-xs text-muted-foreground sm:flex-row sm:text-sm md:w-[80%]">
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo.jpg"
            alt="Logo of youbloom"
            width={36}
            height={36}
            className="rounded-lg"
          />
        </div>
        <p>Built by Jawed</p>
        <p>© Jawed. All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
