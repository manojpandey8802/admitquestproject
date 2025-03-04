import Image from "next/image";

const TopHeader = (props: any) => {
  return (
    <>
      <div className="backButtonAndLogoWrap">
        <button className={`backButton ${props.hideButton}`}>
          <Image
            src="./backButton.svg"
            alt="back button"
            width={24}
            height={24}
            priority
          />
        </button>

        <Image
          className={props.hideElement}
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
