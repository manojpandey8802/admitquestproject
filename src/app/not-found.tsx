import Link from "next/link";
import Image from "next/image";

export default function NotFoundDefault() {
  return (
    <>
      <div id="notFoundPage">
        <div className="topLogo">
          <Image
            src="./icons/horizontalLogo.svg"
            alt="Admit Quest"
            width={118}
            height={21}
            priority
          />
        </div>
        <div className="notFoundWrapper">
          <Image
            src="./images/404.svg"
            alt="404"
            width={224}
            height={140}
            priority
          />
          <p>Page not found</p>
          <span>
            Oops! This page isn&apos;t on the syllabus.
            <br />
            Head back to homepage.
          </span>
          <Link href="/">Take Me Home</Link>
        </div>
      </div>
    </>
  );
}
