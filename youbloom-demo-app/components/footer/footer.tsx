import Image from "next/image";

const Footer = () => {
  return (
    <footer className="mt-auto w-full bg-accent px-5 border">
      <div className="flex items-center justify-between w-[80%] mx-auto py-3">
        <div>
          <Image
            src={"/images/logo.jpg"}
            alt="Logo of youbloom"
            width={40}
            height={40}
            className="rounded-lg"
          />
        </div>
        <p className="text-muted-foreground">Built by Jawed</p>
        <p className="text-muted-foreground">© Jawed. All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
