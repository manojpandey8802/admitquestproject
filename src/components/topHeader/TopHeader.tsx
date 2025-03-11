import Image from "next/image";
import BackButton from "../BackButton/BackButton";

const TopHeader = (props: any) => {
  return (
    <>
      <div className="backButtonAndLogoWrap">
        {/* <button className={`backButton ${props.hideButton}`}>
          <Image
            src="./backButton.svg"
            alt="back button"
            width={24}
            height={24}
            priority
          />
        </button> */}
        <BackButton/>
        <h3>{props.text}</h3>
        <Image
          className={props.hideLogo}
          src="./horizontalLogo.svg"
          alt="Admit Quest"
          width={118}
          height={21}
          priority
        />
      </div>
    </>
  );
};

export default TopHeader;
